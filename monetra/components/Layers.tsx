"use client";
import { useRef, useState } from "react";
import { easeIO, mix, span, useScrub } from "@/lib/motion";
import { Frames, type FramesHandle } from "./Frames";

/** Film frames at which each layer lights up, back to front. */
const LAYERS = [
  [48, "Data", "One payment, two entries: 11.40 out, 11.40 in. The total has to be zero."],
  [55, "Logic", "One question before anything moves. Do both amounts match?"],
  [63, "Components", "Bars, buttons and rows, all cut from the same five equal parts."],
  [71, "Interface", "You read the same two bars the bakery reads."],
  [79, "Brand", "And on top, an M made from an equals sign."],
] as const;

export function Layers() {
  const film = useRef<FramesHandle>(null);
  const [at, setAt] = useState(-1);
  const [shut, setShut] = useState(false);
  const root = useScrub<HTMLElement>((p) => {
    const A = 0.16, B = 0.86;
    let f: number;
    if (p < A) f = mix(0, 44, easeIO(span(p, 0.02, A)));
    else if (p < B) f = mix(46, 82, span(p, A, B));
    else f = mix(82, 119, span(p, B, 0.98));
    film.current?.draw(f);
    setAt(p < A - 0.03 || p > B + 0.02 ? -1 : Math.min(4, Math.max(0, Math.floor(((p - A) / (B - A)) * 5))));
    setShut(p > 0.95);
  });
  return (
    <section ref={root} className="layers" aria-label="What a payment is made of">
      <div className="layers-stage">
        <Frames handle={film} name="layers" count={120} className="layers-film" label="The phone opens into five layers, from a ledger at the back to the Monetra brand at the front, and closes again." />
        <div className="layers-head" data-off={at >= 0 || shut}>
          <h2 className="h big">Open one up</h2>
          <p className="m">A payment of 11.40, all the way down.</p>
        </div>
        <ol className="layers-list">
          {LAYERS.map(([, t, d], i) => (
            <li key={t} data-on={i === at} data-past={i < at}>
              <h3 className="h">{t}</h3>
              <p className="m">{d}</p>
            </li>
          ))}
        </ol>
        <p className="h big layers-end" data-on={shut}>
          All of it agrees.
        </p>
      </div>
    </section>
  );
}
