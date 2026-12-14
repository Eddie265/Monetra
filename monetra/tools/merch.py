"""Put the Monetra print artwork on the mannequin mockups from the design library. Needs Photoshop and pywin32.
  python tools/merch.py <work dir> [hoodie iou even staff]   then: python tools/merch.py <work dir> web
Library files are only opened, never saved."""
import sys, pathlib
from PIL import Image
HERE = pathlib.Path(__file__).resolve().parents[1]; D = HERE.parent.parent / "eddie-codes-designs"; L = D / "_library/mockups"; P = D / "projects/05-monetra/exports/merch/print"
COB, MINT, NIGHT, WHITE, SKY, MIST = "#1F35E0", "#A6F3D0", "#0B1033", "#FFFFFF", "#C5CFFF", "#E9EDF7"
TEE = "md467-tshirt/MD467_Free_T-shirt_Mannequin_mockup/Free_T-Shirt_Mannequin_Mockup_%d.psd"
CLOTH = "#19235C"  # midnight, lifted because the mockup darkens the cloth
W = pathlib.Path(sys.argv[1]).resolve(); W.mkdir(parents=True, exist_ok=True)

def panel(name, art, size, cloth, x, y, width):
    """The whole cloth as one picture: garment colour plus the print at (x, y), all in fractions of the panel."""
    im = Image.new("RGB", size, cloth); a = Image.open(P / f"monetra-{art}.png").convert("RGBA"); a = a.crop(a.getchannel("A").getbbox())
    w = round(width * size[0]); a = a.resize((w, round(a.height * w / a.width)), Image.LANCZOS); im.paste(a, (round(x * size[0]), round(y * size[1])), a)
    im.save(W / f"{name}.png"); return str(W / f"{name}.png")

HOOD = (2780, 2664); T = (1719, 1778)
JOBS = {  # mockup, smart object, artwork panel, colour layers
    "hoodie": ("hoodie/hoodie-mockup-2.psd", "Design/Place Your Design Here", ("hoodie-even-front", HOOD, CLOTH, .31, .2, .38), {**{f"Colors/Color#{i}": CLOTH for i in range(1, 9)}, **{f"Background/Side Color#{i}": "#2C43E6" for i in (1, 2, 3)}}),
    "iou": (TEE % 3, "Design", ("tee-iou-front", T, WHITE, .27, .2, .46), {"Background color": COB}),
    "even": (TEE % 2, "Design", ("tee-iou-back", T, WHITE, .3, .17, .4), {"Background color": MINT}),
    "staff": (TEE % 1, "Design", ("tee-staff-back", T, COB, .29, .19, .42), {"Background color": SKY}),
}
def render(names):
    sys.path.insert(0, str(D / "_tools")); from ps import fill, app
    for n in names or JOBS:
        psd, so, art, colours = JOBS[n]; fill(str(L / psd), str(W / f"{n}.jpg"), replace={so: panel(n, *art)}, colors=colours, max_w=3000); print("ok", n, flush=True)
    if app().Documents.Count == 0: app().Quit()

def to_brand(im, want):
    """The mockup's contrast layer shifts flat backgrounds. Scale the channels so the background is the exact brand colour again."""
    want = tuple(int(want[i:i + 2], 16) for i in (1, 3, 5)); got = im.getpixel((300, 300)); near = Image.new("RGB", im.size, got)
    from PIL import ImageChops
    far = ImageChops.difference(im, near).convert("RGB").split(); d = ImageChops.lighter(ImageChops.lighter(far[0], far[1]), far[2])
    im.paste(Image.new("RGB", im.size, want), mask=d.point(lambda v: max(0, min(255, 255 - (v - 3) * 22)))); return im

def web():
    img = HERE / "public/img"; o = lambda n: Image.open(W / f"{n}.jpg").convert("RGB"); save = lambda im, n: im.resize((1800, 1200), Image.LANCZOS).save(img / f"{n}.webp", quality=84, method=6)
    save(o("hoodie"), "worn-hoodie")
    s = to_brand(o("staff"), SKY); save(s.crop((0, 130, 3000, 2130)), "worn-staff")
    two = Image.new("RGB", (3000, 2000))
    for i, (n, c, x) in enumerate((("iou", COB, 725), ("even", MINT, 900))): two.paste(to_brand(o(n), c).crop((x, 0, x + 1500, 2000)), (i * 1500, 0))
    save(two, "worn-pair")

if __name__ == "__main__": web() if sys.argv[2:] == ["web"] else render(sys.argv[2:])
