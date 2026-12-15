import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Passage } from "@/components/Passage";
import "./globals.css";

const fraunces = localFont({ src: "./fonts/Fraunces.woff2", weight: "100 900", variable: "--fraunces", display: "swap" });
const instrument = localFont({ src: "./fonts/InstrumentSans.woff2", weight: "400 700", variable: "--instrument", display: "swap" });

const about = "Twenty-four houses above the water at Ilvaro, each one turned to face the evening. A concept brand by eddie.codes.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Aurel Estates: gold is a time of day", template: "%s | Aurel Estates" },
  description: about,
  openGraph: { type: "website", siteName: "Aurel Estates", title: "Aurel Estates: gold is a time of day", description: about },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#F2EEE6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Passage>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </Passage>
      </body>
    </html>
  );
}
