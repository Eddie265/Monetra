"use client";
import { useState } from "react";
import { fmt, share } from "@/lib/money";
import { Lines } from "./Rise";
import { Roll } from "./Roll";

const NAMES = ["You", "Noor", "Leo", "Mina", "Theo", "Sam", "Ines", "Kai"];
const COUNT = ["", "", "two", "three", "four", "five", "six", "seven", "eight"];
const BILL = 29600;

export function Split() {
  const [n, setN] = useState(4);
  const [paid, setPaid] = useState<string[]>([]);
  const parts = share(BILL, n);
  const odd = parts.filter((p) => p !== parts[n - 1]).length;
  const owed = parts.reduce((t, p, i) => (i && !paid.includes(NAMES[i]) ? t + p : t), 0);
  const note = owed === 0
    ? "Everyone has paid. You are even."
    : odd
      ? `${fmt(BILL)} does not divide by ${COUNT[n]}. ${odd === 1 ? "One person pays a cent more" : `${COUNT[odd][0].toUpperCase()}${COUNT[odd].slice(1)} people pay a cent more`}, and we say so.`
      : "Everyone pays the same. Tap a name when they pay you back.";
  const change = (d: number) => {
    setN((v) => Math.min(8, Math.max(2, v + d)));
  };
  return (
    <section className="split" id="split" aria-label="Split a bill">
      <div className="split-head">
        <Lines className="h big" lines={["Split dinner into", "equal parts"]} />
        <div className="split-set">
          <p className="split-bill">
            <span className="m">Dinner</span>
            <span className="n">{fmt(BILL)}</span>
          </p>
          <div className="stepper" role="group" aria-label="Number of people">
            <button type="button" className="n" onClick={() => change(-1)} disabled={n === 2} aria-label="One person fewer">−</button>
            <p className="m" aria-live="polite">{n} people</p>
            <button type="button" className="n" onClick={() => change(1)} disabled={n === 8} aria-label="One more person">+</button>
          </div>
        </div>
      </div>
      <div className="plates" style={{ ["--n" as string]: n }}>
        {NAMES.map((name, i) => {
          const on = i < n;
          const ok = i === 0 || paid.includes(name);
          return (
            <button
              type="button"
              key={name}
              className="plate"
              data-on={on}
              data-paid={ok}
              disabled={i === 0 || !on}
              aria-pressed={i ? ok : undefined}
              aria-hidden={!on}
              onClick={() => setPaid((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]))}
            >
              <span className="plate-in">
                <span className="m">{name}</span>
                <span className="u">{i === 0 ? "Paid the bill" : ok ? "Paid you back" : "Owes you"}</span>
                <Roll value={fmt(parts[i] ?? parts[n - 1])} />
              </span>
            </button>
          );
        })}
      </div>
      <div className="split-foot">
        <p className="m" aria-live="polite">{note}</p>
        <p className="m">
          Still owed <Roll value={fmt(owed)} />
        </p>
      </div>
    </section>
  );
}
