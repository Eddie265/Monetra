"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { fmt, MONTH, OPENING, sum, type Entry } from "@/lib/money";
import { Equals, Icon, M_PATH, Wordmark, type IconName } from "./marks";
import { Roll } from "./Roll";
import "./demo.css";

type Screen = "lock" | "home" | "who" | "pay" | "done" | "history" | "months" | "split";
type Person = { who: string; what: string; amount: number };
type Draft = Person & { ask: boolean };

const PEOPLE: Person[] = [
  { who: "Theo", what: "Bike repair", amount: 3600 },
  { who: "Sample Bakery", what: "2 coffees, 1 loaf", amount: 1140 },
  { who: "Sam", what: "What you owe Sam", amount: 2000 },
  { who: "Noor", what: "Cinema ticket", amount: 1250 },
];
const TABS: [Screen, IconName, string][] = [["home", "home", "Home"], ["who", "pay", "Pay"], ["history", "list", "History"], ["months", "chart", "Months"]];

export function AppDemo() {
  const [screen, setScreen] = useState<Screen>("lock");
  const [book, setBook] = useState<Entry[]>(MONTH);
  const [draft, setDraft] = useState<Draft>({ ...PEOPLE[0], ask: false });
  const [typed, setTyped] = useState("3600");
  const [closed, setClosed] = useState(false);
  const busy = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(busy.current), []);

  const balance = OPENING + sum(book);
  const cents = Number(typed || 0);
  const short = !draft.ask && cents > balance;
  const go = (s: Screen) => setScreen(s);
  const start = (p: Person, ask = false) => {
    setDraft({ ...p, ask });
    setTyped(String(p.amount));
    go("pay");
  };
  const key = (k: string) => setTyped((t) => (k === "←" ? t.slice(0, -1) : (t + k).replace(/^0+/, "").slice(0, 6)));
  const settle = () => {
    if (!cents || short) return;
    const e: Entry = { id: `n${book.length}`, who: draft.who, what: draft.what, amount: draft.ask ? cents : -cents, day: "Today", icon: draft.ask ? "in" : draft.who === "Sample Bakery" ? "shop" : "person" };
    setBook((b) => [e, ...b]);
    go("done");
  };

  const made = book.slice(0, book.length - MONTH.length);
  const pairs = (made.length ? made : MONTH.slice(0, 1)).slice(0, 4);
  const cameIn = sum(book.filter((e) => e.amount > 0));
  const wentOut = -sum(book.filter((e) => e.amount < 0));
  const cats = ([
    ["Home", "Rent, electricity", ["home", "bolt"]],
    ["Dinner", "222.00 came back", ["split"]],
    ["Shopping", "Stool, bread and so on", ["shop"]],
    ["People", "Friends you paid", ["person"]],
  ] as [string, string, string[]][])
    .map(([n, d, ic]) => [n, d, -sum(book.filter((e) => e.amount < 0 && ic.includes(e.icon)))] as const)
    .filter((c) => c[2] > 0);

  const todo: [string, () => void, boolean][] = [
    ["Pay Theo for the bike", () => start(PEOPLE[0]), screen === "pay" && draft.who === "Theo"],
    ["Buy bread and coffee", () => start(PEOPLE[1]), screen === "pay" && draft.who === "Sample Bakery"],
    ["Ask Noor for the cinema", () => start(PEOPLE[3], true), screen === "pay" && draft.ask],
    ["See who owes for dinner", () => go("split"), screen === "split"],
    ["Check the month adds up", () => go("months"), screen === "months"],
  ];

  return (
    <div className="demo">
      <div className="demo-do">
        <ul>
          {todo.map(([t, run, on]) => (
            <li key={t}>
              <button type="button" className="do m" data-on={on} onClick={run}>
                <span>{t}</span>
                <Icon name="send" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="phone" role="group" aria-label="Monetra app, working demo">
        <div className="phone-glass" data-screen={screen}>
          {screen === "lock" && (
            <button type="button" className="s-lock" onClick={() => go("home")}>
              <Wordmark />
              <span className="t">
                Good morning, Ada.
                <br />
                Tap to open.
              </span>
              <svg viewBox="0 0 100 170" aria-hidden="true">
                <path d={M_PATH.replaceAll("100L", "230L").replaceAll("100Z", "230Z")} />
              </svg>
            </button>
          )}

          {screen === "home" && (
            <div className="s s-home">
              <div className="s-top cob">
                <Wordmark />
                <p className="u">Balance, USD</p>
                <p className="s-sum">
                  <Roll value={fmt(balance)} live />
                </p>
                <div className="s-pair">
                  <button type="button" className="m mint" onClick={() => go("who")}>
                    <Icon name="send" /> Pay
                  </button>
                  <button type="button" className="m white" onClick={() => start(PEOPLE[3], true)}>
                    <Icon name="request" /> Request
                  </button>
                </div>
              </div>
              <div className="s-list">
                <h3 className="m">Latest</h3>
                {book.slice(0, 5).map((e) => (
                  <Row key={e.id} e={e} a={e.what} b={e.day} />
                ))}
              </div>
            </div>
          )}

          {screen === "who" && (
            <div className="s s-plain">
              <h3 className="h">Pay</h3>
              <p className="u dim">Who gets it?</p>
              {PEOPLE.map((p) => (
                <button type="button" key={p.who} className="who" onClick={() => start(p)}>
                  <span className="chip">
                    <Icon name={p.who === "Sample Bakery" ? "shop" : "person"} />
                  </span>
                  <span>
                    <b className="m">{p.who}</b>
                    <i className="u">{p.what}</i>
                  </span>
                  <span className="n">{fmt(p.amount)}</span>
                </button>
              ))}
              <p className="u dim who-note">You can change the amount next.</p>
            </div>
          )}

          {screen === "pay" && (
            <div className="s s-pay">
              <div className="p-half cob">
                <button type="button" className="back m" onClick={() => go("home")}>
                  <Icon name="request" /> {draft.ask ? `Ask ${draft.who}` : `Pay ${draft.who}`}
                </button>
                <p className="m">{draft.ask ? `${draft.who} sends` : "You send"}</p>
                <p className="s-sum">
                  <Roll value={fmt(cents)} live />
                </p>
                <p className="u">{draft.ask ? "From their account" : short ? "That is more than you have" : `From your balance, ${fmt(balance)}`}</p>
              </div>
              <div className="p-half mint">
                <p className="m">{draft.ask ? "You receive" : `${draft.who} receives`}</p>
                <p className="s-sum">
                  <Roll value={fmt(cents)} />
                </p>
                <p className="u">{draft.what}</p>
                <Equals />
              </div>
              <div className="pad">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "←"].map((k) => (
                  <button type="button" key={k} className="n" onClick={() => key(k)} aria-label={k === "←" ? "Delete last digit" : k}>
                    {k}
                  </button>
                ))}
                <button type="button" className="m pad-send" disabled={!cents || short} onClick={settle}>
                  {draft.ask ? `Ask for ${fmt(cents)}` : `Send ${fmt(cents)}`}
                </button>
              </div>
            </div>
          )}

          {screen === "done" && (
            <div className="s s-done">
              <p className="h">Even.</p>
              <p className="t">You and {draft.who} are settled.</p>
              <Receipt side="cob" a={draft.ask ? `Left ${draft.who}` : "Left you"} v={cents} />
              <Receipt side="mint" a={draft.ask ? "Reached you" : `Reached ${draft.who}`} v={cents} />
              <dl className="u">
                <div><dt>For</dt><dd>{draft.what}</dd></div>
                <div><dt>New balance</dt><dd>{fmt(balance)}</dd></div>
                <div><dt>Reference</dt><dd>SAMPLE-{String(cents).padStart(4, "0").slice(0, 4)}</dd></div>
              </dl>
              <button type="button" className="m" onClick={() => go("home")}>
                Done
              </button>
            </div>
          )}

          {screen === "history" && (
            <div className="s s-plain">
              <h3 className="h">History</h3>
              <p className="u dim two">
                <span>Who and when</span>
                <span>Amount, then balance</span>
              </p>
              <div className="s-scroll" tabIndex={0} role="region" aria-label="All payments">
                {book.map((e, i) => (
                  <Row key={e.id} e={e} a={e.day} b={fmt(OPENING + sum(book.slice(i)))} />
                ))}
              </div>
            </div>
          )}

          {screen === "months" && (
            <div className="s s-plain s-months">
              <h3 className="h">December</h3>
              <p className="u dim">1 to 9 December</p>
              <p className="mbar mint">
                <span className="m">Came in</span>
                <span className="n">{fmt(cameIn)}</span>
              </p>
              <div className="mrow">
                <p className="mbar cob" style={{ width: `${Math.max(34, Math.min(100, (wentOut / cameIn) * 100))}%` }}>
                  <span className="m">Went out</span>
                  <span className="n">{fmt(wentOut)}</span>
                </p>
                <p>
                  <span className="u dim">You kept</span>
                  <span className="n">{fmt(cameIn - wentOut)}</span>
                </p>
              </div>
              <h4 className="m">Where it went</h4>
              {cats.map(([n, d, v]) => (
                <div key={n} className="cat">
                  <p><b className="m">{n}</b><span className="n">{fmt(v)}</span></p>
                  <p className="u dim">{d}</p>
                  <i style={{ width: `${(v / cats[0][2]) * 100}%` }} />
                </div>
              ))}
            </div>
          )}

          {screen === "split" && (
            <div className="s s-split">
              <div className="s-top night">
                <button type="button" className="back m" onClick={() => go("home")}>
                  <Icon name="request" /> Split dinner
                </button>
                <p className="u">Saturday, table for four</p>
                <p className="s-sum n">296.00</p>
              </div>
              {["You", ...["Noor", "Leo", "Mina"]].map((n, i) => (
                <p key={n} className={`sbar ${i ? "mint" : "cob"}`}>
                  <span>
                    <b className="m">{n}</b>
                    <i className="u">{i ? "Paid you back" : "Paid the bill"}</i>
                  </span>
                  <span className="n">74.00</span>
                </p>
              ))}
              <p className="m s-equal">
                <Equals /> Four equal shares. You are even.
              </p>
              <button type="button" className="m s-close" onClick={() => { setClosed(true); go("home"); }}>
                {closed ? "Closed. Go home" : "Close this bill"}
              </button>
            </div>
          )}

          {["home", "who", "history", "months"].includes(screen) && (
            <div className="tabs">
              {TABS.map(([s, ic, t]) => (
                <button type="button" key={s} aria-current={screen === s ? "page" : undefined} onClick={() => go(s)}>
                  <Icon name={ic} />
                  <span className="u">{t}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="demo-book">
        <div className="book-head m">
          <span>What left</span>
          <span>What arrived</span>
        </div>
        <ul>
          {pairs.map((e) => (
            <li key={e.id}>
              <BookCell side="cob" who={e.amount < 0 ? "Ada" : e.who} v={Math.abs(e.amount)} />
              <BookCell side="mint" who={e.amount < 0 ? (e.who === "Bread" ? "Sample Bakery" : e.who) : "Ada"} v={Math.abs(e.amount)} />
            </li>
          ))}
        </ul>
        <p className="book-foot">
          <span className="m">Difference</span>
          <span className="n">0.00</span>
        </p>
      </div>
    </div>
  );
}

const Row = ({ e, a, b }: { e: Entry; a: string; b: string }) => (
  <div className="row">
    <span className={`chip ${e.amount > 0 ? "mint" : ""}`}>
      <Icon name={e.icon} />
    </span>
    <span>
      <b className="m">{e.who}</b>
      <i className="u">{a}</i>
    </span>
    <span>
      <b className="n">{fmt(e.amount, true)}</b>
      <i className="u">{b}</i>
    </span>
  </div>
);
const Receipt = ({ side, a, v }: { side: string; a: ReactNode; v: number }) => (
  <p className={`entry ${side}`}>
    <span className="m">{a}</span>
    <span className="u">Today, 9:41</span>
    <span className="n">{fmt(v)}</span>
  </p>
);
const BookCell = ({ side, who, v }: { side: string; who: string; v: number }) => (
  <span className={`cell ${side}`}>
    <span className="u">{who}</span>
    <span className="n">{fmt(v)}</span>
  </span>
);
