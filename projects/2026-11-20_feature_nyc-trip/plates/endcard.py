"""End card: steel NEW / YORK in haze, light beams raking through from behind.
blender -b --factory-startup --python plates/endcard.py -- public/plates/endcard [frame]"""
import math
import os
import sys

import bpy

args = sys.argv[sys.argv.index("--") + 1:]
out = os.path.abspath(args[0])
single = int(args[1]) if len(args) > 1 and args[1].isdigit() else None
os.makedirs(out, exist_ok=True)
FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public/fonts/Anton-Regular.ttf")
FRAMES = 60

scene = bpy.data.scenes.new("endcard")
bpy.context.window.scene = scene
scene.render.engine = "BLENDER_EEVEE"
scene.render.resolution_x, scene.render.resolution_y = 1080, 1920
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, FRAMES
scene.render.use_motion_blur = True
scene.render.motion_blur_shutter = 0.5
scene.render.dither_intensity = 1.5
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Punchy" if "AgX - Punchy" in [i.identifier for i in scene.view_settings.bl_rna.properties["look"].enum_items_static] else "None"
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.render.filepath = out + "/"
ee = scene.eevee
for k, v in {"volumetric_tile_size": "4", "volumetric_samples": 96, "taa_render_samples": 64, "volumetric_end": 40.0}.items():
    try:
        setattr(ee, k, v)
    except (AttributeError, TypeError):
        pass

link = scene.collection.objects.link

# World: near-black with a uniform haze the beams show up in.
world = bpy.data.worlds.new("haze")
scene.world = world
world.use_nodes = True
nt = world.node_tree
bg = next(n for n in nt.nodes if n.type == "BACKGROUND")
bg.inputs["Color"].default_value = (0.004, 0.005, 0.007, 1)
vol = nt.nodes.new("ShaderNodeVolumePrincipled")
vol.inputs["Density"].default_value = 0.022
vol.inputs["Anisotropy"].default_value = 0.55
wout = next(n for n in nt.nodes if n.type == "OUTPUT_WORLD")
nt.links.new(vol.outputs[0], wout.inputs["Volume"])

# Type
steel = bpy.data.materials.new("steel")
steel.use_nodes = True
bsdf = next(n for n in steel.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
bsdf.inputs["Base Color"].default_value = (0.62, 0.65, 0.69, 1)
bsdf.inputs["Metallic"].default_value = 1.0
bsdf.inputs["Roughness"].default_value = 0.3
font = bpy.data.fonts.load(FONT)
cu = bpy.data.curves.new("title", "FONT")
cu.body = "NEW\nYORK"
cu.font = font
cu.align_x, cu.align_y = "CENTER", "CENTER"
cu.size = 1.35
cu.space_line = 0.72
cu.extrude = 0.07
cu.bevel_depth = 0.008
cu.bevel_resolution = 3
title = bpy.data.objects.new("title", cu)
title.data.materials.append(steel)
title.rotation_euler = (math.radians(90), 0, 0)
title.location = (0, 0, 0.05)
link(title)

# Floor catches a faint reflection.
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -1.25))
floor = bpy.context.active_object
bpy.context.collection.objects.unlink(floor)
link(floor)
fm = bpy.data.materials.new("floor")
fm.use_nodes = True
fb = next(n for n in fm.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
fb.inputs["Base Color"].default_value = (0.01, 0.01, 0.012, 1)
fb.inputs["Roughness"].default_value = 0.38
floor.data.materials.append(fm)


def light(name, kind, loc, aim, energy, size, color=(1, 1, 1), spot=None):
    ld = bpy.data.lights.new(name, kind)
    ld.energy = energy
    ld.color = color
    if kind == "SPOT":
        ld.spot_size = math.radians(spot)
        ld.spot_blend = 0.35
        ld.shadow_soft_size = size
    elif kind == "AREA":
        ld.size = size
    ob = bpy.data.objects.new(name, ld)
    ob.location = loc
    link(ob)
    goal = bpy.data.objects.new(name + "_aim", None)
    goal.location = aim
    link(goal)
    c = ob.constraints.new("TRACK_TO")
    c.target = goal
    c.track_axis, c.up_axis = "TRACK_NEGATIVE_Z", "UP_Y"
    return ob


# Beams from behind and above, aimed past the letters toward camera: the type cuts shadows into the haze.
light("beamL", "SPOT", (-3.2, 5, 9), (0.9, -1.5, -1.25), 14000, 0.05, (0.86, 0.92, 1.0), 11)
light("beamR", "SPOT", (3.4, 5, 8.5), (-1.0, -1.2, -1.25), 11000, 0.05, (1.0, 0.88, 0.74), 10)
light("key", "AREA", (0, -5, 2.5), (0, 0, 0), 35, 4)
rim = light("rim", "AREA", (0, 2.5, 3), (0, 0, 0.3), 160, 1.2)
rim.data.shape = "RECTANGLE"
rim.data.size, rim.data.size_y = 6, 0.25

# Softboxes the camera never sees: the steel reflects them, so the faces read bright with a hard edge.
def softbox(name, loc, rot, scale, strength):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=[math.radians(a) for a in rot])
    ob = bpy.context.active_object
    bpy.context.collection.objects.unlink(ob)
    link(ob)
    ob.scale = scale
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    mn = m.node_tree.nodes
    for n in list(mn):
        if n.type == "BSDF_PRINCIPLED":
            mn.remove(n)
    em = mn.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = strength
    m.node_tree.links.new(em.outputs[0], next(n for n in mn if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
    ob.data.materials.append(m)
    ob.visible_camera = False
    ob.visible_volume_scatter = False


softbox("front", (0, -15, 0.6), (-90, 0, 0), (12, 6, 1), 1.8)
softbox("strip", (0, -6, 5.5), (25, 0, 0), (10, 0.35, 1), 12)
bpy.ops.object.lightprobe_add(type="SPHERE", location=(0, -1, 0.2))
probe = bpy.context.active_object
bpy.context.collection.objects.unlink(probe)
link(probe)
probe.data.influence_distance = 6
try:
    ee.use_raytracing = True
except AttributeError:
    pass

cam_data = bpy.data.cameras.new("cam")
cam_data.lens = 50
cam = bpy.data.objects.new("cam", cam_data)
link(cam)
scene.camera = cam
target = bpy.data.objects.new("target", None)
target.location = (0, 0, 0.12)
link(target)
track = cam.constraints.new("TRACK_TO")
track.target = target
for f, y, z in ((1, -8.6, -0.2), (FRAMES, -7.7, -0.3)):
    cam.location = (0, y, z)
    cam.keyframe_insert("location", frame=f)
for fc in cam.animation_data.action.layers[0].strips[0].channelbag(cam.animation_data.action.slots[0]).fcurves if hasattr(cam.animation_data.action, "layers") else cam.animation_data.action.fcurves:
    for kp in fc.keyframe_points:
        kp.interpolation = "BEZIER"
        kp.easing = "EASE_OUT"

if "--build-only" in args:
    pass
elif single:
    scene.frame_set(single)
    scene.render.filepath = f"{out}/test_{single:04d}.png"
    bpy.ops.render.render(write_still=True)
else:
    bpy.ops.render.render(animation=True)
