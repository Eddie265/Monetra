"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";

type Phase = "open" | "closing" | "closed" | "opening";
const Ctx = createContext<(href: string) => void>(() => {});
const IN = 760;

/** Page changes: a doorway grows until you are through it, then the new room is lit from above. */
export function Passage({ children }: { children: ReactNode }) {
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
      }, IN);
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
    const a = setTimeout(() => setPhase("opening"), 120);
    const b = setTimeout(() => {
      setPhase("open");
      busy.current = false;
    }, 1100);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [path]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <div className="passage" data-phase={phase} aria-hidden="true">
        <i />
      </div>
    </Ctx.Provider>
  );
}

/** A link that goes through the doorway. Same-page anchors, new tabs and reduced motion behave as plain links. */
export function Go({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const go = useContext(Ctx);
  const path = usePathname();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const to = href.split(/[?#]/)[0] || "/";
        if (to === path) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        go(href);
      }}
      {...rest}
    />
  );
}
