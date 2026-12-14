"use client";
import Image from "next/image";
import { useRef } from "react";
import { useScrub } from "@/lib/motion";
import "./street.css";

type Shot = readonly [string, string, number];
const A: Shot[] = [
  ["citylight", "Two street posters: You owe Sam, and Not any more", 4 / 3],
  ["worn-hoodie", "A mannequin in a midnight hoodie with a mint equals sign on the chest", 3 / 2],
  ["street", "Two billboards: I’ll pay you back, and Already did", 24 / 13],
  ["kitset", "Notebook, staff badge and a sheet of stickers", 22 / 15],
];
const B: Shot[] = [
  ["booth", "Exhibition stand reading Get even", 22 / 14],
  ["worn-pair", "Two mannequins: one T-shirt reads I owe you one, the other We’re even", 3 / 2],
  ["lid", "A laptop lid with Monetra stickers", 4 / 3],
  ["reception", "Reception with a desk shaped like an equals sign", 22 / 15],
];

/** Two rows, equal and opposite. */
export function Street({ rows = [A, B] }: { rows?: Shot[][] }) {
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const root = useScrub<HTMLDivElement>((p, el) => {
    els.current.forEach((r, i) => {
      if (!r) return;
      const over = r.scrollWidth - el.clientWidth;
      r.style.transform = `translate3d(${-over * (i % 2 ? 1 - p : p)}px,0,0)`;
    });
  }, "cover");
  return (
    <div ref={root} className="street">
      {rows.map((row, i) => (
        <div key={i} className="street-row" ref={(el) => void (els.current[i] = el)}>
          {row.map(([n, alt, r]) => (
            <figure key={n} style={{ aspectRatio: r }}>
              <Image src={`/img/${n}.webp`} alt={alt} fill quality={82} sizes="(max-width: 760px) 90vw, 46vw" />
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}
