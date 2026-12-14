"use client";
import { createElement, type ReactNode } from "react";
import { useSeen } from "@/lib/motion";

/** Headline whose lines slide out from behind their own baseline. Pass one string per line. */
export function Lines({ as = "h2", lines, className }: { as?: "h1" | "h2" | "h3" | "p"; lines: ReactNode[]; className?: string }) {
  const [ref, seen] = useSeen<HTMLElement>();
  return createElement(
    as,
    { ref, className: `lines ${className ?? ""}`, "data-seen": seen },
    lines.map((l, i) => (
      <span key={i} className="line" style={{ ["--i" as string]: i }}>
        <span>
          {l}
          {i < lines.length - 1 ? " " : ""}
        </span>
      </span>
    )),
  );
}

export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`rise ${className ?? ""}`} data-seen={seen} style={{ ["--i" as string]: delay }}>
      {children}
    </div>
  );
}

/** Two bars arriving from opposite sides. Widths are in proportion to the sums. */
export function Bars({ children, className }: { children: ReactNode; className?: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`bars ${className ?? ""}`} data-seen={seen}>
      {children}
    </div>
  );
}
