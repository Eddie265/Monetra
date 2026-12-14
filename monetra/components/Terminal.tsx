"use client";
import { useState } from "react";
import { fmt } from "@/lib/money";
import { Equals, Icon } from "./marks";
import { Roll } from "./Roll";

type Step = 0 | 1 | 2;
const STEPS = [
  ["Type the amount", "Add the items or just the total. The customer sees it at the same time as you."],
  ["Turn it around", "They hold a phone or card near the screen. You hear one tone."],
  ["Check both bars match", "Same figure twice means it is done. You can hand over the bread."],
] as const;
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "←"];

/** The counter terminal from the brand package, working. Charging turns it round to face the customer. */
export function Terminal() {
  const [step, setStep] = useState<Step>(0);
  const [typed, setTyped] = useState("1140");
  const cents = Number(typed || 0);
  const key = (k: string) => setTyped((t) => (k === "←" ? t.slice(0, -1) : (t + k).replace(/^0+/, "").slice(0, 6)));
  return (
    <div className="term-wrap">
      <ol className="term-steps">
        {STEPS.map(([t, d], i) => (
          <li key={t} data-on={i === step}>
            <button type="button" onClick={() => cents && setStep(i as Step)} aria-current={i === step ? "step" : undefined}>
              <span className="n">{i + 1}</span>
              <span>
                <b className="h">{t}</b>
                <i className="t">{d}</i>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="term-space">
        <div className="term" data-step={step} role="group" aria-label="Payment terminal, working demo">
          <div className="term-face term-shop" inert={step !== 0}>
            <div className="term-glass">
              <p className="m dim">Sample Bakery</p>
              <p className="term-sum">
                <Roll value={fmt(cents)} live />
              </p>
              <div className="term-keys">
                {KEYS.map((k) => (
                  <button type="button" key={k} className="n" onClick={() => key(k)} aria-label={k === "←" ? "Delete last digit" : k}>
                    {k}
                  </button>
                ))}
              </div>
              <button type="button" className="m term-go" disabled={!cents} onClick={() => setStep(1)}>
                Charge {fmt(cents)}
              </button>
            </div>
            <Equals className="term-mark" />
          </div>
          <div className="term-face term-guest" inert={step === 0}>
            <div className="term-glass">
              {step < 2 ? (
                <button type="button" className="term-tap" onClick={() => setStep(2)}>
                  <span className="cob">
                    <span className="m">You pay</span>
                    <span className="n">{fmt(cents)}</span>
                  </span>
                  <span className="mint">
                    <span className="m">
                      Hold your phone
                      <br />
                      here
                    </span>
                    <Icon name="tap" />
                  </span>
                </button>
              ) : (
                <div className="term-done" role="status">
                  <p className="h">Even.</p>
                  <p className="cob">
                    <span className="m">Customer paid</span>
                    <span className="n">{fmt(cents)}</span>
                  </p>
                  <p className="mint">
                    <span className="m">Sample Bakery received</span>
                    <span className="n">{fmt(cents)}</span>
                  </p>
                  <button type="button" className="m" onClick={() => setStep(0)}>
                    Next customer
                  </button>
                </div>
              )}
            </div>
            <Equals className="term-mark" />
          </div>
        </div>
      </div>
    </div>
  );
}
