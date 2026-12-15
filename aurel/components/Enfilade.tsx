"use client";
import Image from "next/image";
import { useRef } from "react";
import { clamp, useReducedMotion, useScrub } from "@/lib/motion";
import { Arrow } from "./marks";
import { Go } from "./Passage";
import "./enfilade.css";

const DOORS = 5;
const R = 0.556; /* each doorway in the render is this much smaller than the one before it */
const END = 3.5 * R ** -(DOORS - 1);
const ROOMS = ["Hall", "Table", "Library", "Garden room", "Sea room"];

/** Walk through the house. One render, cut at its doorway and nested inside itself, so every door stays sharp as you reach it. */
export function Enfilade() {
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const end = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const tail = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const ref = useScrub<HTMLElement>((p, el) => {
    const z = clamp(p / 0.88);
    const S = END ** z;
    layers.current.forEach((layer, k) => {
      if (!layer) return;
      const s = S * R ** k;
      layer.style.transform = `scale(${s})`;
      layer.style.visibility = s > 3.6 ? "hidden" : "visible";
    });
    if (end.current) {
      // the last room always fills the last doorway, and stops growing once it fills the window
      const w = el.querySelector<HTMLElement>(".enf-layer")!.offsetWidth * S * R ** (DOORS - 1);
      end.current.style.transform = `scale(${Math.min(1, Math.max((w * 0.36) / innerWidth, (w * 0.66) / innerHeight))})`;
    }
    if (head.current) head.current.style.opacity = String(1 - clamp(p / 0.12));
    if (tail.current) {
      const a = clamp((p - 0.84) / 0.1);
      tail.current.style.opacity = String(a);
      tail.current.style.visibility = a ? "visible" : "hidden";
    }
    const n = Math.min(DOORS - 1, Math.floor(Math.max(0, Math.log(S / 1.6) / -Math.log(R) + 0.4)));
    if (room.current && room.current.textContent !== ROOMS[n]) room.current.textContent = ROOMS[n];
  });
  return (
    <section ref={ref} className="enf" data-still={still} aria-label="House of Five Rooms, seen from the front door">
      <div className="enf-stage">
        <div ref={end} className="enf-end" style={{ zIndex: 0 }}>
          <Image src="/img/living.webp" alt="The last room, open to the water and the hills beyond it." fill sizes="100vw" quality={82} />
        </div>
        {Array.from({ length: DOORS }, (_, k) => (
          <div key={k} ref={(el) => { layers.current[k] = el; }} className="enf-layer" style={{ zIndex: DOORS - k, transform: `scale(${R ** k})` }}>
            <Image src="/img/enfilade.webp" alt="" fill sizes="116vw" quality={82} />
          </div>
        ))}
        <div ref={head} className="enf-head">
          <h2 className="d">Five doors, <br />one horizon</h2>
        </div>
        <div ref={tail} className="enf-tail">
          <p className="e">Stand at the front door and you can see straight through the house to the sea.</p>
          <Go href="/houses/house-of-five-rooms" className="btn">
            House of Five Rooms <Arrow />
          </Go>
        </div>
        <p className="enf-cap cap" aria-hidden="true"><span ref={room}>{ROOMS[0]}</span></p>
      </div>
    </section>
  );
}
