import { Go } from "./Doors";
import { Lines } from "./Rise";
import { Wordmark } from "./marks";

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-a">
        <Lines as="p" className="h foot-big" lines={["We’re"]} />
        <p className="m foot-note">
          Try a payment. Nobody gets charged,
          <br />
          and everybody gets a receipt.
        </p>
      </div>
      <div className="foot-b">
        <Lines as="p" className="h foot-big" lines={["even."]} />
        <Go href="/#app" className="btn btn-night">
          <span>Try the app</span>
        </Go>
      </div>
      <div className="foot-c">
        <Wordmark equals="var(--mint)" className="foot-mark" />
        <div className="foot-cols">
          <p className="t">
            Monetra is a self-initiated concept and a fictional brand. It is not a bank or a licensed payment provider, and no such service
            exists. All names, sums and references are samples.
          </p>
          <nav aria-label="Footer">
            <Go href="/">Home</Go>
            <Go href="/business">Business</Go>
            <Go href="/business#fees">Fees</Go>
            <Go href="/brand">Brand</Go>
            <Go href="/help">Help</Go>
          </nav>
          <p className="m">
            Design and build
            <br />
            eddie.codes
          </p>
        </div>
      </div>
    </footer>
  );
}
