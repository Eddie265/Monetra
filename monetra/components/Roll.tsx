import type { CSSProperties } from "react";

const DIGITS = "0123456789".split("");

/** An amount whose digits roll to their new value, like a till. Screen readers get the plain figure. */
export function Roll({ value, className, live }: { value: string; className?: string; live?: boolean }) {
  const chars = value.split("");
  return (
    <span className={`roll n ${className ?? ""}`}>
      <span className="sr" aria-live={live ? "polite" : undefined}>
        {value}
      </span>
      <span aria-hidden="true" className="roll-in">
        {chars.map((c, i) => {
          const key = chars.length - i;
          const d = DIGITS.indexOf(c);
          if (d < 0) return <span key={key}>{c}</span>;
          return (
            <span key={key} className="digit">
              <span className="digit-w">0</span>
              <span className="digit-c" style={{ "--d": d, "--k": key } as CSSProperties}>
                {DIGITS.map((n) => (
                  <i key={n}>{n}</i>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
