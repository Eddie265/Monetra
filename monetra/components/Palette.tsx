"use client";
import { useState } from "react";

const COLOURS = [
  ["Cobalt", "#1F35E0", "Sends. Money out.", 640, "#fff"],
  ["Mint", "#A6F3D0", "Receives. Money in.", 460, "#0B1033"],
  ["Midnight", "#0B1033", "Text", 300, "#fff"],
  ["White", "#FFFFFF", "Surfaces", 220, "#0B1033"],
  ["Sky", "#C5CFFF", "Quiet", 170, "#0B1033"],
  ["Mist", "#E9EDF7", "Behind", 170, "#0B1033"],
] as const;

export function Palette() {
  const [copied, setCopied] = useState("");
  const copy = async (name: string, hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(name);
      setTimeout(() => setCopied(""), 1400);
    } catch {
      // clipboard blocked: the value is still on screen
    }
  };
  return (
    <div className="palette">
      {COLOURS.map(([n, hex, job, w, fg]) => (
        <button key={n} type="button" style={{ background: hex, color: fg, ["--g" as string]: w }} onClick={() => copy(n, hex)}>
          <span className="m">{n}</span>
          <span className="u" aria-live="polite">{copied === n ? "Copied" : hex}</span>
          <span className="u">{job}</span>
        </button>
      ))}
    </div>
  );
}
