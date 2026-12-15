/** The three houses of Ilvaro. Facts, copy and plans come from the Aurel brand package (source/print.py, source/art.py).
 *  Ilvaro, its houses and their measurements are fictional. Prices are placeholders on purpose. */

export type Rect = [x: number, y: number, w: number, h: number];
export type Plan = { box: [number, number]; walls: Rect[]; pools: Rect[]; trees: [number, number, number][]; lines: [number, number, number, number][] };
export type House = {
  slug: "the-long-wall" | "house-of-five-rooms" | "olive-court";
  key: "long" | "five" | "court";
  name: string;
  line: string;
  count: number;
  image: string;
  time: string;
  focus: string;
  facts: [string, string][];
  story: string[];
  gallery: [image: string, caption: string, ratio: number][];
  plan: Plan;
};

/* plans in metres, drawn from the 3D models */
const long: Plan = {
  box: [30, 31],
  walls: [[0, 20, 11.2, 0.7], [12.7, 20, 17.3, 0.7], [0, 11, 0.5, 9], [0, 11, 13, 0.5], [14.4, 11, 15.6, 0.5], [29.5, 11, 0.5, 9], [7, 11, 0.35, 3.4], [7, 16, 0.35, 4], [11.2, 16.4, 0.35, 3.6], [17.5, 11, 0.35, 5], [17.5, 18, 0.35, 2], [21.5, 11.5, 0.35, 4.6], [25.5, 11.5, 0.35, 4.6], [17.5, 16.1, 5.2, 0.35], [23.9, 16.1, 6, 0.35]],
  pools: [[2, 23.2, 26, 6.6]],
  trees: [[7.6, 21.7, 1.5], [3, 8.6, 0.9], [20, 8.8, 0.9], [23, 8.4, 0.9]],
  lines: [],
};
const fiveWalls: Rect[] = [];
for (let i = 0; i < 6; i++) fiveWalls.push([4 + i * 4.95, 10, 0.55, 2.85], [4 + i * 4.95, 14.35, 0.55, 2.85]);
for (let i = 0; i < 5; i++) {
  const x = 4.55 + i * 4.95;
  fiveWalls.push([x - 0.55, 17.2, 1.9, 0.5], [x + 2.95, 17.2, 2, 0.5], [x - 0.55, 9.5, i === 1 || i === 3 ? 1.4 : 4.95, 0.5]);
  if (i === 1 || i === 3) fiveWalls.push([x + 2.2, 9.5, 2.2, 0.5]);
}
fiveWalls.push([28.75, 17.2, 0.55, 0.5], [28.75, 9.5, 0.55, 0.5], [8.95, 3, 0.45, 6.5], [23.8, 3, 0.45, 6.5], [8.95, 3, 15.3, 0.45], [13.9, 3.4, 0.35, 3.6], [18.9, 3.4, 0.35, 3.6], [9, 8.2, 2, 0.35], [12.2, 8.2, 3.4, 0.35], [17.2, 8.2, 4, 0.35]);
const five: Plan = { box: [35, 24], walls: fiveWalls, pools: [[31.6, 10.3, 2.6, 6.4]], trees: [[6, 21, 1.3], [12, 21.6, 1], [20, 21.2, 1.4]], lines: [] };
const court: Plan = {
  box: [26, 24],
  walls: [[5, 4, 6.4, 0.6], [13.3, 4, 7.3, 0.6], [5, 4, 0.6, 16], [20, 4, 0.6, 16], [5, 19.4, 15.6, 0.6], [5, 9.6, 5.8, 0.5], [12.7, 9.6, 7.9, 0.5], [0, 9.6, 5, 0.5], [0, 9.6, 0.5, 10.4], [0, 19.4, 5, 0.6], [0, 14.4, 3, 0.35], [20.6, 9.6, 5, 0.5], [25.2, 9.6, 0.5, 10.4], [20.6, 19.4, 5, 0.6], [22.6, 14.4, 3, 0.35]],
  pools: [],
  trees: [[16.2, 15.4, 2.1]],
  lines: Array.from({ length: 6 }, (_, i) => [5.6, 10.5 + i * 0.36, 20, 10.5 + i * 0.36] as [number, number, number, number]),
};

export const HOUSES: House[] = [
  {
    slug: "the-long-wall",
    key: "long",
    name: "The Long Wall",
    line: "One long wall, one door, and water in front of both.",
    count: 9,
    image: "longwall",
    time: "19:12",
    focus: "64% 50%",
    facts: [["Bedrooms", "5"], ["Bathrooms", "5"], ["Interior", "612 m²"], ["Plot", "2,140 m²"], ["Pool", "26 m"], ["Storeys", "2"], ["Faces", "West-south-west"], ["Guide price", "[price]"]],
    story: [
      "From the street you see plaster, water and the shadow of an olive tree. Everything else is kept for the people who live here.",
      "Inside, the house is one room deep. Every bedroom opens to the garden in the morning and the pool in the evening.",
      "The front door stands where the sun reaches last. In the middle of summer that is a little after eight in the evening, which is usually when people are coming home.",
    ],
    gallery: [["living", "Living room, 18:55", 1.5], ["detail", "Front door, 18:05", 1320 / 1716], ["dusk", "After the sun, 20:31", 1320 / 1716]],
    plan: long,
  },
  {
    slug: "house-of-five-rooms",
    key: "five",
    name: "House of Five Rooms",
    line: "Five rooms in a line, with the sea at the end of them.",
    count: 7,
    image: "enfilade",
    time: "17:40",
    focus: "50% 62%",
    facts: [["Rooms in line", "Five, through five doorways"], ["Bedrooms", "3"], ["Bathrooms", "3"], ["Interior", "438 m²"], ["Plot", "1,260 m²"], ["Storeys", "1"], ["Faces", "West"], ["Guide price", "[price]"]],
    story: [
      "Stand at the front door and you can see straight through the house to the sea. The doorways line up on purpose. An architect would call it an enfilade.",
      "What the line of doors really does is measure light. In the morning the near rooms are dark and the far one is bright. By evening they have swapped.",
      "You could tell the time by it. People who live in such houses say they do, and that after a year or so they stop looking at the clock.",
    ],
    gallery: [["living", "Living room, 18:55", 1.5], ["stair", "The roof stair, 16:50", 1320 / 1716], ["detail", "Front door, 18:05", 1320 / 1716]],
    plan: five,
  },
  {
    slug: "olive-court",
    key: "court",
    name: "Olive Court",
    line: "A sunken courtyard built around one old tree.",
    count: 8,
    image: "court",
    time: "18:20",
    focus: "58% 60%",
    facts: [["Bedrooms", "3"], ["Bathrooms", "3"], ["Interior", "324 m²"], ["Plot", "780 m²"], ["Storeys", "2"], ["Faces", "West-north-west"], ["Guide price", "[price]"]],
    story: [
      "The house is built around a court sunk a metre into the hill, and the court is built around a tree that was there first.",
      "Six steps run the full width of it. In the afternoon they are a stair. In the evening, when the court goes first into shade, they are where everyone sits.",
      "The court goes first, then the living room. The front door is last, and only for as long as it takes to boil a kettle.",
    ],
    gallery: [["stair", "The stair at Olive Court, 16:50", 1320 / 1716], ["living", "Living room, 18:55", 1.5], ["dusk", "After the sun, 20:31", 1320 / 1716]],
    plan: court,
  },
];

export const house = (slug: string) => HOUSES.find((h) => h.slug === slug);

/** The site plan from the catalogue: four rows climbing from the water, every other row stepped six metres sideways. */
export const SITE = ["LLFOLO", "FLOLFO", "OLFOLF", "LOFLOF"].flatMap((row, r) =>
  row.split("").map((t, k) => ({ n: r * 6 + k + 1, key: ({ L: "long", F: "five", O: "court" } as const)[t as "L" | "F" | "O"], row: r, col: k })),
);

/** Times on every picture, as the brand captions them. */
export const TIME: Record<string, string> = { longwall: "19:12", enfilade: "17:40", living: "18:55", court: "18:20", dusk: "20:31", stair: "16:50", terrace: "18:45", detail: "18:05" };
