"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Arrow, Logo } from "./marks";
import { Go } from "./Passage";
import { Lines } from "./Reveal";

export function Footer() {
  const path = usePathname();
  return (
    <footer className="foot">
      {path !== "/viewing" && (
        <div className="foot-hero">
          <div className="foot-say">
            <Lines lines={["Come and", "see it late."]} className="d xl" />
            <div>
              <p className="e">Viewings are held in the last two hours of sun. We will leave the front door open.</p>
              <Go href="/viewing" className="btn btn-lime" style={{ marginTop: 28 }}>
                Arrange a viewing <Arrow />
              </Go>
            </div>
          </div>
          <div className="foot-img">
            <Image src="/img/dusk.webp" alt="A lit doorway between two cypresses after sunset, reflected in still water." fill sizes="(max-width: 900px) 100vw, 50vw" quality={82} />
          </div>
        </div>
      )}
      <div className="foot-base">
        <div>
          <Logo className="word" title="Aurel Estates" />
          <p className="f">Aurel Estates is a fictional company. Ilvaro, its houses and their measurements are fictional too, and nothing here is for sale.</p>
        </div>
        <nav aria-label="Footer">
          <Go href="/houses">All houses</Go>
          <Go href="/viewing">Arrange a viewing</Go>
          <Go href="/houses/the-long-wall">The Long Wall</Go>
          <Go href="/brand">Brand</Go>
          <Go href="/houses/house-of-five-rooms">House of Five Rooms</Go>
          <Go href="/houses/olive-court">Olive Court</Go>
        </nav>
        <p className="f foot-credit">
          Concept Project | Independent Creative Direction &amp; Design
          <br />
          eddie.codes
        </p>
      </div>
    </footer>
  );
}
