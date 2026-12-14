"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";

type Phase = "open" | "closing" | "closed" | "opening";
const Ctx = createContext<(href: string) => void>(() => {});
const BEAT = 520;

/** Page changes: cobalt comes down, mint comes up, they meet in the middle and part again on the new page. */
export function Doors({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("open");
  const path = usePathname();
  const router = useRouter();
  const from = useRef(path);
  const busy = useRef(false);
  const rescue = useRef<ReturnType<typeof setTimeout>>(undefined);

  const go = useCallback(
    (href: string) => {
      if (busy.current) return;
      busy.current = true;
      setPhase("closing");
      setTimeout(() => {
        setPhase("closed");
        router.push(href);
      }, BEAT);
      // never leave the doors shut if a page fails to arrive
      clearTimeout(rescue.current);
      rescue.current = setTimeout(() => {
        busy.current = false;
        setPhase((p) => (p === "closed" ? "open" : p));
      }, 6000);
    },
    [router],
  );

  useEffect(() => {
    if (from.current === path) return;
    from.current = path;
    if (!busy.current) return;
    const a = setTimeout(() => setPhase("opening"), 80);
    const b = setTimeout(() => {
      setPhase("open");
      busy.current = false;
    }, 80 + BEAT + 60);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [path]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <div className="doors" data-phase={phase} aria-hidden="true">
        <i />
        <i />
      </div>
    </Ctx.Provider>
  );
}

/** Link that goes through the doors. Same-page anchors, new tabs and reduced motion behave as normal links. */
export function Go({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const go = useContext(Ctx);
  const path = usePathname();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (href.split("#")[0] === path || (href.startsWith("/#") && path === "/")) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        go(href);
      }}
      {...rest}
    />
  );
}
