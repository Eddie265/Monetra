# Aurel Estates

A concept website for a fictional property company. The brand idea is "Gold is a time of day", so the site is lit rather than decorated: gold appears only where sunlight would land.

Concept Project | Independent Creative Direction & Design, eddie.codes. Aurel Estates, Ilvaro, the houses and their measurements are fictional.

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000. Before publishing, set `NEXT_PUBLIC_SITE_URL` to the real address and run `npm run build`; share links and the sitemap use it.

## Pages

| Address | What it is |
| --- | --- |
| `/` | The sunset, the hour slider, the walk through five doors and the hillside map |
| `/houses` and `/houses/[slug]` | The three house types, with facts, pictures and plans |
| `/viewing` | A booking demo. Times follow the real sunset at 37° north. Nothing is sent |
| `/brand` | Logo, colours, type, icons and applications |

## Where things live

- `lib/houses.ts`: house facts, copy, plans and the 24 plots
- `lib/sun.ts`: sunset and viewing times
- `lib/sun.json`: the clock time of each sunset frame
- `components/Sunset.tsx`, `Hours.tsx`, `Enfilade.tsx`, `SitePlan.tsx`, `Booking.tsx`: the interactive parts

## Rebuild the pictures

The scripts read the brand package in `../../eddie-codes-designs/projects/04-aurel` and never change it.

```
npm run assets
blender -b -P tools/sun.py -- <folder> 36 18 1600
python tools/assets.py sun <folder>
```

The Blender step renders the sunset and is slow without a graphics card.
