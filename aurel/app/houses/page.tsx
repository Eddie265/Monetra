import type { Metadata } from "next";
import { Arrow } from "@/components/marks";
import { Go } from "@/components/Passage";
import { PlanView } from "@/components/PlanView";
import { Lines, Lit, Rise } from "@/components/Reveal";
import { HOUSES } from "@/lib/houses";
import "./houses.css";

export const metadata: Metadata = { title: "Houses", description: "Three house types at Ilvaro: The Long Wall, House of Five Rooms and Olive Court." };

export default function Houses() {
  return (
    <div className="hs">
      <header className="wrap hs-top">
        <Lines as="h1" lines={["Three ways to", "face the evening"]} className="d xl" />
      </header>
      {HOUSES.map((h, i) => (
        <article className="wrap hs-row" key={h.slug} data-side={i % 2}>
          <Go href={`/houses/${h.slug}`} className="hs-pic" tabIndex={-1} aria-hidden="true">
            <Lit name={h.image} ratio={i === 1 ? "1 / 1.12" : "3 / 2"} focus={h.focus} sizes="(max-width: 900px) 100vw, 60vw" alt="" first={i === 0} />
          </Go>
          <div className="hs-say">
            <p className="cap dim">{h.name}, {h.time}</p>
            <h2 className="d lg">{h.name}</h2>
            <p className="e">{h.line}</p>
            <Rise className="hs-plan"><PlanView plan={h.plan} label={`Floor plan of ${h.name}`} /></Rise>
            <Go href={`/houses/${h.slug}`} className="btn">See the house <Arrow /></Go>
          </div>
        </article>
      ))}
    </div>
  );
}
