"use client";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { clamp, easeIO, mix, span, useScrub } from "@/lib/motion";
import { BALANCE, fmt } from "@/lib/money";
import { Frames, type FramesHandle } from "./Frames";
import { Icon } from "./marks";
import { Roll } from "./Roll";

type Step = "ready" | "moving" | "even";
const WORDS = [
  ["Somebody hands something over, and trusts that the other person will get it.", 0.28, 0.47],
  ["Most payment apps only show one half of that.", 0.5, 0.69],
  ["Monetra shows you both.", 0.74, 2],
] as const;

export function Opening() {
  const film = useRef<FramesHandle>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const words = useRef<(HTMLParagraphElement | null)[]>([]);
  const [units, setUnits] = useState(36);
  const [step, setStep] = useState<Step>("ready");

  const root = useScrub<HTMLElement>((p) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const part = still ? (p > 0.1 ? 1 : 0) : easeIO(span(p, 0.01, 0.2));
    if (a.current) a.current.style.transform = `translate3d(0,${-104 * part}%,0)`;
    if (b.current) b.current.style.transform = `translate3d(0,${104 * part}%,0)`;
    const f = p < 0.3 ? mix(0, 22, span(p, 0.06, 0.3)) : p < 0.5 ? mix(22, 28, span(p, 0.3, 0.5)) : p < 0.76 ? mix(28, 60, span(p, 0.5, 0.76)) : mix(60, 74, span(p, 0.76, 1));
    film.current?.draw(still ? (p < 0.6 ? 24 : 74) : f);
    WORDS.forEach(([, i, o], k) => {
      const w = words.current[k];
      if (!w) return;
      const on = easeIO(span(p, i, i + 0.05)) * (1 - easeIO(span(p, o - 0.04, o)));
      w.style.opacity = String(on);
      w.style.transform = still ? "" : `translate3d(0,${(p < (i + o) / 2 ? 1 : -1) * (1 - on) * 40}px,0)`;
    });
  });

  const amount = units * 100;
  const set = (v: number) => step === "ready" && setUnits(Math.round(clamp(v, 1, 999)));
  const send = () => {
    if (step === "moving") return;
    if (step === "even") return setStep("ready");
    setStep("moving");
    setTimeout(() => setStep("even"), 700);
  };

  return (
    <section ref={root} className="open" aria-label="Get even">
      <div className="open-stage">
        <Frames handle={film} name="poster" count={75} className="open-film" label="A printed Monetra poster of two coffees and a loaf turns around and becomes a phone running the Monetra app." />
        <div className="open-words">
          {WORDS.map(([t], k) => (
            <p key={k} className="h" ref={(el) => void (words.current[k] = el)} style={{ opacity: 0 }}>
              {t}
            </p>
          ))}
        </div>

        <div className="half half-a" ref={a} data-step={step}>
          <div className="half-in">
            <h1 className="h open-get">
              <span className="sr">Get even. </span>
              <span aria-hidden="true" className="swap" data-on={step === "even" ? 1 : 0}>
                <i>Get</i>
                <i>We’re</i>
              </span>
            </h1>
          </div>
          <div className="cut cut-a">
            <div className="cut-glass">
              <div className="scr scr-pay">
                <p className="cut-bar">
                  <Icon name="request" />
                  Pay Theo
                </p>
                <p className="m cut-who">{step === "even" ? "Left you" : "You send"}</p>
                <Amount units={units} set={set} locked={step !== "ready"} value={fmt(amount)} />
                <p className="u cut-sub">From your balance, {fmt(BALANCE)}</p>
              </div>
              <div className="scr scr-done" aria-hidden="true">
                <p className="h cut-even">Even.</p>
                <p className="t cut-settled">You and Theo are settled.</p>
                <p className="cut-entry">
                  <span className="m">Left you</span>
                  <span className="n">{fmt(amount)}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="half half-b" ref={b} data-step={step}>
          <div className="half-in">
            <p className="h open-even" aria-hidden="true">
              even.
            </p>
            <p className="m open-note">
              You pay. They get paid.
              <br />
              Both of you see the same amount.
            </p>
          </div>
          <div className="cut cut-b">
            <div className="cut-glass">
              <div className="scr scr-pay">
                <p className="m cut-who">{step === "even" ? "Reached Theo" : "Theo receives"}</p>
                <p className="cut-sum">
                  <Roll value={fmt(amount)} />
                </p>
                <p className="u cut-sub">For the bike repair. No fee between people.</p>
              </div>
              <div className="scr scr-done" aria-hidden="true">
                <p className="cut-entry">
                  <span className="m">Reached Theo</span>
                  <span className="n">{fmt(amount)}</span>
                </p>
                <p className="cut-row u">
                  <span>For</span>
                  <span>Bike repair</span>
                </p>
                <p className="cut-row u">
                  <span>New balance</span>
                  <span>{fmt(BALANCE - amount)}</span>
                </p>
              </div>
              <button type="button" className="btn btn-night cut-send" onClick={send}>
                <span>{step === "even" ? "Pay again" : `Send ${fmt(amount)}`}</span>
              </button>
              <p className="sr" role="status">
                {step === "even" ? `Even. ${fmt(amount)} left you and ${fmt(amount)} reached Theo.` : ""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Drag sideways, or use the arrow keys. */
function Amount({ units, set, locked, value }: { units: number; set: (v: number) => void; locked: boolean; value: string }) {
  const grab = useRef<{ x: number; v: number } | null>(null);
  const [touched, setTouched] = useState(false);
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (locked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { x: e.clientX, v: units };
    setTouched(true);
  };
  const move = (e: PointerEvent) => {
    if (!grab.current) return;
    const d = e.clientX - grab.current.x;
    set(grab.current.v + Math.sign(d) * (Math.abs(d) / 5) ** 1.22);
  };
  const key = (e: KeyboardEvent) => {
    const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
    if (!k) return;
    e.preventDefault();
    setTouched(true);
    set(units + k);
  };
  return (
    <div className="cut-sum cut-drag" role="slider" tabIndex={0} aria-label="Amount to send" aria-valuemin={1} aria-valuemax={999} aria-valuenow={units} aria-valuetext={value} aria-disabled={locked}
      onPointerDown={down} onPointerMove={move} onPointerUp={() => (grab.current = null)} onPointerCancel={() => (grab.current = null)} onKeyDown={key}>
      <span aria-hidden="true">
        <Roll value={value} />
      </span>
      <span className="u cut-hint" data-off={touched || locked} aria-hidden="true">
        Drag to change
      </span>
    </div>
  );
}
