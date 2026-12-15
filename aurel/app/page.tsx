import { Doorways } from "@/components/Doorways";
import { Enfilade } from "@/components/Enfilade";
import { Hours } from "@/components/Hours";
import { Lines, Lit, Rise } from "@/components/Reveal";
import { SitePlan } from "@/components/SitePlan";
import { Sunset } from "@/components/Sunset";
import "./home.css";

export default function Home() {
  return (
    <>
      <Sunset />
      <section className="start wrap">
        <Lines lines={["It starts a little", "before six."]} className="d xl" />
        <Lit name="court" ratio="1 / 1" sizes="(max-width: 760px) 100vw, 45vw" alt="A sunken courtyard with one old olive tree, half of it already in shade." caption="Olive Court, 18:20" className="start-a" />
        <div className="start-b">
          <Rise className="e">
            <p>The sun drops under the olive trees, finds the first wall, and for about two hours every room changes colour.</p>
            <p>We chose the site for those two hours. Then we turned every house to face them.</p>
          </Rise>
          <Lit name="detail" ratio="27 / 34" sizes="(max-width: 760px) 60vw, 24vw" alt="A tall oak door with a long brass handle, sunlight crossing its top corner." caption="Front door, 18:05" />
        </div>
      </section>
      <Hours />
      <section className="three">
        <div className="wrap three-top">
          <Lines lines={["Three houses,", "drawn for one hour"]} />
        </div>
        <Doorways />
      </section>
      <Enfilade />
      <section className="hill wrap" id="hillside">
        <div className="hill-top">
          <Lines lines={["Twenty-four houses,", "none in another’s shade"]} />
          <Rise className="e"><p>Every other row steps sideways, so the sun reaches each front door. Choose a house to see where it stands.</p></Rise>
        </div>
        <SitePlan />
      </section>
      <section className="promise">
        <Lit name="terrace" ratio="auto" alt="White houses stepping up a dry hillside above blue water." className="promise-pic" caption={null} />
        <div className="promise-say paper">
          <Lines lines={["You own the light too"]} className="d md" as="h2" />
          <Rise className="e"><p>No later building may shade a west-facing opening. It is written into every title.</p></Rise>
        </div>
      </section>
    </>
  );
}
