"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { easeIO, useScrub } from "@/lib/motion";
import { fmt } from "@/lib/money";

const THINGS = [
  ["stool", 6400, "One stool", "The shop gets exactly what you see.", "58%"],
  ["plates", 7400, "Dinner, four ways", "Split the bill before the coffee comes.", "56%"],
  ["wheel", 3600, "One new wheel", "Paid before you ride away.", "58%"],
  ["key", 94000, "One month, one key", "Rent that sends its own receipt.", "52%"],
  ["coffee", 1140, "Two coffees, one loaf", "Small payments count the same.", "58%"],
  ["lamp", 3800, "One good lamp", "Buy it. Switch it on. Done.", "54%"],
] as const;

/** The object posters as one long page: the thing moves up while its price moves down. */
export function Objects() {
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const N = THINGS.length;
  const root = useScrub<HTMLElement>((p) => {
    const raw = p * (N - 1);
    const i = Math.min(N - 2, Math.floor(raw));
    const f = raw - i;
    // rest on each object, then move
    const pos = i + easeIO(Math.min(1, Math.max(0, (f - 0.2) / 0.6)));
    const tall = matchMedia("(max-width: 760px)").matches;
    const d = (pos / N) * 100;
    const ax = tall ? "X" : "Y";
    if (left.current) left.current.style.transform = `translate${ax}(${-d}%)`;
    if (right.current) right.current.style.transform = `translate${ax}(${-100 + 100 / N + d}%)`;
    setAt(Math.round(pos));
  });
  return (
    <section ref={root} className="things" aria-label="The thing on one side equals the number on the other">
      <div className="things-stage">
        <div className="things-a">
          <div className="things-track" ref={left}>
            {THINGS.map(([n, , , , pos]) => (
              <div key={n} className="thing">
                <Image src={`/img/${n}.webp`} alt="" fill quality={82} sizes="(max-width: 760px) 100vw, 50vw" style={{ objectPosition: `50% ${pos}` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="things-b">
          <div className="things-track rev" ref={right}>
            {THINGS.map(([n, price, name, line]) => (
              <div key={n} className="thing price">
                <p className="n">{fmt(price)}</p>
                <h2 className="h">{name}</h2>
                <p className="m">{line}</p>
              </div>
            ))}
          </div>
          <p className="u things-count" aria-hidden="true">
            {THINGS.map(([n], i) => (
              <i key={n} data-on={i === at} />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
