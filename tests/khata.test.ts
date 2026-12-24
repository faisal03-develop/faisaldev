import { test } from "node:test";
import assert from "node:assert/strict";
import { readSentence } from "../src/lib/khata.ts";

const cases: [string, number, string, string][] = [
  // sentence, amount, debit account, credit account
  ["Ahmed ko 5000 udhaar diye", 5000, "Owed by Ahmed", "Cash"],
  ["Bilal se 2 hazar liye", 2000, "Cash", "Owed to Bilal"],
  ["احمد کو ۵۰۰۰ ادھار دیے", 5000, "Owed by احمد", "Cash"],
  ["بلال سے ۲ ہزار لیے", 2000, "Cash", "Owed to بلال"],
  ["Ahmed ne 3000 wapas kiye", 3000, "Cash", "Owed by Ahmed"],
  ["Maine Ahmed ko 3000 wapas kiye", 3000, "Owed to Ahmed", "Cash"],
  ["Ahmed returned 1,500", 1500, "Cash", "Owed by Ahmed"],
  ["250 ki chai pi", 250, "Food", "Cash"],
  ["چائے ۲۵۰ کی", 250, "Food", "Cash"],
  ["Petrol 3,500", 3500, "Fuel", "Cash"],
  ["bijli ka bill 12.5k", 12500, "Utilities", "Cash"],
  ["Got my salary 85,000", 85000, "Cash", "Salary income"],
  ["Bakri bechi 45000", 45000, "Cash", "Sales income"],
  ["I gave Sara 700", 700, "Owed by Sara", "Cash"],
  ["Borrowed 1 lakh from Usman", 100000, "Cash", "Owed to Usman"],
  ["dukan se 400 ka saman kharida", 400, "General expense", "Cash"],
];

for (const [sentence, amount, debit, credit] of cases) {
  test(sentence, () => {
    const r = readSentence(sentence);
    assert.ok(r.ok);
    assert.equal(r.entry.amount, amount);
    assert.equal(r.entry.lines[0].account, debit);
    assert.equal(r.entry.lines[1].account, credit);
    assert.equal(r.entry.lines[0].debit, r.entry.lines[1].credit);
  });
}

test("asks for an amount when there is none", () => {
  const r = readSentence("Ahmed ko udhaar diye");
  assert.equal(r.ok, false);
});

test("says so when the meaning is unclear", () => {
  const r = readSentence("500 rupay");
  assert.ok(r.ok && !r.entry.sure);
});
