/** Sums are kept in cents so both sides of a payment can be compared exactly. */
export type Cents = number;

export const fmt = (c: Cents, sign = false) => {
  const s = (Math.abs(c) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (c < 0) return `−${s}`;
  return sign && c > 0 ? `+${s}` : s;
};

/** Equal shares. Any cents left over go to the first people, so the shares always add up. */
export const share = (total: Cents, n: number): Cents[] => {
  const base = Math.floor(total / n);
  const extra = total - base * n;
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));
};

export const FEE_RATE = 0.01;

export type Entry = {
  id: string;
  who: string;
  what: string;
  amount: Cents;
  day: string;
  icon: "in" | "home" | "bolt" | "split" | "shop" | "person";
};

/** Same sample month as the app screens in the brand package. Newest first. */
export const OPENING: Cents = 184000;
export const MONTH: Entry[] = [
  { id: "t9", who: "Bread", what: "Sample Bakery", amount: -480, day: "Today", icon: "shop" },
  { id: "t8", who: "Wooden stool", what: "Furniture shop", amount: -6400, day: "Mon 7 Dec", icon: "shop" },
  { id: "t7", who: "Mina", what: "Dinner share", amount: 7400, day: "Sun 6 Dec", icon: "in" },
  { id: "t6", who: "Leo", what: "Dinner share", amount: 7400, day: "Sun 6 Dec", icon: "in" },
  { id: "t5", who: "Noor", what: "Dinner share", amount: 7400, day: "Sat 5 Dec", icon: "in" },
  { id: "t4", who: "Dinner", what: "Table for four", amount: -29600, day: "Sat 5 Dec", icon: "split" },
  { id: "t3", who: "Electricity", what: "Monthly bill", amount: -5820, day: "Thu 3 Dec", icon: "bolt" },
  { id: "t2", who: "The landlord", what: "Rent", amount: -94000, day: "Tue 1 Dec", icon: "home" },
  { id: "t1", who: "Salary", what: "Monthly pay", amount: 265000, day: "Tue 1 Dec", icon: "in" },
];
export const sum = (e: { amount: Cents }[]) => e.reduce((t, x) => t + x.amount, 0);
export const BALANCE = OPENING + sum(MONTH);

/** One sample day at Sample Bakery. */
export const HOURS: [number, Cents][] = [
  [7, 21240], [8, 38610], [9, 34175], [10, 22890], [11, 26435],
  [12, 41860], [13, 39720], [14, 18945], [15, 17680], [16, 24315],
];
export const DAY = HOURS.reduce((t, [, v]) => t + v, 0);
export const DAY_FEE = Math.round(DAY * FEE_RATE);
export const REFUND = 1260;
export const PAYOUT = DAY - DAY_FEE - REFUND;
