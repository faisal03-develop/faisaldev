/**
 * A small rule-based reader for everyday money sentences.
 * It turns "Ahmed ko 5000 udhaar diye" into a balanced two-line journal entry.
 * Everything runs in the visitor's browser; nothing is sent anywhere.
 */

export type Line = { account: string; debit: number; credit: number };
export type Entry = {
  amount: number;
  reading: string;
  lines: [Line, Line];
  /** False when the sentence had an amount but no word that says what happened. */
  sure: boolean;
};
export type Result = { ok: true; entry: Entry } | { ok: false; message: string };

const DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const MULTIPLIER: Record<string, number> = {
  k: 1e3, hazar: 1e3, hazaar: 1e3, thousand: 1e3, "ہزار": 1e3,
  lac: 1e5, lakh: 1e5, "لاکھ": 1e5,
};
const NOT_A_PERSON = new Set([
  "me", "main", "mein", "maine", "i", "my", "the", "a", "an", "rs", "pkr", "rupees", "rupay", "for", "back",
  "bank", "cash", "money", "it", "him", "her", "them", "dukan", "shop", "store", "market", "work", "office",
  "میں", "دکان", "بازار",
]);
const EXPENSES: [RegExp, string][] = [
  [/chai|tea|coffee|khana|khaya|lunch|dinner|food|roti|biryani|چائے|کھانا|روٹی/, "Food"],
  [/petrol|diesel|fuel|cng|پیٹرول|پٹرول|ڈیزل/, "Fuel"],
  [/bijli|electric|gas|internet|wifi|\bbill\b|بجلی|بل(?!\p{L})/u, "Utilities"],
  [/kiraya|\brent\b|کرایہ/, "Rent"],
  [/chara|fodder|\bfeed\b|چارہ|چارا/, "Animal feed"],
  [/dawa|dawai|medicine|doctor|دوا|ڈاکٹر/, "Medical"],
];

const rs = (n: number) => `Rs ${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
const named = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function readAmount(text: string): number | null {
  const m = text.match(/(\d[\d,]*(?:\.\d+)?)\s*(k|hazaa?r|thousand|la(?:kh|c)|ہزار|لاکھ)?(?!\p{L})/u);
  if (!m) return null;
  const value = Number(m[1].replace(/,/g, "")) * (m[2] ? MULTIPLIER[m[2]] : 1);
  return value > 0 && value <= 1e12 ? Math.round(value * 100) / 100 : null;
}

function readPerson(text: string): { name: string; role: "to" | "from" | "by" } | null {
  const patterns: [RegExp, (particle: string) => "to" | "from" | "by"][] = [
    [/(?:^|\s)(\p{L}+)\s+(ko|se|ne|کو|سے|نے)(?=\s|$)/gu, (p) => (p === "ko" || p === "کو" ? "to" : p === "ne" || p === "نے" ? "by" : "from")],
    [/(?:^|\s)(to|from)\s+(\p{L}+)/gu, (p) => p as "to" | "from"],
    [/(?:^|\s)(?:gave|lent|repaid)\s+(\p{L}+)()/gu, () => "to"],
    [/^(\p{L}+)\s+(?:returned|repaid|paid)()/gu, () => "by"],
  ];
  for (let i = 0; i < patterns.length; i++) {
    const [re, role] = patterns[i];
    for (const m of text.matchAll(re)) {
      const [name, particle] = i === 1 ? [m[2], m[1]] : [m[1], m[2]];
      if (!NOT_A_PERSON.has(name)) return { name: named(name), role: role(particle) };
    }
  }
  return null;
}

export function readSentence(input: string): Result {
  const text = input
    .toLowerCase()
    .replace(/[۰-۹]/g, (d) => String(DIGITS.indexOf(d)))
    .replace(/[۔.!?،]+(?=\s|$)/g, " ")
    .trim();
  if (!text) return { ok: false, message: "Type what happened, with the amount." };

  const amount = readAmount(text);
  if (amount === null) return { ok: false, message: "Add an amount, for example 500 or 5 hazar." };

  const person = readPerson(text);
  const has = (re: RegExp) => re.test(text);
  const make = (debit: string, credit: string, reading: string, sure = true): Result => ({
    ok: true,
    entry: {
      amount,
      reading,
      sure,
      lines: [
        { account: debit, debit: amount, credit: 0 },
        { account: credit, debit: 0, credit: amount },
      ],
    },
  });

  if (person) {
    const { name, role } = person;
    if (has(/wapas|return|paid back|repaid|واپس/)) {
      return role === "to"
        ? make(`Owed to ${name}`, "Cash", `You paid ${name} back ${rs(amount)}.`)
        : make("Cash", `Owed by ${name}`, `${name} paid you back ${rs(amount)}.`);
    }
    if (role === "to" && has(/diy[ea]|\bdi\b|udhaar|udhar|gave|lent|دی[اےئ]|ادھار/))
      return make(`Owed by ${name}`, "Cash", `You lent ${name} ${rs(amount)}.`);
    if (role === "from" && has(/liy[ea]|udhaar|udhar|borrow|لی[اے]|ادھار/))
      return make("Cash", `Owed to ${name}`, `You borrowed ${rs(amount)} from ${name}.`);
  }
  if (has(/salary|tankhwa|تنخواہ/)) return make("Cash", "Salary income", `Salary of ${rs(amount)} came in.`);
  if (has(/bech|sold|sale|بیچ|فروخت/)) return make("Cash", "Sales income", `A sale brought in ${rs(amount)}.`);
  if (has(/mil[ae]y?\b|kama|earned|received|\bgot\b|مل[اےی](?!\p{L})|کما/u))
    return make("Cash", "Other income", `${rs(amount)} came in.`);

  const category = EXPENSES.find(([re]) => re.test(text))?.[1];
  if (category) return make(category, "Cash", `You spent ${rs(amount)} on ${category.toLowerCase()}.`);
  const spent = has(/kharid|kharch|spent|bought|paid|\bbuy\b|\bli\b|خرید|خرچ/);
  return make(
    "General expense",
    "Cash",
    spent ? `You spent ${rs(amount)}.` : `Not sure what this was, so it is held as an expense of ${rs(amount)}.`,
    spent,
  );
}
