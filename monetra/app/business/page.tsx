import "./business.css";
import type { Metadata } from "next";
import Image from "next/image";
import { Fees } from "@/components/Fees";
import { Icon, Wordmark, type IconName } from "@/components/marks";
import { Lines, Rise } from "@/components/Rise";
import { Terminal } from "@/components/Terminal";

export const metadata: Metadata = {
  title: "Business",
  description: "Take payments on a terminal or a phone, send invoices that show both sides, and pay one fee a day, shown in full.",
};
const OPEN: [string, string, IconName, string][] = [
  ["Tell us about your shop", "Name, address and what you sell. It takes about as long as a coffee.", "shop", "cob"],
  ["Take a test payment", "Pay yourself 1.00 and watch it arrive. That is the whole training.", "tap", "mint"],
  ["Open the door", "Your first payout reaches you the next day.", "home", "night"],
];

export default function Business() {
  return (
    <>
      <section className="work">
        <div className="work-a night">
          <Lines as="h1" className="h" lines={["You did", "the work"]} />
        </div>
        <div className="invoice">
          <Wordmark />
          <p className="m invoice-what">Website design</p>
          <p className="cob">
            <span className="m">They pay</span>
            <span className="n">1,200.00</span>
          </p>
          <p className="mint">
            <span className="m">You receive</span>
            <span className="n">1,200.00</span>
          </p>
          <p className="u dim">Sample invoice, before the daily fee</p>
        </div>
        <div className="work-b mint">
          <Lines as="p" className="h" lines={["Now get", "even"]} />
          <p className="m work-note">
            Send an invoice that shows both sides:
            <br />
            what they pay and what you receive.
          </p>
        </div>
      </section>

      <section className="counter">
        <div className="wrap">
          <Lines className="h big" lines={["Three steps,", "one counter"]} />
          <Terminal />
        </div>
      </section>

      <section className="fees" id="fees">
        <div className="wrap">
          <div className="fees-head">
            <Lines className="h big" lines={["One fee a day,", "shown in full"]} />
            <Rise>
              <p className="t">1% of the day’s takings, taken once and never from a single sale. Between people there is no fee at all.</p>
            </Rise>
          </div>
          <Fees />
        </div>
      </section>

      <section className="dash">
        <Image src="/img/dash.webp" alt="The Monetra dashboard on a laptop: customers paid 2,858.70, the shop receives 2,817.51, with takings by hour and a list of payments" width={2000} height={1500} quality={82} sizes="(max-width: 760px) 100vw, 76vw" />
        <div className="dash-in">
          <Lines className="h mid" lines={["A shop’s day,", "balanced by", "tonight"]} />
          <Rise>
            <p className="t">The two bars sit at the top, because that is the first thing an owner asks. The rest of the page explains the gap between them.</p>
          </Rise>
        </div>
      </section>

      <section className="lunch">
        <div className="wrap">
          <Lines className="h big" lines={["Open by lunch"]} />
          <ol>
            {OPEN.map(([t, d, ic, c], i) => (
              <li key={t} className={c}>
                <span className="n">{i + 1}</span>
                <h3 className="m">{t}</h3>
                <p className="t">{d}</p>
                <Icon name={ic} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
