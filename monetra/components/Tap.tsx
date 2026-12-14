"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTall } from "@/lib/motion";

/** The tap from the film. Plays once when it comes into view, then holds on "Even." */
export function Tap({ children }: { children: ReactNode }) {
  const v = useRef<HTMLVideoElement>(null);
  const tall = useTall();
  const [ended, setEnded] = useState(false);
  const tag = tall ? "tall" : "wide";
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.play().catch(() => {});
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [tag]);
  return (
    <section className="tap" aria-label="Monetra for business">
      <video ref={v} key={tag} muted playsInline preload="metadata" poster={`/film/tap-${tag}.webp`} onEnded={() => setEnded(true)} onPlay={() => setEnded(false)}
        aria-label="A phone touches a payment terminal on a bakery counter. Both screens change to Even, 11.40 paid and 11.40 received.">
        <source src={`/film/tap-${tag}.mp4`} type="video/mp4" />
      </video>
      <div className="tap-in">
        {children}
        <button type="button" className="tap-again m" data-on={ended} onClick={() => { if (v.current) { v.current.currentTime = 0; v.current.play(); } }}>
          Tap again
        </button>
      </div>
    </section>
  );
}
