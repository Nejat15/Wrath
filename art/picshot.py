import sys, os, math, numpy as np; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import bpy
from mathutils import Vector
names = sys.argv[1].split(','); out = sys.argv[2]; W = int(sys.argv[3]); SPP = int(sys.argv[4]); base = sys.argv[5] if len(sys.argv) > 5 else ''; os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.samples = SPP; c.use_denoising = True; c.max_bounces = 3
s.render.resolution_x = s.render.resolution_y = W; s.render.film_transparent = True; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = .25; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
m = bpy.data.materials.new('m'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; a = nt.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'col'; e = nt.nodes.new('ShaderNodeAttribute'); e.attribute_name = 'emi'; g = nt.nodes.new('ShaderNodeAttribute'); g.attribute_name = 'glo'
nt.links.new(a.outputs['Color'], b.inputs['Base Color']); nt.links.new(a.outputs['Color'], b.inputs['Emission Color']); mu = nt.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = .75; nt.links.new(e.outputs['Fac'], mu.inputs[0]); nt.links.new(mu.outputs[0], b.inputs['Emission Strength'])
ro = nt.nodes.new('ShaderNodeMath'); ro.operation = 'MULTIPLY_ADD'; ro.inputs[1].default_value = -.5; ro.inputs[2].default_value = .75; nt.links.new(g.outputs['Fac'], ro.inputs[0]); nt.links.new(ro.outputs[0], b.inputs['Roughness']); me2 = nt.nodes.new('ShaderNodeMath'); me2.operation = 'MULTIPLY'; me2.inputs[1].default_value = .55; nt.links.new(g.outputs['Fac'], me2.inputs[0]); nt.links.new(me2.outputs[0], b.inputs['Metallic'])
w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.55, .7, 1, 1); bg.inputs[1].default_value = .75
def sun(rot, p, col, ang): l = bpy.data.lights.new('s', 'SUN'); l.energy = p; l.color = col; l.angle = ang; o = bpy.data.objects.new('s', l); s.collection.objects.link(o); o.rotation_euler = rot
sun((math.radians(48), 0, math.radians(-38)), 4.2, (1, .87, .68), .12); sun((math.radians(60), 0, math.radians(140)), .7, (.6, .75, 1), .5)
cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; co = bpy.data.objects.new('c', cam); s.collection.objects.link(co); s.camera = co
def load(k):
    d = np.load(f'{HERE}/npz/{k}.npz'); P = d['P']; N = d['N']; K = d['K']; P = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1); N = np.stack([N[:, 0], -N[:, 2], N[:, 1]], 1); n = len(P)
    me = bpy.data.meshes.new(k); me.vertices.add(n); me.vertices.foreach_set('co', P.ravel()); me.loops.add(n); me.loops.foreach_set('vertex_index', np.arange(n)); me.polygons.add(n // 3); me.polygons.foreach_set('loop_start', np.arange(0, n, 3)); me.update(); lin = lambda v: np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4)
    ca = me.attributes.new('col', 'FLOAT_COLOR', 'POINT'); q = np.ones((n, 4), np.float32); q[:, :3] = lin((K[:, :3] / 255).clip(0, 1)); ca.data.foreach_set('color', q.ravel())
    for nm, i in (('emi', 3), ('glo', 4)): z = me.attributes.new(nm, 'FLOAT', 'POINT'); z.data.foreach_set('value', (K[:, i] / 255).astype(np.float32))
    me.normals_split_custom_set(N.tolist()); me.materials.append(m); return me, P
for k in names:
    os_ = []; me, P = load(k); o = bpy.data.objects.new(k, me); s.collection.objects.link(o); os_.append(o)
    if base and k != 'block0': bm, _ = load(base); q = bpy.data.objects.new('b', bm); s.collection.objects.link(q); os_.append(q)
    lo, hi = P.min(0), P.max(0); d = Vector((-.3, -1, .34)).normalized(); ce = Vector((float(lo[0] + hi[0]) / 2, 0, float(lo[2] + hi[2]) / 2)); co.location = ce + d * 8; co.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); cam.ortho_scale = max(float(hi[0] - lo[0]) * 1.12, float(hi[2] - lo[2]) * 1.1, .8) + .05
    s.render.filepath = f'{out}/{k}.png'; bpy.ops.render.render(write_still=True); [bpy.data.objects.remove(o) for o in os_]
