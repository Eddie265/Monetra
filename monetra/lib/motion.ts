"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Progress of p through the window a → b. */
export const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 4;

function media(query: string, fallback = false) {
  return () =>
    useSyncExternalStore(
      (cb) => {
        const m = matchMedia(query);
        m.addEventListener("change", cb);
        return () => m.removeEventListener("change", cb);
      },
      () => matchMedia(query).matches,
      () => fallback,
    );
}
export const useReducedMotion = media("(prefers-reduced-motion: reduce)");
export const useTall = media("(max-aspect-ratio: 4/5)");

/**
 * Scroll position of a tall section with a sticky stage inside: 0 when its top meets the top of the
 * window, 1 when its bottom meets the bottom. The value is eased so wheel steps feel continuous.
 * `cover` measures from entering the window to leaving it instead.
 */
export function useScrub<T extends HTMLElement>(draw: (p: number, el: T) => void, mode: "pin" | "cover" = "pin") {
  const ref = useRef<T>(null);
  const fn = useRef(draw);
  useEffect(() => {
    fn.current = draw;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let cur = -1;
    const target = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return mode === "pin" ? clamp(-r.top / Math.max(1, r.height - vh)) : clamp((vh - r.top) / (vh + r.height));
    };
    const tick = () => {
      const t = target();
      const next = cur < 0 || still.matches ? t : cur + (t - cur) * 0.14;
      cur = Math.abs(t - next) < 0.0002 ? t : next;
      fn.current(cur, el);
      raf = cur === t ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.addEventListener("scroll", wake, { passive: true });
          window.addEventListener("resize", wake);
        } else {
          window.removeEventListener("scroll", wake);
          window.removeEventListener("resize", wake);
        }
        wake();
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [mode]);
  return ref;
}

/** True once the element has come into view. */
export function useSeen<T extends HTMLElement>(margin = "0px 0px -18% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(ref.current);
    // anything already on screen when the page opens should not wait for a scroll
    const first = requestAnimationFrame(() => {
      const r = ref.current?.getBoundingClientRect();
      if (r && r.top < innerHeight && r.bottom > 0) setSeen(true);
    });
    return () => {
      cancelAnimationFrame(first);
      io.disconnect();
    };
  }, [margin]);
  return [ref, seen] as const;
}
