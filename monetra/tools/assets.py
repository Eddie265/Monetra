"""Prepare web assets from the MONETRA brand package. Originals are only read.
  python tools/assets.py images            renders, screens, fonts, icons
  python tools/assets.py film <work dir>   frames and video from tools/footage.py clips"""
import sys, pathlib, shutil, subprocess, re, json
from PIL import Image
HERE = pathlib.Path(__file__).resolve().parents[1]; B = HERE.parent.parent / "eddie-codes-designs/projects/05-monetra"; X = B / "exports"; D3 = B / "mockups/3d"
PUB = HERE / "public"; IMG = PUB / "img"
def webp(src, name, w, q=84):
    im = Image.open(src).convert("RGB"); h = round(im.height * w / im.width); IMG.mkdir(parents=True, exist_ok=True)
    if w < im.width: im = im.resize((w, h), Image.LANCZOS)
    im.save(IMG / f"{name}.webp", quality=q, method=6)
def images():
    for n in "stool plates wheel key coffee lamp icon".split(): webp(D3 / f"monetra-{n}.png", n, 1400)
    for n in "counter dash pair cards citylight folder kitset lid reception stationery street booth docs".split(): webp(D3 / f"monetra-{n}.png", n, 2000)
    for i in ("01-main-A2", "08-launch-A2", "09-security-A3", "10-business-A3"): webp(X / f"campaign/posters/png/monetra-{i}.jpg", "poster-" + i.split("-")[1], 1100)
    webp(X / "product/dashboard/monetra-dashboard-today.png", "dashboard", 2400, 88)
    svg = PUB / "svg"; svg.mkdir(exist_ok=True)
    for f in (X / "illustrations").glob("*.svg"): shutil.copy(f, svg / f.name.replace("monetra-illustration-", "illo-"))
    for f in (X / "patterns").glob("*.svg"): shutil.copy(f, svg / f.name.replace("monetra-", ""))
    icons = {}
    for f in sorted((X / "icons/svg").glob("*.svg")): icons[f.stem.replace("monetra-icon-", "")] = re.search(r"<svg[^>]*>(.*)</svg>", f.read_text(encoding="utf8"), re.S)[1]
    (HERE / "lib/icons.json").write_text(json.dumps(icons, indent=1), encoding="utf8")
    app = HERE / "app"; I = X / "logo/app-icon"; shutil.copy(I / "favicon.ico", app / "favicon.ico"); (app / "icon.svg").write_text((I / "monetra-app-icon-cobalt.svg").read_text().replace('width="1024" ', 'width="1024" height="1024" ', 1)); shutil.copy(I / "monetra-app-icon-cobalt-store-square-1024.png", PUB / "icon-1024.png")
    Image.open(I / "monetra-app-icon-cobalt-store-square-1024.png").resize((180, 180), Image.LANCZOS).save(app / "apple-icon.png")
    from fontTools.ttLib import TTFont
    from fontTools import subset
    F = HERE / "app/fonts"; F.mkdir(exist_ok=True)
    for n in ("HostGrotesk", "InstrumentSans"):
        o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["*"]; t = TTFont(B.parents[1] / f"_library/fonts/{n}.ttf"); print(n, [(a.axisTag, a.minValue, a.maxValue) for a in t["fvar"].axes])
        s = subset.Subsetter(o); s.populate(unicodes=list(range(0x20, 0x180)) + [0x2013, 0x2014, 0x2018, 0x2019, 0x201c, 0x201d, 0x2026, 0x2212, 0x00d7, 0x2190, 0x2192, 0x2194]); s.subset(t); t.flavor = "woff2"; t.save(F / f"{n}.woff2")
def film(work):
    import imageio_ffmpeg; ff = imageio_ffmpeg.get_ffmpeg_exe(); C = pathlib.Path(work) / "clips"; run = lambda *a: subprocess.run([ff, "-y", "-v", "error", *map(str, a)], check=True)
    for size, tag, w in (("1600x900", "wide", 1600), ("900x1600", "tall", 760)):
        for shot, name in (("30-poster", "poster"), ("32-layers", "layers")):
            d = PUB / f"film/{name}-{tag}"; shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True)
            run("-i", C / size / f"{shot}.mkv", "-vf", f"scale={w}:-2:flags=lanczos", "-c:v", "libwebp", "-quality", 74, "-compression_level", 6, d / "%03d.webp")
            print(d.name, len(list(d.iterdir())), round(sum(f.stat().st_size for f in d.iterdir()) / 1e6, 2), "MB")
        v = PUB / f"film/tap-{tag}.mp4"; run("-i", C / size / "31-tap.mkv", "-vf", f"scale={w}:-2:flags=lanczos", "-an", "-c:v", "libx264", "-preset", "veryslow", "-crf", 21, "-pix_fmt", "yuv420p", "-movflags", "+faststart", v); print(v.name, v.stat().st_size // 1000, "KB")
        run("-i", C / size / "31-tap.mkv", "-frames:v", 1, "-vf", f"scale={w}:-2", "-quality", 82, PUB / f"film/tap-{tag}.webp")
        run("-sseof", "-0.05", "-i", C / size / "31-tap.mkv", "-frames:v", 1, "-vf", f"scale={w}:-2", "-quality", 82, PUB / f"film/tap-{tag}-end.webp")
if __name__ == "__main__": film(sys.argv[2]) if sys.argv[1] == "film" else images()
