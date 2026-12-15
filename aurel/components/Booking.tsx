"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { HOUSES, SITE } from "@/lib/houses";
import { clock, dayDate, dayName, days, slots, sunset } from "@/lib/sun";
import { Logo } from "./marks";

const never = () => () => {};

export function Booking() {
  const q = useSearchParams();
  const live = useSyncExternalStore(never, () => true, () => false);
  const num = Number(q.get("n"));
  const [slug, setSlug] = useState(HOUSES.find((h) => h.slug === q.get("house"))?.slug ?? HOUSES[0].slug);
  const [d, setD] = useState(0);
  const [s, setS] = useState(2);
  const [kept, setKept] = useState(false);
  const done = useRef<HTMLHeadingElement>(null);
  const list = useMemo(() => (live ? days(14) : []), [live]);
  const house = HOUSES.find((h) => h.slug === slug)!;
  const plot = SITE[num - 1]?.key === house.key ? num : 0;
  if (!list.length) return <div className="book" style={{ minHeight: 700 }} />;
  const day = list[d];
  const times = slots(day);

  const keep = () => {
    setKept(true);
    requestAnimationFrame(() => done.current?.focus());
  };
  return (
    <div className="book">
      <form className="book-form" onSubmit={(e) => { e.preventDefault(); keep(); }}>
        <fieldset disabled={kept}>
          <legend className="d sm">Which house?</legend>
          <div className="book-houses">
            {HOUSES.map((h) => (
              <label key={h.slug}>
                <input type="radio" name="house" className="sr" checked={slug === h.slug} onChange={() => setSlug(h.slug)} />
                <span className="book-pic"><Image src={`/img/${h.image}.webp`} alt="" fill sizes="200px" quality={82} style={{ objectPosition: h.focus }} /></span>
                <span className="fm">{h.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset disabled={kept}>
          <legend className="d sm">Which evening?</legend>
          <div className="book-days">
            {list.map((x, i) => (
              <label key={i}>
                <input type="radio" name="day" className="sr" checked={d === i} onChange={() => setD(i)} aria-label={`${dayName(x, true)} ${dayDate(x)}`} />
                <span className="cap">{dayName(x)}</span>
                <span className="d">{x.getUTCDate()}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset disabled={kept}>
          <legend className="d sm">What time?</legend>
          <p className="f dim">The sun sets at {clock(sunset(day))} that day.</p>
          <div className="book-times">
            {times.map((x, i) => (
              <label key={i}>
                <input type="radio" name="time" className="sr" checked={s === i} onChange={() => setS(i)} />
                <span className="d">{clock(x)}</span>
                <span className="cap">{["Sun on the water", "Sun on the wall", "Gold", "Last light"][i]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {!kept && <button className="btn btn-lime" type="submit">Keep this viewing</button>}
      </form>
      <div className="book-card paper" data-kept={kept}>
        <div className="book-top"><Logo className="word" /><Logo kind="monogram-small-use" className="mono" /></div>
        <h2 className="d md" ref={done} tabIndex={-1}>{kept ? `See you at ${clock(times[s])}.` : "Your viewing"}</h2>
        <dl className="f">
          <div><dt className="dim">House</dt><dd>{house.name}{plot ? `, number ${plot}` : ""}</dd></div>
          <div><dt className="dim">Day</dt><dd>{dayName(day, true)}, {dayDate(day)}</dd></div>
          <div><dt className="dim">Time</dt><dd>{clock(times[s])}</dd></div>
          <div><dt className="dim">Meet</dt><dd>At the front door</dd></div>
        </dl>
        <p className="e">{kept ? "We will leave the front door open." : "Come late in the day if you can."}</p>
        {kept ? (
          <div>
            <p className="f dim">This is a concept site, so nothing was sent and no one is expecting you.</p>
            <button type="button" className="more" onClick={() => setKept(false)}>Change it</button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
