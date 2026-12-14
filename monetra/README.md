# Monetra

Product site for Monetra, a fictional payments brand. Concept Project | Independent Creative Direction & Design, eddie.codes. It is not a bank and no service exists; the footer, the Help page and the Brand page all say so.

## Run

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) before building for production. Share images and the sitemap use it.

## Pages

| Path | What is there |
| --- | --- |
| `/` | Draggable payment, film scenes tied to scroll, working app, bill splitter, tap video, exploded phone |
| `/business` | Invoice, working terminal, fee calculator, dashboard |
| `/brand` | Logo construction, colour, type, icons, illustrations, applications |
| `/help` | Questions and answers |

## Where things are

- `lib/money.ts`: every sum on the site. Change figures here so they keep adding up.
- `lib/motion.ts`: scroll and reveal hooks. `components/Doors.tsx`: page transition.
- `app/globals.css`: colours, type, buttons, header, footer. Each page has its own stylesheet.
- `public/`, `lib/icons.json`, `app/fonts`: generated from the brand package. Do not edit by hand.

## Regenerate assets

The scripts read `../../eddie-codes-designs` and `../../eddie-codes-film` and never change them. They need Python with Pillow, fonttools, brotli, imageio-ffmpeg and playwright.

```
python tools/assets.py images                                  # renders, icons, fonts
python tools/footage.py <work dir> clip 1600x900 900x1600      # re-render the film shots
python tools/assets.py film <work dir>                         # frames and video for the web
python tools/merch.py <work dir>                              # mannequin clothing, needs Photoshop
python tools/merch.py <work dir> web                          # crop it for the web
python tools/share.py http://localhost:3000                    # social share image
```

## Brand rules the site follows

- Cobalt sends, mint receives. Never fill only one bar.
- Halves are equal unless the sums really differ.
- Flat colour, square corners, sentence case, no currency signs.
