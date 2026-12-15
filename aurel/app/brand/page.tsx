import type { Metadata } from "next";
import { Icon, Logo, MONO, type IconName } from "@/components/marks";
import { Lines, Lit, Rise } from "@/components/Reveal";
import "./brand.css";

export const metadata: Metadata = { title: "Brand", description: "How the Aurel Estates identity is built from a wall in sun, a wall in shade and the doorway between them." };

const COLOURS = [
  ["Limewash", "#F2EEE6", "Walls at noon. Most pages start here."],
  ["Travertine", "#CFC5B5", "Floors and paper."],
  ["Long Shadow", "#5B6974", "What white walls turn after six."],
  ["Night", "#22231F", "Doors, text and the shaded side."],
  ["Last Light", "#BD8049", "Only where the sun would land."],
] as const;
const ICONS: [IconName, string][] = [["entrance", "Entrance"], ["bedrooms", "Bedrooms"], ["bathrooms", "Bathrooms"], ["interior", "Interior"], ["storeys", "Storeys"], ["plot", "Plot"], ["pool", "Pool"], ["parking", "Parking"], ["orientation", "Orientation"], ["view", "View"], ["plans", "Plans"], ["viewing", "Viewing"]];
const pic = "(max-width: 760px) 100vw, 50vw";

export default function Brand() {
  return (
    <div className="br">
      <header className="br-top wrap">
        <Lines as="h1" lines={["A wall in sun,", "a wall in shade,", "and a door."]} className="d xl" />
        <div className="br-mono">
          <svg viewBox="0 0 100 130" role="img" aria-label="The Aurel monogram, an A made of two walls with a doorway between them">
            <path d={MONO.sun} className="m-sun" />
            <path d={MONO.shade} className="m-shade" />
            <path d={MONO.door} className="m-door" />
          </svg>
        </div>
      </header>
      <Lit name="m-entrance" ratio="auto" alt="Brass letters spelling Aurel Estates on a white wall, with a tree's shadow across them." className="br-full" caption={null} />
      <section className="wrap br-sec">
        <Lines lines={["Gold is never a finish"]} />
        <Rise className="e br-lead"><p>Most property brands print gold. Aurel waits for it. The colour appears only where sunlight would land, which makes it the rarest thing on the page.</p></Rise>
        <ul className="br-cols">
          {COLOURS.map(([n, h, t]) => (
            <li key={n} style={{ background: h, color: ["#5B6974", "#22231F"].includes(h) ? "#F2EEE6" : "#22231F" }}>
              <span className="d sm">{n}</span><span className="f">{t}</span><span className="cap">{h}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap br-type">
        <div><p className="d br-aa">Aa</p><p className="fm">Fraunces Light</p><p className="f dim">Headlines, and essays in its text cut.</p></div>
        <div><p className="fm br-aa">Aa</p><p className="fm">Instrument Sans</p><p className="f dim">Facts, times and measurements.</p></div>
      </section>
      <section className="night br-icons">
        <div className="wrap">
          <Lines lines={["Twelve icons, each", "with one lit side"]} />
          <ul>{ICONS.map(([n, t]) => <li key={n}><Icon name={n} /><span className="f">{t}</span></li>)}</ul>
        </div>
      </section>
      <section className="wrap br-use">
        <Lines lines={["The sun is expected at seven"]} />
        <div className="br-posters">
          <Lit name="p-gold" sizes="33vw" alt="Poster: Gold is a time of day." />
          <Lit name="p-five-doors" sizes="33vw" alt="Poster: Five doors, one horizon." />
          <Lit name="p-hours" sizes="33vw" alt="Poster showing one doorway through one day." />
        </div>
        <div className="br-mocks">
          <Lit name="m-brochures" sizes={pic} alt="Brochures and cards laid out on stone in evening light." />
          <Lit name="m-wayfinding" sizes={pic} alt="A dark wayfinding post beside a stone path." />
          <Lit name="m-cards" sizes={pic} alt="Two business cards, one pale and one dark." />
          <Lit name="m-billboard" sizes={pic} alt="An Aurel Estates billboard." />
          <Lit name="m-reception" sizes={pic} alt="The Aurel Estates reception desk." />
          <Lit name="m-stationery" sizes={pic} alt="Aurel Estates letterhead and envelopes." />
        </div>
      </section>
      <section className="trav br-end"><Logo kind="wordmark-primary" title="Aurel Estates" /></section>
    </div>
  );
}
