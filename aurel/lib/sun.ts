/** Sunset for Ilvaro, which the brand places at 37° north on Greek time. Standard low-precision solar equations, good to a minute or two. */
const LAT = 37, LON = 24, ZONE = "Europe/Athens";
const rad = Math.PI / 180;

export function sunset(day: Date) {
  const j = Math.floor(day.getTime() / 864e5 + 2440587.5 - 2451545 + 0.5) - LON / 360 + 0.0009;
  const M = (357.5291 + 0.98560028 * j) % 360;
  const C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
  const L = (M + C + 282.9372) % 360;
  const noon = 2451545 + j + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
  const dec = Math.asin(Math.sin(L * rad) * Math.sin(23.44 * rad));
  const w = Math.acos((Math.sin(-0.833 * rad) - Math.sin(LAT * rad) * Math.sin(dec)) / (Math.cos(LAT * rad) * Math.cos(dec))) / rad;
  return new Date((noon + w / 360 - 2440587.5) * 864e5);
}

export const clock = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: ZONE });
export const dayName = (d: Date, long = false) => d.toLocaleDateString("en-GB", { weekday: long ? "long" : "short", timeZone: ZONE });
export const dayDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: ZONE });

/** The next n days at noon, starting tomorrow. */
export const days = (n: number, now = new Date()) => Array.from({ length: n }, (_, i) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + i + 1, 12)));

/** Viewings fall in the last two hours of sun, on the five-minute mark. */
export const slots = (day: Date) => {
  const s = sunset(day).getTime();
  return [120, 90, 60, 30].map((m) => new Date(Math.round((s - m * 6e4) / 3e5) * 3e5));
};
