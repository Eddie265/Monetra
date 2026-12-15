import MARKS from "@/lib/marks.json";
import ICONS from "@/lib/icons.json";

type Mark = keyof typeof MARKS;
export type IconName = keyof typeof ICONS;

/** Logo drawn from the brand's own geometry (source/brand.py), so it takes the colour of the text around it. */
export function Logo({ kind = "wordmark-one-line", className, title }: { kind?: Mark; className?: string; title?: string }) {
  const m = MARKS[kind];
  return (
    <svg viewBox={m.viewBox} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d={m.d} fill="currentColor" />
    </svg>
  );
}

/** The monogram in its parts: a sunlit wall, a shaded wall and a door that swaps colour down the middle. */
export const MONO = (() => {
  const c = 50, tw = 9, dw = 13.5, dt = 60, H = 130, t = 4.6, w = 100;
  const l = (y: number) => c - tw - (c - tw) * y / H;
  const th = t * Math.hypot(c - tw, H) / H;
  const p = (...q: number[]) => q.map((v) => +v.toFixed(2)).join(" ");
  return {
    shade: `M${p(c, 0)}L${p(c + tw, 0)}L${p(w, H)}L${p(c + dw, H)}L${p(c + dw, dt)}L${p(c, dt)}Z`,
    sun: `M${p(c - tw, 0)}L${p(c, 0)}L${p(c, t)}L${p(l(t) + th, t)}L${p(l(H) + th, H)}L${p(0, H)}Z`,
    door: `M${p(c - dw, dt)}L${p(c, dt)}L${p(c, H)}L${p(c - dw, H)}Z`,
  };
})();

export function Icon({ name, className = "icon" }: { name: IconName; className?: string }) {
  const i = ICONS[name];
  return <svg viewBox={i.viewBox} className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: i.body }} />;
}

/** Half a sun: the brand's mark for an hour. */
export function Sun({ className }: { className?: string }) {
  return (
    <svg viewBox="-1.1 -1.1 2.2 2.2" className={className} aria-hidden="true">
      <circle r="1" fill="none" stroke="currentColor" strokeWidth="0.12" />
      <path d="M0 1A1 1 0 0 1 0 -1Z" fill="currentColor" />
    </svg>
  );
}

export function Arrow({ className = "arr" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 10" className={className} aria-hidden="true">
      <path d="M0 5H16M12 1L16 5L12 9" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
