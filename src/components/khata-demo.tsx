"use client";

import { useState } from "react";
import { readSentence } from "@/lib/khata";

const EXAMPLES = [
  { text: "Ahmed ko 5000 udhaar diye", lang: "ur-Latn" },
  { text: "بلال سے ۲ ہزار لیے", lang: "ur" },
  { text: "Petrol 3,500", lang: "en" },
  { text: "Bakri bechi 45000", lang: "ur-Latn" },
];
const money = (n: number) => (n ? n.toLocaleString("en-US") : "");

export function KhataDemo() {
  const [text, setText] = useState(EXAMPLES[0].text);
  const result = readSentence(text);

  return (
    <div className="khata">
      <div className="page">
        <label htmlFor="khata-input">Write a money note the way you would say it</label>
        <input
          id="khata-input"
          dir="auto"
          value={text}
          maxLength={120}
          autoComplete="off"
          onChange={(e) => setText(e.target.value)}
        />
        <div className="examples" role="group" aria-label="Examples">
          {EXAMPLES.map((e) => (
            <button key={e.text} type="button" lang={e.lang} aria-pressed={text === e.text} onClick={() => setText(e.text)}>
              {e.text}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="entry">
          {result.ok ? (
            <>
              <p className="reading">{result.entry.reading}</p>
              <table>
                <thead>
                  <tr><th scope="col">Account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr>
                </thead>
                <tbody>
                  {result.entry.lines.map((l) => (
                    <tr key={l.account}><th scope="row">{l.account}</th><td>{money(l.debit)}</td><td>{money(l.credit)}</td></tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr><th scope="row">Balanced</th><td>{money(result.entry.amount)}</td><td>{money(result.entry.amount)}</td></tr>
                </tfoot>
              </table>
            </>
          ) : (
            <p className="reading">{result.message}</p>
          )}
        </div>
      </div>
      <p className="small">A small rule-based reader, running in your browser. FinanceBot itself uses a language model.</p>
    </div>
  );
}
