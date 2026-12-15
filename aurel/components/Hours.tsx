"use client";
import { useState } from "react";
import { mix } from "@/lib/motion";
import "./hours.css";

const W = 1200, H = 620, BASE = 400, DW = 118, DH = (DW * 70) / 27;
type RGB = [number, number, number];
/* minutes, wall, floor, light on the floor */
const STOPS: [number, RGB, RGB, RGB][] = [
  [390, [124, 136, 146], [104, 114, 122], [222, 190, 152]],
  [520, [205, 203, 198], [178, 173, 165], [246, 232, 208]],
  [780, [242, 238, 230], [214, 205, 191], [251, 249, 244]],
  [1000, [236, 224, 206], [201, 184, 160], [250, 232, 200]],
  [1110, [214, 183, 146], [160, 130, 100], [238, 184, 118]],
  [1170, [91, 105, 116], [66, 76, 84], [189, 128, 73]],
];
const SAY: [number, string][] = [
  [500, "The far room is awake first. Everyone else has an hour."],
  [680, "The light leaves the table and starts across the floor."],
  [880, "Noon. The walls are white and the doorway is only a doorway."],
  [1040, "It has turned around. Now it is coming in from the sea."],
  [1130, "This is the hour the houses were drawn for."],
  [1200, "Last light. It reaches the back wall, then it goes."],
];
const css = (a: RGB, b: RGB, t: number) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t))).join(" ")})`;

/** Drag the hour and the sun comes through the door. The shape of the light is the brand's own formula (hour() in source/brand.py). */
export function Hours() {
  const [m, setM] = useState(1065);
  const k = (m - 780) / 390;
  const s = Math.max(0, STOPS.findIndex((_, i) => i < STOPS.length - 1 && m <= STOPS[i + 1][0]));
  const [A, B] = [STOPS[s], STOPS[s + 1]];
  const t = (m - A[0]) / (B[0] - A[0]);
  const x = (W - DW) / 2;
  const ln = DH * (0.1 + 0.62 * Math.abs(k) ** 1.3);
  const sx = -k * DW * 2 * Math.abs(k) ** 0.35;
  const label = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const dark = m < 450 || m > 1135;
  const pts = (q: number[][]) => q.map((v) => v.map((n) => n.toFixed(1)).join()).join(" ");
  return (
    <section className="hours" style={{ background: css(A[1], B[1], t), color: dark ? "var(--lime)" : "var(--night)" }} aria-labelledby="hours-h">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="fall" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.72" />
          </linearGradient>
          <mask id="fade"><rect width={W} height={H} fill="url(#fall)" /></mask>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={1 + Math.abs(k) * 2.4} /></filter>
        </defs>
        <rect x={-W} y={BASE} width={W * 3} height={H} fill={css(A[2], B[2], t)} />
        <g filter="url(#soft)" mask="url(#fade)">
          <polygon points={pts([[x, BASE], [x + DW, BASE], [x + DW + sx, BASE + ln], [x + sx, BASE + ln]])} fill={css(A[3], B[3], t)} />
        </g>
        <rect x={x} y={BASE - DH} width={DW} height={DH} fill={css(A[3], B[3], t)} />
        <polygon points={pts(k > 0 ? [[x, BASE - DH], [x + 13, BASE - DH + 9], [x + 13, BASE - 5], [x, BASE]] : [[x + DW, BASE - DH], [x + DW - 13, BASE - DH + 9], [x + DW - 13, BASE - 5], [x + DW, BASE]])} fill={css(A[2], B[2], t)} />
      </svg>
      <div className="hours-in wrap">
        <div>
          <h2 id="hours-h" className="d lg">One doorway, <br />one day</h2>
          <p className="e" aria-live="polite">{SAY.find(([u]) => m < u)?.[1]}</p>
        </div>
        <div className="hours-ctl">
          <output className="d" htmlFor="hour">{label}</output>
          <label className="sr" htmlFor="hour">Hour of the day</label>
          <input id="hour" type="range" min={390} max={1170} step={5} value={m} onChange={(e) => setM(+e.target.value)} aria-valuetext={label} />
          <p className="cap hours-ends"><span>06:30</span><span>Drag the sun</span><span>19:30</span></p>
        </div>
      </div>
    </section>
  );
}
