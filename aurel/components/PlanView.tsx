import type { Plan } from "@/lib/houses";

/** Floor plan in metres, walls solid, water and trees in the brand's shade colours. */
export function PlanView({ plan, label }: { plan: Plan; label: string }) {
  const [w, h] = plan.box;
  return (
    <svg viewBox={`-1 ${-0.5} ${w + 2} ${h + 1}`} role="img" aria-label={label} className="planview">
      {plan.pools.map(([x, y, a, b], i) => <rect key={i} x={x} y={y} width={a} height={b} fill="var(--shadow)" opacity="0.55" />)}
      {plan.lines.map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b}L${c} ${d}`} stroke="currentColor" strokeWidth="0.06" />)}
      {plan.trees.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8d8f7c" opacity="0.7" />)}
      {plan.walls.map(([x, y, a, b], i) => <rect key={i} x={x} y={y} width={a} height={b} fill="currentColor" />)}
      <path d={`M0.2 ${h - 0.1}h5M0.2 ${h - 0.4}v0.6M5.2 ${h - 0.4}v0.6`} stroke="currentColor" strokeWidth="0.08" fill="none" />
      <text x="5.8" y={h + 0.2} fontSize="0.8" fill="currentColor" fontFamily="var(--instrument)">5 m</text>
    </svg>
  );
}
