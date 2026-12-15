import { Arrow } from "@/components/marks";
import { Go } from "@/components/Passage";

export default function NotFound() {
  return (
    <section className="wrap" style={{ minHeight: "100svh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 28, paddingTop: "var(--nav)" }}>
      <h1 className="d xl">This door opens <br />onto nothing.</h1>
      <p className="e">The page has moved, or it was never built.</p>
      <Go href="/houses" className="btn">See the houses <Arrow /></Go>
    </section>
  );
}
