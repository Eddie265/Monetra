"use client";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { useTall } from "@/lib/motion";

export type FramesHandle = { draw: (frame: number) => void };

/**
 * A film shot that can be scrubbed. Loads coarse to fine (every 8th frame first), so scrolling works
 * long before the last frame arrives, and starts only when the section is near.
 */
export function Frames({ name, count, label, handle, className }: { name: string; count: number; label: string; handle: Ref<FramesHandle>; className?: string }) {
  const tall = useTall();
  const canvas = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<(HTMLImageElement | undefined)[]>([]);
  const want = useRef(0);
  const shown = useRef(-1);

  const paint = useRef(() => {
    const c = canvas.current;
    if (!c) return;
    let best = -1;
    for (let d = 0; d < count && best < 0; d++) {
      if (imgs.current[want.current - d]) best = want.current - d;
      else if (imgs.current[want.current + d]) best = want.current + d;
    }
    if (best < 0 || best === shown.current) return;
    const im = imgs.current[best]!;
    if (c.width !== im.naturalWidth) {
      c.width = im.naturalWidth;
      c.height = im.naturalHeight;
    }
    c.getContext("2d")?.drawImage(im, 0, 0);
    shown.current = best;
  });

  useImperativeHandle(handle, () => ({
    draw(f) {
      want.current = Math.max(0, Math.min(count - 1, Math.round(f)));
      paint.current();
    },
  }), [count]);

  useEffect(() => {
    let dead = false;
    imgs.current = [];
    shown.current = -1;
    const dir = `/film/${name}-${tall ? "tall" : "wide"}`;
    const order: number[] = [0, count - 1];
    for (const step of [8, 4, 2, 1]) for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i);
    const load = (i: number) =>
      new Promise<void>((ok) => {
        const im = new Image();
        im.decoding = "async";
        im.onload = () => {
          if (!dead) {
            imgs.current[i] = im;
            paint.current();
          }
          ok();
        };
        im.onerror = () => ok();
        im.src = `${dir}/${String(i + 1).padStart(3, "0")}.webp`;
      });
    const run = async () => {
      const q = [...order];
      await Promise.all(
        Array.from({ length: 6 }, async () => {
          while (q.length && !dead) await load(q.shift()!);
        }),
      );
    };
    const start = () => (document.readyState === "complete" ? run() : window.addEventListener("load", run, { once: true }));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: "120% 0px" },
    );
    if (canvas.current) io.observe(canvas.current);
    return () => {
      dead = true;
      io.disconnect();
      window.removeEventListener("load", run);
    };
  }, [name, count, tall]);

  return <canvas ref={canvas} className={className} role="img" aria-label={label} width={16} height={9} />;
}
