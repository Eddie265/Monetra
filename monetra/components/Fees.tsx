"use client";
import { useState } from "react";
import { DAY, FEE_RATE, fmt } from "@/lib/money";
import { Bars } from "./Rise";
import { Roll } from "./Roll";

export function Fees() {
  const [day, setDay] = useState(Math.round(DAY / 1000) * 10);
  const took = day * 100;
  const fee = Math.round(took * FEE_RATE);
  return (
    <div>
      <Bars>
        <p className="bar cob">
          <span className="m">Customers paid</span>
          <Roll value={fmt(took)} />
        </p>
        <p className="bar mint" style={{ width: `${(1 - FEE_RATE) * 100}%` }}>
          <span className="m">You receive</span>
          <Roll value={fmt(took - fee)} live />
        </p>
      </Bars>
      <div className="fees-row">
        <label className="m" htmlFor="takings">
          A day’s takings
        </label>
        <input id="takings" type="range" min={100} max={10000} step={10} value={day} onChange={(e) => setDay(Number(e.target.value))} aria-valuetext={fmt(took)} style={{ ["--p" as string]: (day - 100) / 9900 }} />
        <p className="m">
          Fee, 1% <Roll value={fmt(fee)} />
        </p>
      </div>
    </div>
  );
}
