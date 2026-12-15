"""The Long Wall from mid-afternoon to dusk, one frame per sun position. Builds the scene with the brand's own
arch.py (read, never changed) and moves only the sun, the exposure and, at dusk, the light behind the door.
  blender -b -P tools/sun.py -- <out dir> <frames> <samples> <width> [frame,frame,...]"""
import bpy, math, os, sys
ARCH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "eddie-codes-designs", "projects", "04-aurel", "source", "blender", "arch.py")
OUT, N, SMP, W = sys.argv[sys.argv.index("--") + 1:][:4]; N, SMP, W = int(N), int(SMP), int(W)
rest = sys.argv[sys.argv.index("--") + 5:]; FRAMES = [int(x) for x in rest[0].split(",")] if rest else range(N)
sys.argv = ["blender", "--", "longwall", str(SMP), "100"]
src = open(ARCH, encoding="utf8").read().replace("globals()[SHOT]()", "")
ns = {"__file__": ARCH, "__name__": "arch"}; exec(compile(src, ARCH, "exec"), ns)
ns["go"] = lambda *a, **k: None          # build the scene, render later
ns["longwall"]()
sc = bpy.context.scene; sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, round(W * 2 / 3), 100
c = sc.cycles; sc.render.engine = "CYCLES"; c.samples = SMP; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 8; c.diffuse_bounces = 5
c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.sample_clamp_indirect = 6
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.render.image_settings.file_format = "PNG"
sky = next(n for n in sc.world.node_tree.nodes if n.bl_idname == "ShaderNodeTexSky"); bg = sc.world.node_tree.nodes["Background"]
# the room behind the open door, lit once the sun has gone
lamp = bpy.data.lights.new("room", "AREA"); lamp.size = 2.4; lamp.color = (1, .66, .38); o = bpy.data.objects.new("room", lamp); sc.collection.objects.link(o)
o.location = (2.95, 3.2, 4.4); o.rotation_euler = (0, 0, 0); o.visible_camera = False
def mix(a, b, t): return a + (b - a) * t
def ss(a, b, x): t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)
os.makedirs(OUT, exist_ok=True)
for i in FRAMES:
    t = i / (N - 1); elev = mix(32, -4.5, t ** .72)   # more frames where the light turns gold
    sky.sun_elevation = math.radians(elev); sky.sun_rotation = math.radians(mix(-136, -112, t))
    bg.inputs[1].default_value = mix(.12, .4, ss(.7, 1, t))
    lamp.energy = 700 * ss(.78, 1, t)
    sc.view_settings.exposure = mix(.35, .5, ss(0, .6, t)) + 1.7 * ss(.72, 1, t)
    sc.render.filepath = os.path.join(OUT, f"{i:03d}.png"); bpy.ops.render.render(write_still=True); print("frame", i, round(elev, 1), flush=True)
