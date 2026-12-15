"use client";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { HOUSES, SITE } from "@/lib/houses";
import { Arrow } from "./marks";
import { Go } from "./Passage";
import "./siteplan.css";

const WIDE = { long: 32, five: 27, court: 21 };
const pos = (h: (typeof SITE)[number]) => ({ x: 136 + h.col * 47 + (h.row % 2) * 20, y: 168 - h.row * 42 });
const TREES = [[122, 150, 4], [175, 184, 3], [262, 186, 3.4], [420, 170, 4.4], [128, 108, 3.6], [430, 112, 3.4], [118, 62, 4], [424, 40, 4.2], [224, 20, 3], [330, 19, 3.6], [150, 22, 3.2]];

/** The hillside as drawn in the catalogue: four rows, every other one stepped aside, so nobody stands in anybody's evening. */
export function SitePlan() {
  const [kind, setKind] = useState<"all" | keyof typeof WIDE>("all");
  const [n, setN] = useState(2);
  const refs = useRef<Record<number, SVGGElement | null>>({});
  const pick = SITE[n - 1];
  const house = HOUSES.find((h) => h.key === pick.key)!;
  const on = (h: (typeof SITE)[number]) => kind === "all" || h.key === kind;

  const choose = (k: typeof kind) => {
    setKind(k);
    if (k !== "all" && pick.key !== k) setN(SITE.find((h) => h.key === k)!.n);
  };
  const keys = (e: KeyboardEvent) => {
    const list = SITE.filter(on);
    const i = list.findIndex((h) => h.n === n);
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = list[(i + step + list.length) % list.length].n;
    setN(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="site">
      <div className="site-map">
        <div className="site-kinds" role="group" aria-label="Show">
          <button type="button" className="fm" aria-pressed={kind === "all"} onClick={() => choose("all")}>All 24</button>
          {HOUSES.map((h) => (
            <button type="button" className="fm" key={h.key} aria-pressed={kind === h.key} onClick={() => choose(h.key)}>
              {h.name} <span>{h.count}</span>
            </button>
          ))}
        </div>
        <svg viewBox="108 8 330 220" role="radiogroup" aria-label="Houses on the hillside" onKeyDown={keys}>
          <path d="M100 202C160 194 205 208 262 201S380 192 446 203V240H100Z" fill="var(--shadow)" />
          {TREES.map(([x, y, r], i) => (
            <g key={i}><circle cx={x + r * 0.9} cy={y - r * 0.5} r={r} fill="var(--trav)" /><circle cx={x} cy={y} r={r} fill="#8d8f7c" /></g>
          ))}
          {SITE.map((h) => {
            const { x, y } = pos(h);
            const w = WIDE[h.key];
            const sel = h.n === n;
            return (
              <g key={h.n} ref={(el) => { refs.current[h.n] = el; }} className="plot" data-off={!on(h)} role="radio" aria-checked={sel} aria-label={`House ${h.n}, ${HOUSES.find((q) => q.key === h.key)!.name}`} tabIndex={sel ? 0 : -1} onClick={() => { if (!on(h)) setKind("all"); setN(h.n); }}>
                <rect x={x - 7} y={y - 14} width={w + 18} height={40} fill="transparent" />
                <path d={`M${x} ${y}l9 -7h${w}v14l-9 7z`} fill="var(--shadow)" opacity="0.28" />
                <rect x={x} y={y} width={w} height={14} className="plot-w" />
                <rect x={x + w * 0.44} y={y + 7.5} width={2.5} height={6.5} className="plot-d" />
                <text x={x} y={y + 21} className="plot-n">{h.n}</text>
              </g>
            );
          })}
          <text x="124" y="220" className="plot-sea">The water</text>
        </svg>
      </div>
      <div className="site-card" aria-live="polite">
        <div className="site-pic">
          {HOUSES.map((h) => (
            <Image key={h.key} src={`/img/${h.image}.webp`} alt="" fill sizes="(max-width: 900px) 100vw, 30vw" quality={82} data-on={h.key === pick.key} style={{ objectPosition: h.focus }} />
          ))}
        </div>
        <div className="site-text">
          <p className="cap dim">House {n}, {["by the water", "second row", "third row", "top of the hill"][pick.row]}</p>
          <h3 className="d sm">{house.name}</h3>
          <dl className="f">
            {house.facts.filter(([k]) => ["Bedrooms", "Interior", "Faces"].includes(k)).map(([k, v]) => (
              <div key={k}><dt className="dim">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <div className="site-go">
            <Go href={`/viewing?house=${house.slug}&n=${n}`} className="btn">See house {n} <Arrow /></Go>
            <Go href={`/houses/${house.slug}`} className="more">About this house</Go>
          </div>
        </div>
      </div>
    </div>
  );
}
