import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Doors } from "@/components/Doors";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import "./globals.css";

const host = localFont({ src: "./fonts/HostGrotesk.woff2", weight: "300 800", variable: "--host", display: "swap" });
const instrument = localFont({ src: "./fonts/InstrumentSans.woff2", weight: "400 700", variable: "--instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Monetra: get even", template: "%s | Monetra" },
  description: "A payments concept where both sides see the same amount. Pay a friend, split a dinner or run a shop, and watch both entries match.",
  openGraph: { type: "website", siteName: "Monetra", title: "Monetra: get even", description: "You pay. They get paid. Both of you see the same amount. A concept brand by eddie.codes." },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#1F35E0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${host.variable} ${instrument.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Doors>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </Doors>
      </body>
    </html>
  );
}
