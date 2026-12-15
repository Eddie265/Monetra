import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/marks";
import { Go } from "@/components/Passage";
import { PlanView } from "@/components/PlanView";
import { Lines, Lit, Rise } from "@/components/Reveal";
import { HOUSES, house } from "@/lib/houses";
import "../houses.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => HOUSES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = house((await params).slug);
  return { title: h?.name, description: h?.line };
}

export default async function HousePage({ params }: Props) {
  const h = house((await params).slug);
  if (!h) notFound();
  return (
    <article>
      <header className="wrap ho-top">
        <Lines as="h1" lines={[h.name]} className="d" />
        <p className="e">{h.line}</p>
      </header>
      <Lit name={h.image} ratio="auto" focus={h.focus} alt={h.line} className="ho-hero" first caption={`${h.name}, ${h.time}`} />
      <section className="wrap ho-body">
        <div>
          <dl className="f ho-facts">
            {h.facts.map(([k, v]) => <div key={k}><dt className="dim">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <p className="f dim note">Ilvaro is fictional, so the price stays blank.</p>
        </div>
        <Rise className="e ho-story">{h.story.map((p) => <p key={p}>{p}</p>)}</Rise>
      </section>
      <section className="wrap ho-gal" aria-label="Pictures">
        {h.gallery.map(([name, cap, r]) => (
          <div key={name} className={r > 1 ? "wide" : undefined} style={{ flex: `${r} 1 0`, minWidth: 0 }}>
            <Lit name={name} sizes="(max-width: 900px) 100vw, 50vw" alt={cap} caption={cap} />
          </div>
        ))}
      </section>
      <section className="ho-plan trav">
        <div className="wrap">
          <div>
            <Lines lines={["The plan"]} />
            <p className="e">{{ 7: "Seven", 8: "Eight", 9: "Nine" }[h.count]} of the twenty-four houses are built to this plan.</p>
            <Go href={`/viewing?house=${h.slug}`} className="btn">Arrange a viewing <Arrow /></Go>
          </div>
          <Rise><PlanView plan={h.plan} label={`Floor plan of ${h.name}`} /></Rise>
        </div>
      </section>
      <nav className="ho-next" aria-label="Other houses">
        {HOUSES.filter((o) => o !== h).map((o) => (
          <Go key={o.slug} href={`/houses/${o.slug}`}><span className="d md">{o.name}</span><span className="f dim">{o.line}</span></Go>
        ))}
      </nav>
    </article>
  );
}
