import "./brand.css";
import type { Metadata } from "next";
import Image from "next/image";
import { Icon, ICONS, Wordmark } from "@/components/marks";
import { Palette } from "@/components/Palette";
import { Lines, Rise } from "@/components/Rise";
import { Street } from "@/components/Street";
import { Turn } from "@/components/Turn";

export const metadata: Metadata = { title: "Brand", description: "How one letter became a payments brand: an E with an equals sign in it, two colours with jobs, and a rule that both halves match." };

const ILLOS = [
  ["doors", "The same sum leaves one door and enters the other"],
  ["balance", "A level beam with two equal loads"],
  ["split", "One plate in four equal parts"],
  ["shop", "An awning over two equal windows"],
  ["vault", "A padlock whose body is an equals sign"],
  ["months", "Money in and money out, level at the end"],
] as const;

export default function Brand() {
  return (
    <>
      <section className="mid-e cob">
        <h1 className="sr">The Monetra brand</h1>
        <div>
          <Wordmark equals="var(--mint)" className="mid-mark" />
          <div className="mid-row m" aria-hidden="true">
            <span>three letters</span>
            <span>an equals sign</span>
            <span>three letters</span>
          </div>
        </div>
        <div className="mid-say">
          <Lines className="h mid" lines={["Seven letters.", "The E is the middle."]} />
          <Rise>
            <p className="t">Its two gaps are the same size. Fill them in and they are an equals sign, with MON on one side and TRA on the other.</p>
          </Rise>
        </div>
      </section>

      <Turn />

      <section className="hues">
        <div className="wrap hues-head">
          <Lines className="h big" lines={["Cobalt sends,", "mint receives"]} />
          <Rise>
            <p className="t">The two lead colours always have a job. Widths show rough proportions. Click one to copy it.</p>
          </Rise>
        </div>
        <Palette />
      </section>

      <section className="type">
        <div className="wrap type-in">
          <div>
            <p className="h type-a">Even</p>
            <p className="m">Host Grotesk</p>
            <p className="t">Headlines, tight and in sentence case. The same family sets the reading text, at a lighter weight.</p>
          </div>
          <div>
            <p className="n type-b">1,250.00</p>
            <p className="m">Instrument Sans</p>
            <p className="t">Every amount. All figures are the same width, so sums line up in a column.</p>
          </div>
        </div>
      </section>

      <section className="set cob">
        <div className="wrap">
          <Lines className="h big" lines={["24 icons,", "one line weight"]} />
          <ul>
            {ICONS.map((n) => (
              <li key={n} data-pair={["even", "split", "in", "pay"].includes(n)}>
                <Icon name={n} />
                <span className="u">{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="illos" aria-label="Illustrations">
        {ILLOS.map(([n, alt]) => (
          <Image key={n} src={`/svg/illo-${n}.svg`} alt={alt} width={1600} height={1200} unoptimized />
        ))}
      </section>

      <section className="made">
        <div className="wrap hues-head">
          <Lines className="h big" lines={["Both halves,", "everywhere"]} />
          <Rise>
            <p className="t">Split the page in two, then decide what is equal. The rule holds for a business card, a poster and a reception desk.</p>
          </Rise>
        </div>
        <Street
          rows={[
            [["reception", "Reception with a desk shaped like an equals sign", 22 / 15], ["cards", "Business cards on cobalt", 4 / 3], ["worn-staff", "A mannequin in the cobalt staff T-shirt with a mint M", 3 / 2], ["poster-main", "Campaign poster reading Get even", 2480 / 3508], ["folder", "Folder, company profile and notebook", 22 / 15]],
            [["stationery", "Letterhead, envelopes and a thank-you card", 22 / 15], ["poster-security", "Poster: Leaves here, Lands here", 2337 / 3306], ["docs", "Report, statement and invoice", 22 / 15], ["poster-launch", "Poster: Every payment has two sides", 2480 / 3508], ["icon", "The app icon as a solid object", 1]],
          ]}
        />
      </section>

      <section className="rules night">
        <div className="wrap rules-in">
          <Lines className="h big" lines={["Never fill", "only one bar"]} />
          <div>
            <p className="m">One side is never enough. Both amounts show whenever money moves, halves stay equal unless the sums really differ, and fees sit in the open, next to the total.</p>
            <p className="t">
              Concept Project | Independent Creative Direction & Design
              <br />
              eddie.codes
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
