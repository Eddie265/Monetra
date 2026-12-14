import { Go } from "@/components/Doors";
import "./not-found.css";

export default function NotFound() {
  return (
    <div className="lost">
      <div className="cob">
        <p className="m">You asked for</p>
        <p className="n">404</p>
      </div>
      <div className="mint">
        <p className="m">We found</p>
        <p className="n">0.00</p>
        <h1 className="m">This page does not add up.</h1>
        <Go href="/" className="btn btn-night">
          <span>Back to the start</span>
        </Go>
      </div>
    </div>
  );
}
