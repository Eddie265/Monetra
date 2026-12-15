"use client";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { useSeen } from "@/lib/motion";
import SIZES from "@/lib/sizes.json";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

export function Lines({ as: T = "h2", lines, className = "d lg" }: { as?: "h1" | "h2" | "h3" | "p"; lines: ReactNode[]; className?: string }) {
  const [ref, seen] = useSeen<HTMLHeadingElement>("0px 0px -8% 0px");
  return (
    <T ref={ref} className={`lines ${className}`} data-seen={seen}>
      {lines.map((l, i) => (
        <span className="line" key={i} style={at(i)}>
          <span>{l} </span>
        </span>
      ))}
    </T>
  );
}

export function Rise({ children, className = "", i = 0 }: { children: ReactNode; className?: string; i?: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>("0px 0px -8% 0px");
  return (
    <div ref={ref} className={`rise ${className}`} data-seen={seen} style={at(i)}>
      {children}
    </div>
  );
}

/** A picture that is lit as it comes into view. Keeps its own proportion unless given a ratio. */
export function Lit({ name, alt, ratio, sizes = "100vw", focus, className = "", caption, first }: { name: keyof typeof SIZES | string; alt: string; ratio?: number | string; sizes?: string; focus?: string; className?: string; caption?: ReactNode; first?: boolean }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [w, h] = SIZES[name as keyof typeof SIZES];
  return (
    <figure className={className}>
      <div ref={ref} className="lit" data-seen={seen} style={{ aspectRatio: ratio ?? `${w} / ${h}` }}>
        <Image src={`/img/${name}.webp`} alt={alt} width={w} height={h} sizes={sizes} quality={82} preload={first} style={{ objectPosition: focus }} />
      </div>
      {caption && <figcaption className="cap dim">{caption}</figcaption>}
    </figure>
  );
}
