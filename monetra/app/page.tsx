import "./home.css";
import { AppDemo } from "@/components/AppDemo";
import { Go } from "@/components/Doors";
import { Faq } from "@/components/Faq";
import { Layers } from "@/components/Layers";
import { Objects } from "@/components/Objects";
import { Opening } from "@/components/Opening";
import { Bars, Lines, Rise } from "@/components/Rise";
import { Split } from "@/components/Split";
import { Street } from "@/components/Street";
import { Tap } from "@/components/Tap";
import { DAY, fmt, PAYOUT } from "@/lib/money";

export default function Home() {
  return (
    <>
      <Opening />
      <Objects />

      <section className="app" id="app">
        <div className="wrap app-head">
          <Lines className="h big" lines={["Go on,", "spend some"]} />
          <Rise>
            <p className="m">This is the app, working. The balance is 3,349.00 and none of it exists, so be generous.</p>
          </Rise>
        </div>
        <div className="wrap">
          <AppDemo />
        </div>
      </section>

      <Split />

      <Tap>
        <Lines className="h big" lines={["They tap.", "You’re paid."]} />
      </Tap>
      <section className="day">
        <div className="wrap day-in">
          <div>
            <Lines className="h mid" lines={["One fee a day,", "shown in full"]} />
            <Rise>
              <p className="t">
                What customers paid, less one fee and one refund, is what the shop receives. The two figures differ, so the two bars differ. That is
                the only time they are allowed to.
              </p>
              <Go href="/business" className="btn btn-cob">
                <span>Monetra for business</span>
              </Go>
            </Rise>
          </div>
          <Bars>
            <p className="bar cob">
              <span className="m">Customers paid</span>
              <span className="n">{fmt(DAY)}</span>
            </p>
            <p className="bar mint" style={{ width: `${(PAYOUT / DAY) * 100}%` }}>
              <span className="m">You receive</span>
              <span className="n">{fmt(PAYOUT)}</span>
            </p>
          </Bars>
        </div>
      </section>

      <Layers />

      <section className="wild">
        <div className="wrap wild-head">
          <Lines className="h big" lines={["Get even", "with everyone"]} />
          <Rise>
            <p className="t">Usually a threat. Here it is a promise, and a joke about the friend who still owes you for dinner.</p>
            <Go href="/brand" className="btn btn-line">
              <span>See the whole brand</span>
            </Go>
          </Rise>
        </div>
        <Street />
      </section>

      <section className="ask">
        <div className="wrap ask-in">
          <Lines className="h mid" lines={["Fair", "questions"]} />
          <div>
            <Faq
              items={[
                ["What does it cost to pay a friend?", "Nothing. There is no fee between people, so what you send is what they get."],
                ["What if the two amounts do not match?", "Then it is not done. Both entries must match before either side is told the payment went through."],
                ["How does a shop get paid?", "The day’s payments arrive together the next day, less one fee of 1%, with every figure on screen."],
                ["Is Monetra real?", "No. It is a concept brand. Nobody can hold your money here, which is also the safest feature on the page."],
              ]}
            />
            <Go href="/help" className="more m">
              More answers
            </Go>
          </div>
        </div>
      </section>
    </>
  );
}
