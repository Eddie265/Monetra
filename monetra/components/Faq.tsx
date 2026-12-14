import type { ReactNode } from "react";

export function Faq({ items }: { items: readonly (readonly [string, ReactNode])[] }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q} name="faq">
          <summary className="m">
            {q}
            <span className="faq-x" aria-hidden="true"><i /><i /></span>
          </summary>
          <div className="t">{a}</div>
        </details>
      ))}
    </div>
  );
}
