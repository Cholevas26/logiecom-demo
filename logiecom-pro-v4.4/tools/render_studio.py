"""Optional Blender 4.x offline Cycles renderer. Run with blender -b -t 4 -P tools/render_studio.py -- model.glb output.png [environment.hdr]."""
import bpy, sys, math
from mathutils import Vector
from pathlib import Path
args=sys.argv[sys.argv.index('--')+1:]
if len(args)<2: raise SystemExit('Usage: blender -b -P tools/render_studio.py -- model.glb output.png [environment.hdr]')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(Path(args[0]).resolve()))
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
if not meshes: raise ValueError('No meshes in GLB')
pts=[o.matrix_world@Vector(c) for o in meshes for c in o.bound_box]
lo=Vector(tuple(min(v[i] for v in pts) for i in range(3))); hi=Vector(tuple(max(v[i] for v in pts) for i in range(3))); center=(lo+hi)/2; size=max(hi-lo); size=max(size,1)
for mat in bpy.data.materials:
 if not mat.use_nodes: continue
 n=mat.node_tree.nodes; l=mat.node_tree.links; bs=next((x for x in n if x.type=='BSDF_PRINCIPLED'),None)
 if not bs: continue
 metallic=bs.inputs['Metallic'].default_value
 if metallic>.3:
  noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=160;noise.inputs['Detail'].default_value=2
  coord=n.new('ShaderNodeTexCoord');l.new(coord.outputs['Object'],noise.inputs['Vector']);bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.16;bump.inputs['Distance'].default_value=.004;l.new(noise.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],bs.inputs['Normal'])
bpy.ops.mesh.primitive_plane_add(size=size*12,location=(center.x,center.y,lo.z-.015));floor=bpy.context.object;floor.name='Studio floor';m=bpy.data.materials.new('Studio concrete');m.use_nodes=True;bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(.32,.34,.36,1);bs.inputs['Roughness'].default_value=.68;floor.data.materials.append(m)
scene=bpy.context.scene;scene.world=bpy.data.worlds.new('Studio world');scene.world.use_nodes=True;nodes=scene.world.node_tree.nodes;bg=nodes.get('Background');bg.inputs[0].default_value=(.42,.48,.58,1);bg.inputs[1].default_value=.35
if len(args)>2:
 env=nodes.new('ShaderNodeTexEnvironment');env.image=bpy.data.images.load(str(Path(args[2]).resolve()));scene.world.node_tree.links.new(env.outputs['Color'],bg.inputs['Color']);bg.inputs[1].default_value=.7
for name,pos,power,scale in [('Key',(0.55,-0.65,1.1),900,0.9),('Fill',(-.7,-.15,.7),450,1.1),('Rim',(.1,.75,1),700,.8)]:
 data=bpy.data.lights.new(name,'AREA');data.energy=power*size**2/9;data.shape='DISK';data.size=size*scale;obj=bpy.data.objects.new(name,data);scene.collection.objects.link(obj);obj.location=center+Vector(pos)*size;obj.rotation_euler=(center-obj.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('Studio camera');obj=bpy.data.objects.new('Studio camera',cam);scene.collection.objects.link(obj);obj.location=center+Vector((1.25,-1.7,1.0))*size;obj.rotation_euler=(center-obj.location).to_track_quat('-Z','Y').to_euler();cam.type='ORTHO';cam.ortho_scale=size*1.65;scene.camera=obj
scene.render.engine='CYCLES';scene.cycles.samples=64;scene.cycles.use_denoising=True;scene.render.resolution_x=2400;scene.render.resolution_y=1600;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.render.filepath=str(Path(args[1]).resolve());bpy.ops.render.render(write_still=True)
