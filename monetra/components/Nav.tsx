"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Go } from "./Doors";
import { Equals, Wordmark } from "./marks";

const LINKS = [
  ["/business", "Business"],
  ["/business#fees", "Fees"],
  ["/brand", "Brand"],
  ["/help", "Help"],
] as const;
/** Pages whose first screen is dark under the menu. */
const DARK = ["/", "/business", "/brand"];

export function Nav() {
  const path = usePathname();
  const [bar, setBar] = useState<"top" | "up" | "down">("top");
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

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

  return (
    <header className="nav" data-bar={bar} data-ink={bar === "top" && DARK.includes(path) ? "light" : "dark"}>
      <Go href="/" className="nav-logo" aria-label="Monetra, home">
        <Wordmark />
      </Go>
      <nav aria-label="Main">
        {LINKS.map(([h, t]) => (
          <Go key={h} href={h} aria-current={path === h ? "page" : undefined}>
            {t}
          </Go>
        ))}
      </nav>
      <Go href="/#app" className="btn btn-nav">
        <span>Try the app</span>
      </Go>
      <button type="button" className="burger" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} aria-label="Open menu">
        <Equals />
      </button>
      <dialog ref={menu} className="menu" onClose={() => setOpen(false)} aria-label="Menu">
        <div className="menu-a">
          <Wordmark className="menu-logo" />
          <button type="button" className="menu-x" onClick={() => setOpen(false)}>
            Close
          </button>
          <Go href="/" onClick={() => setOpen(false)}>Home</Go>
          <Go href="/business" onClick={() => setOpen(false)}>Business</Go>
          <Go href="/business#fees" onClick={() => setOpen(false)}>Fees</Go>
        </div>
        <div className="menu-b">
          <Go href="/#app" onClick={() => setOpen(false)}>Try the app</Go>
          <Go href="/brand" onClick={() => setOpen(false)}>Brand</Go>
          <Go href="/help" onClick={() => setOpen(false)}>Help</Go>
        </div>
      </dialog>
    </header>
  );
}
