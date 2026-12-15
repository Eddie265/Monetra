"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { clock, sunset } from "@/lib/sun";
import { Logo, Sun } from "./marks";
import { Go } from "./Passage";

const LINKS = [
  ["/houses", "Houses"],
  ["/#hillside", "The hillside"],
  ["/brand", "Brand"],
] as const;
const DARK = ["/viewing"];
const never = () => () => {};

export function Nav() {
  const path = usePathname();
  const [bar, setBar] = useState<"top" | "up" | "down">("top");
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const set = useSyncExternalStore(never, () => clock(sunset(new Date())), () => "");

  useEffect(() => {
    let y = window.scrollY;
    const on = () => {
      const n = window.scrollY;
      if (n < 24) setBar("top");
      else if (Math.abs(n - y) > 6) setBar(n > y ? "down" : "up");
      y = n;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const d = menu.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const shut = () => setOpen(false);

  return (
    <header className="nav" data-bar={bar} data-ink={bar === "top" && DARK.includes(path) ? "light" : "dark"}>
      <Go href="/" className="nav-logo" aria-label="Aurel Estates, home">
        <Logo kind="monogram-small-use" className="mono" />
        <Logo className="word" />
      </Go>
      <nav aria-label="Main">
        {LINKS.map(([h, t]) => (
          <Go key={h} href={h} aria-current={path === h || (h === "/houses" && path.startsWith("/houses/")) ? "page" : undefined}>
            {t}
          </Go>
        ))}
      </nav>
      <div className="nav-end">
        {set && (
          <span className="clock cap">
            <Sun />
            Sunset today, {set}
          </span>
        )}
        <Go href="/viewing" className="btn">
          Arrange a viewing
        </Go>
      </div>
      <button type="button" className="burger" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} aria-label="Open menu">
        <span />
      </button>
      <dialog ref={menu} className="menu" onClose={shut} aria-label="Menu">
        <div className="menu-top">
          <Logo className="word" />
          <button type="button" className="fm" onClick={shut}>
            Close
          </button>
        </div>
        <nav aria-label="Menu">
          <Go href="/" onClick={shut}>Home</Go>
          {LINKS.map(([h, t]) => (
            <Go key={h} href={h} onClick={shut}>
              {t}
            </Go>
          ))}
          <Go href="/viewing" onClick={shut}>Arrange a viewing</Go>
        </nav>
        {set && <p className="cap">Sunset at Ilvaro today, {set}</p>}
      </dialog>
    </header>
  );
}
