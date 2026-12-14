import "./help.css";
import type { Metadata } from "next";
import { Go } from "@/components/Doors";
import { Faq } from "@/components/Faq";
import { Lines } from "@/components/Rise";

export const metadata: Metadata = { title: "Help", description: "Short answers about paying people, splitting bills, running a shop on Monetra, and what is real here." };

const GROUPS = [
  ["Paying people", [
    ["What does it cost to pay a friend?", "Nothing. There is no fee between people, so what you send is what they get."],
    ["How do I know they got it?", "You see the same receipt they do: what left you, what reached them, and the time. If both amounts are there, it is done."],
    ["What if the two amounts do not match?", "Then the payment stops. Both entries must match before we say it is done, on either side."],
    ["Can I ask for money instead?", "Yes. Choose Request and type the sum. The screen shows what they will send and what you will receive."],
  ]],
  ["Splitting a bill", [
    ["What if it does not divide evenly?", "Someone pays a cent more, and the app says so. The shares always add up to the bill."],
    ["How do I see who still owes me?", "Each name stays open on the bill until that person has paid you back."],
  ]],
  ["Running a shop", [
    ["What is the fee?", <>1% of the day’s takings, taken once a day and shown in full. It never comes out of a single sale. <Go href="/business#fees">Try it with your own figures.</Go></>],
    ["When do I get paid?", "The next day, in one payment, with the fee and any refunds listed beside it."],
    ["Do I need a terminal?", "No. You can take payments on a terminal or on your own phone."],
    ["What happens with a refund?", "It comes off that day’s payout and is listed on its own line, so you can always see why the two bars differ."],
  ]],
  ["This website", [
    ["Is Monetra real?", "No. It is a fictional brand and a self-initiated concept. It is not a bank or a licensed payment provider, and you cannot open an account."],
    ["Does the app on the home page do anything?", <>Everything except move money. <Go href="/#app">Try it.</Go> Reload the page and the balance comes back, which we admit is unusual.</>],
    ["Do you store what I type?", "No. The demos run in your browser and forget everything when you leave."],
  ]],
] as const;

export default function Help() {
  return (
    <div className="help wrap">
      <Lines as="h1" className="h big" lines={["Straight", "answers"]} />
      {GROUPS.map(([g, items]) => (
        <section key={g}>
          <h2 className="m">{g}</h2>
          <Faq items={items} />
        </section>
      ))}
    </div>
  );
}
