import Image from "next/image";
import { HOUSES } from "@/lib/houses";
import { Arrow } from "./marks";
import { Go } from "./Passage";
import "./doorways.css";

/** Three doors in one wall. The one you stand in front of opens. */
export function Doorways() {
  return (
    <ul className="ways">
      {HOUSES.map((h) => (
        <li key={h.slug}>
          <Go href={`/houses/${h.slug}`}>
            <span className="way-pic"><Image src={`/img/${h.image}.webp`} alt={h.line} fill sizes="(max-width: 760px) 100vw, 60vw" quality={82} style={{ objectPosition: h.focus }} /></span>
            <span className="way-text">
              <span className="d sm">{h.name}</span>
              <span className="f dim">{h.line}</span>
              <span className="cap">{h.count} of 24 <Arrow /></span>
            </span>
          </Go>
        </li>
      ))}
    </ul>
  );
}
