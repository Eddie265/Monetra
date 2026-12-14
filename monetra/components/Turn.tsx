"use client";
import { useRef, useState } from "react";
import { easeIO, mix, span, useScrub } from "@/lib/motion";

/** E and M share fifteen points: [x, y on the turned E, y on the M]. */
const PTS: [number, number, number][] = [
  [0, 0, 0], [18.4, 0, 0], [50, 0, 34], [81.6, 0, 0], [100, 0, 0], [100, 100, 100], [80, 100, 100], [80, 20, 46],
  [60, 20, 46], [60, 100, 100], [40, 100, 100], [40, 20, 46], [20, 20, 46], [20, 100, 100], [0, 100, 100],
];
const SAY = ["This is the E", "Give it a quarter turn", "Cut a V into the top", "And it is the\u00a0M"];

export function Turn() {
  const g = useRef<SVGGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [at, setAt] = useState(0);
  const root = useScrub<HTMLElement>((p) => {
    const turn = easeIO(span(p, 0.14, 0.46));
    const cut = easeIO(span(p, 0.54, 0.84));
    g.current?.setAttribute("transform", `rotate(${-90 + 90 * turn} 50 50)`);
    path.current?.setAttribute("d", `M${PTS.map(([x, a, b]) => `${x} ${mix(a, b, cut).toFixed(2)}`).join("L")}Z`);
    setAt(p < 0.17 ? 0 : p < 0.55 ? 1 : p < 0.83 ? 2 : 3);
  });
  return (
    <section ref={root} className="turn" aria-label="How the E becomes the M">
      <div className="turn-stage">
        <div className="turn-say">
          {SAY.map((s, i) => (
            <p key={s} className="h big" data-on={i === at} data-past={i < at}>
              {s}
            </p>
          ))}
          <p className="m turn-note">Five equal parts across: bar, gap, bar, gap, bar.</p>
        </div>
        <svg viewBox="0 0 100 100" role="img" aria-label="A letter E that turns and becomes the Monetra symbol">
          <g ref={g} transform="rotate(-90 50 50)">
            <path ref={path} fill="currentColor" d={`M${PTS.map(([x, a]) => `${x} ${a}`).join("L")}Z`} />
          </g>
        </svg>
      </div>
    </section>
  );
}
