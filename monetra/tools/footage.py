"""Re-render the three MONETRA shots of the eddie.codes film as clean plates for the website.
Reads ../../eddie-codes-film, works in a copy, never changes the original.
  python tools/footage.py <work dir> still 30-poster 0,40,74 1600x900
  python tools/footage.py <work dir> clip 1600x900 [900x1600 ...]"""
import sys, shutil, subprocess, pathlib
HERE = pathlib.Path(__file__).resolve().parents[1]; SRC = HERE.parent.parent / "eddie-codes-film"; FONTS = HERE.parent.parent / "eddie-codes-designs/_library/fonts"
W = pathlib.Path(sys.argv[1]).resolve()
if not (W / "src").exists():
    for d in ("src", "tools", "assets/fonts", "assets/logo", "assets/monetra"): shutil.copytree(SRC / d, W / d)
    shutil.copytree(SRC / "node_modules/three", W / "node_modules/three"); shutil.copy(SRC / "index.html", W)
    (W / "assets/models").mkdir(); shutil.copy(SRC / "assets/models/monetra-counter.glb", W / "assets/models"); shutil.copy(FONTS / "HostGrotesk.ttf", W / "assets/fonts")
    p = W / "src/shots/product.js"; s = p.read_text(encoding="utf8")
    def sub(a, b):
        global s
        assert a in s, a; s = s.replace(a, b)
    sub("overlay: caption('MONETRA', 'Drawn as a brand. Built as a product.', { col: '#0A0E2E', a: .3 }), ", "")
    sub("    overlay(x, t, f, w, h) { const por", "    noOverlay(x, t, f, w, h) { const por"); sub("px Manrope", "px Host")
    p.write_text(s, encoding="utf8")
    i = W / "index.html"; i.write_text(i.read_text(encoding="utf8").replace("<style>", "<style>@font-face{font-family:Host;font-weight:300 800;src:url(/assets/fonts/HostGrotesk.ttf)}"), encoding="utf8")
    m = W / "src/main.js"; m.write_text(m.read_text(encoding="utf8").replace("['300 40px Manrope'", "['600 40px Host', '300 40px Host', '300 40px Manrope'"), encoding="utf8")
R = [sys.executable, str(W / "tools/render.py")]
if sys.argv[2] == "still":
    w, h = sys.argv[5].split("x"); sys.exit(subprocess.run(R + ["still", sys.argv[3], sys.argv[4], "--w", w, "--h", h, "--out", str(W / "stills" / sys.argv[5])]).returncode)
for size in sys.argv[3:]:
    w, h = size.split("x")
    while (c := subprocess.run(R + ["clip", "30-poster,31-tap,32-layers", "--w", w, "--h", h, "--sub", "20", "--out", str(W / "clips" / size)]).returncode) == 75: pass
    if c: sys.exit(c)
