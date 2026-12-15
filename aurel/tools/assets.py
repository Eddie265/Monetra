"""Prepare web assets from the AUREL ESTATES brand package. Originals are only read.
  python tools/assets.py images        renders, mockups, posters, logos, icons, fonts
  python tools/assets.py sun <dir>     the sunset frames from tools/sun.py"""
import sys, pathlib, shutil, re, json
from PIL import Image
HERE = pathlib.Path(__file__).resolve().parents[1]; D = HERE.parent.parent / "eddie-codes-designs"; B = D / "projects/04-aurel"; X = B / "exports"
PUB = HERE / "public"; IMG = PUB / "img"

def webp(src, name, w, q=82):
    im = Image.open(src).convert("RGB"); IMG.mkdir(parents=True, exist_ok=True)
    if w < im.width: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(IMG / f"{name}.webp", quality=q, method=6); return im.size

def images():
    sizes = {}
    for f in (B / "source/renders").glob("*.png"): sizes[f.stem] = webp(f, f.stem, 2400)
    for f in (B / "mockups/3d").glob("*.png"): sizes["m-" + f.stem] = webp(f, "m-" + f.stem, 1800)
    for n in ("cards", "posters", "stationery"): sizes["m-" + n] = webp(B / f"mockups/aurel-{n}.jpg", "m-" + n, 2000)
    for f in (X / "campaign/posters/jpg").glob("*.jpg"): n = "p-" + f.stem.split("-", 3)[-1]; sizes[n] = webp(f, n, 1100)
    for f in (X / "brochures/information-sheets/jpg").glob("*.jpg"): n = "s-" + f.stem.split("-")[-1]; sizes[n] = webp(f, n, 1100)
    # logo geometry as paths, so the header can change colour
    marks = {}
    for n in ("wordmark-one-line", "wordmark-primary", "monogram", "monogram-small-use"):
        f = next((X / "logo/svg").glob(f"aurel-{n}-black.svg"), None)
        if not f: continue
        s = f.read_text(encoding="utf8"); vb = re.search(r'viewBox="([^"]+)"', s)[1]; marks[n] = dict(viewBox=vb, d=" ".join(re.findall(r' d="([^"]+)"', s)))
    icons = {f.stem.replace("aurel-icon-", ""): dict(viewBox=re.search(r'viewBox="([^"]+)"', f.read_text(encoding="utf8"))[1], body=re.search(r"<svg[^>]*>(.*)</svg>", f.read_text(encoding="utf8"), re.S)[1].replace("#22231F", "currentColor")) for f in sorted((X / "identity/icons").glob("*.svg"))}
    (HERE / "lib/icons.json").write_text(json.dumps(icons), encoding="utf8")
    (HERE / "lib/marks.json").write_text(json.dumps(marks), encoding="utf8")
    (HERE / "lib/sizes.json").write_text(json.dumps(sizes), encoding="utf8")
    app = HERE / "app"; ic = X / "logo/png/aurel-app-icon-night.png"
    if ic.exists():
        im = Image.open(ic).convert("RGBA"); im.resize((180, 180), Image.LANCZOS).save(app / "apple-icon.png"); im.resize((512, 512), Image.LANCZOS).save(app / "icon.png")
        im.resize((48, 48), Image.LANCZOS).save(app / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    from fontTools.ttLib import TTFont
    from fontTools import subset
    F = HERE / "app/fonts"; F.mkdir(exist_ok=True)
    for n in ("Fraunces", "InstrumentSans"):
        o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["*"]; t = TTFont(D / f"_library/fonts/{n}.ttf")
        s = subset.Subsetter(o); s.populate(unicodes=list(range(0x20, 0x180)) + [0xb2, 0xb3, 0x2013, 0x2014, 0x2018, 0x2019, 0x201c, 0x201d, 0x2026, 0x2190, 0x2192, 0x2009, 0x202f, 0xd7]); s.subset(t); t.flavor = "woff2"; t.save(F / f"{n}.woff2")
        print(n, round((F / f"{n}.woff2").stat().st_size / 1000), "KB")
    print(json.dumps(sizes))

def sun(src):
    """Two sizes of every frame. The site draws them on a canvas and blends neighbours, so 36 frames scrub smoothly."""
    src = pathlib.Path(src); N = 36
    keep = sorted(set(range(0, N, 2)) | {N - 1}); fs = [src / f"{i:03d}.png" for i in keep]
    # same schedule as tools/sun.py; 9 degrees is 19:12 on the posters, and the sun drops about a degree every six minutes
    info = []
    for i in keep:
        elev = 32 - 36.5 * (i / (N - 1)) ** .72; m = round(19 * 60 + 12 - (elev - 9) * 6.4); info.append(dict(elev=round(elev, 1), time=f"{m // 60}:{m % 60:02d}"))
    (HERE / "lib/sun.json").write_text(json.dumps(info), encoding="utf8"); print(info)
    for tag, w in (("wide", 1600), ("tall", 900)):
        d = PUB / f"sun/{tag}"; shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True)
        for i, f in enumerate(fs):
            im = Image.open(f).convert("RGB")
            if tag == "tall":  # a portrait cut that keeps the door, for phones
                h = im.height; cw = round(h * 0.6); x = round(im.width * 0.55 - cw / 2); im = im.crop((x, 0, x + cw, h))
            if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            im.save(d / f"{i:03d}.webp", quality=78 if tag == "wide" else 88, method=6)
        print(tag, len(fs), round(sum(p.stat().st_size for p in d.iterdir()) / 1e6, 2), "MB")

if __name__ == "__main__": sun(sys.argv[2]) if sys.argv[1] == "sun" else images()
