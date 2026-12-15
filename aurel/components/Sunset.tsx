"use client";
import { useEffect, useRef } from "react";
import SUN from "@/lib/sun.json";
import { clamp, mix, span, useReducedMotion, useScrub, useTall } from "@/lib/motion";
import { Arrow, Sun } from "./marks";
import { Go } from "./Passage";
import "./sunset.css";

const N = SUN.length;
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);

/** The same wall from late afternoon to after dark. Rendered frames are cross-faded, so the sun moves with the scroll. */
export function Sunset() {
  const tall = useTall();
  const still = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<(HTMLImageElement | undefined)[]>([]);
  const at = useRef(0);
  const one = useRef<HTMLDivElement>(null);
  const two = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const dial = useRef<HTMLElement>(null);

  const paint = useRef(() => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    const near = (i: number, dir: 1 | -1) => {
      for (let k = i; k >= 0 && k < N; k += dir) if (imgs.current[k]) return k;
      return -1;
    };
    let a = near(Math.floor(at.current), -1);
    const b0 = near(Math.ceil(at.current), 1);
    if (a < 0) a = b0;
    if (a < 0) return;
    const b = b0 < 0 ? a : b0;
    const A = imgs.current[a]!;
    if (c.width !== A.naturalWidth || c.height !== A.naturalHeight) {
      c.width = A.naturalWidth;
      c.height = A.naturalHeight;
    }
    g.globalAlpha = 1;
    g.drawImage(A, 0, 0);
    if (b !== a) {
      g.globalAlpha = clamp((at.current - a) / (b - a));
      g.drawImage(imgs.current[b]!, 0, 0);
    }
  });

  const ref = useScrub<HTMLElement>((p) => {
    const q = span(p, 0.04, 0.86);
    at.current = q * (N - 1);
    paint.current();
    const i = Math.min(N - 2, Math.floor(at.current));
    const m = Math.round(mix(mins(SUN[i].time), mins(SUN[i + 1].time), at.current - i));
    if (time.current) time.current.textContent = `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
    if (dial.current) {
      dial.current.style.setProperty("--q", String(q));
      dial.current.parentElement!.dataset.dark = String(q > 0.7);
    }
    const out = span(p, 0.2, 0.36);
    const inn = span(p, 0.74, 0.9);
    if (one.current) {
      one.current.style.opacity = String(1 - out);
      one.current.style.transform = `translateY(${-out * 5}vh)`;
      one.current.style.visibility = out === 1 ? "hidden" : "visible";
    }
    if (two.current) {
      two.current.style.opacity = String(inn);
      two.current.style.transform = `translateY(${(1 - inn) * 5}vh)`;
      two.current.style.visibility = inn === 0 ? "hidden" : "visible";
    }
  });

  useEffect(() => {
    let dead = false;
    imgs.current = [];
    const order: number[] = [0, N - 1];
    for (const s of [6, 3, 1]) for (let i = 0; i < N; i += s) if (!order.includes(i)) order.push(i);
    const pull = async () => {
      while (order.length && !dead) {
        const i = order.shift()!;
        const im = new Image();
        im.src = `/sun/${tall ? "tall" : "wide"}/${String(i).padStart(3, "0")}.webp`;
        await im.decode().catch(() => {});
        if (dead || !im.naturalWidth) continue;
        imgs.current[i] = im;
        paint.current();
      }
    };
    for (let k = 0; k < 3; k++) pull();
    return () => {
      dead = true;
    };
  }, [tall]);

  return (
    <section ref={ref} className="sunset" data-still={still} aria-label="One wall, one evening">
      <div className="sunset-stage">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet="/sun/tall/000.webp" />
          <img src="/sun/wide/000.webp" alt="" fetchPriority="high" />
        </picture>
        <canvas ref={canvas} role="img" aria-label="A long white wall behind still water. As you scroll, the sun sets on it and the doorway lights up." />
        <div ref={one} className="sunset-one">
          <h1 className="d">
            Gold is a <br />
            time of day.
          </h1>
          <p className="e">Twenty-four houses above the water at Ilvaro, each one turned to face the evening.</p>
        </div>
        <div ref={two} className="sunset-two">
          <p className="d">
            Come home <br />
            by the light.
          </p>
          <Go href="/houses" className="btn btn-lime">
            See the houses <Arrow />
          </Go>
        </div>
        <p className="sunset-cap cap">
          <Sun />
          <span>The Long Wall</span>
          <i ref={dial} aria-hidden="true" />
          <span ref={time}>{SUN[0].time}</span>
        </p>
      </div>
    </section>
  );
}
