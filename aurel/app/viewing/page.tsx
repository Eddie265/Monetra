import type { Metadata } from "next";
import { Suspense } from "react";
import { Booking } from "@/components/Booking";
import { Lines } from "@/components/Reveal";
import "./viewing.css";

export const metadata: Metadata = { title: "Arrange a viewing", description: "Viewings at Ilvaro are held in the last two hours of sun." };

export default function Viewing() {
  return (
    <div className="night view">
      <div className="wrap">
        <header>
          <Lines as="h1" lines={["The sun decides", "when we open."]} className="d xl" />
          <p className="e">Viewings are held in the last two hours of sun, so the times below move with the season.</p>
        </header>
        <Suspense fallback={<div style={{ minHeight: 700 }} />}><Booking /></Suspense>
      </div>
    </div>
  );
}
