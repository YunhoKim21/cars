// A lamp behind a clear cover, drawn on whatever faces the model has there. No mesh and no light of its own: the technique adds to a coated instance (instance.js).
//   cover     the smooth outer shell, z = c0 + c1 u + c2 v + c3 u² + c4 v² + c5 uv (m, out of the car) over the cluster: its reflection lies on top, whatever the faces below look like
//   inside    small pictures in the plane of the cluster (u from the outer end inwards, v upwards), at two depths behind the cover: light guides near it, the housing with its reflectors further back. They shift against
//             each other and against the rim as the eye moves. Pictures have smaller copies of themselves, so that from afar all this is the mean of itself (docs/renderer.md, law 3)
//   Layers a lamp, three: what shines (one lamp a channel); the housing's colour (its root) and how much of a mirror it is; slopes (rg), how much of a guide stands there (b)
//   A lamp of which the model has the inside already (kept) gets the cover, the shade of its depth and what shines; where a guide stands (b) the picture takes the place of the model's faces: round lenses, a strip of day lamps.
import * as THREE from 'three';
export const LAYERS = 3, WIDE = 256, HIGH = 128;
/** pictures: Uint8Array(WIDE x HIGH x 4 x layers) */
export function lensPictures(data, layers) {
  const t = new THREE.DataArrayTexture(data, WIDE, HIGH, layers); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; t.generateMipmaps = true; t.needsUpdate = true;
  t.onUpdate = () => { t.image.data = null; t.onUpdate = null; }; return t; // the card has it: 786 KB of every kind need not stay here too
}
/** lens: { pictures, roles: [2], runs, sunk, size: [[width, height, depth, kept] x 2], cover: [[6] x 2], shine: [[[r, g, b, by day, by night] x 4] x 2] } */
export function lensUniforms(l) {
  const V4 = a => new THREE.Vector4(...a), V3 = a => new THREE.Vector3(...a);
  return { lensMap: { value: l.pictures }, lensRole: { value: new THREE.Vector4(...l.roles, l.runs ? 1 : 0, l.sunk) }, lensSize: { value: l.size.map(V4) }, lensCover: { value: l.cover.flatMap(c => [V3(c.slice(0, 3)), V3(c.slice(3))]) },
    lensShine: { value: l.shine.flatMap(s => s.map(q => V4([q[0] * q[3], q[1] * q[3], q[2] * q[3], q[4] / Math.max(q[3], 1e-3)]))) } };
}
export const LENS_VERTEX = 'varying vec4 vCarX; varying vec3 vCarY;\n';
export const LENS_FRAME = `{ mat3 M=mat3(modelViewMatrix);
#ifdef USE_INSTANCING
  M=M*mat3(instanceMatrix);
#endif
  vCarX=vec4(normalize(M[0]),position.z); vCarY=normalize(M[1]); }`;
export const LENS = `
varying vec4 vCarX; varying vec3 vCarY;
uniform mediump sampler2DArray lensMap; uniform vec4 lensRole; /* roles of the front and the rear lamps; the indicator runs; m behind the cover where the front picture hangs */ uniform vec4 lensSize[2]; uniform vec3 lensCover[4]; uniform vec4 lensShine[8];
bool lensOn=false; vec3 lensN=vec3(0.,0.,1.),lensMirror=vec3(0.),lensBack=vec3(0.),lensLit=vec3(0.); float lensRough=.1;
/** levels: how far each of the four lamps of this cluster is on. run: how far a running indicator has got from the inner end outwards */
void lens(float role,vec2 at,vec4 levels,float run,vec3 view,vec3 rest,inout vec3 colour){
  int k=role==lensRole.x?0:1; vec4 size=lensSize[k]; vec3 a=lensCover[k*2],b=lensCover[k*2+1]; float side=at.x<0.?-1.:1.,u=10.-abs(at.x),v=at.y,out1=k==0?1.:-1.; lensOn=true;
  vec3 X=normalize(vCarX.xyz)*side,Y=normalize(vCarY),Z=normalize(cross(vCarX.xyz,vCarY))*out1; float cu=clamp(u,0.,1.),cv=clamp(v,0.,1.);
  vec3 n=normalize(vec3((a.y+2.*b.x*cu+b.z*cv)/size.x,-(a.z+2.*b.y*cv+b.z*cu)/size.y,1.)); // x outwards from the middle of the car, y up, z out of the car
  lensN=normalize(X*n.x+Y*n.y+Z*n.z); vec3 e=vec3(dot(view,X),dot(view,Y),dot(view,Z)); float facing=max(dot(e,n),.3);
  vec3 into=n-e/facing,T=normalize(vec3(-n.z,0.,n.x)); vec2 go=vec2(dot(into,T)*abs(T.x)/size.x,into.y/size.y)*size.z; // the way along the cover to what lies as deep as the housing
  bool own=size.w>.5&&k==0; float depth=own?dot(vec3(1.,cu,cv),a)+dot(b,vec3(cu*cu,cv*cv,cu*cv))-vCarX.w:0.; /* of the model's own face behind the cover: back along the ray to where the picture hangs, or the picture would tear along the walls of the housing */
  if(lensRole.w>0.) depth=max(depth,0.);
  vec2 near=vec2(u,v)+(own?vec2(-e.x/size.x,e.y/size.y)*clamp(depth-lensRole.w,-.12,.25)*n.z/max(dot(e,n),.25):go*.22),deep=vec2(u,v)+go; float layer=float(k*${LAYERS});
  vec4 g=texture(lensMap,vec3(near,layer+2.)),s=texture(lensMap,vec3(near,layer)),all=vec4(0.); float guide=g.b;
  bool lower=k==0&&v<-.45; vec3 made=colour; // lower: a lamp of its own down in the bumper
  if(size.w<.5&&!lower){ vec4 d=texture(lensMap,vec3(deep,layer+2.)),h=texture(lensMap,vec3(deep,layer+1.)),hg=texture(lensMap,vec3(near,layer+1.)); s=mix(texture(lensMap,vec3(deep,layer)),s,guide);
    vec2 slope=mix(d.rg,g.rg,guide)*2.-1.; vec4 c=mix(h,hg,guide); c.rgb*=c.rgb;
    vec2 w=smoothstep(vec2(-.08),vec2(.10),deep)*smoothstep(vec2(1.08),vec2(.90),deep); float shade=mix(.35+.65*w.x*w.y,1.,guide);
    vec3 m=normalize(n+T*slope.x*1.6+vec3(0.,slope.y*1.6,0.)); lensBack=normalize(X*m.x+Y*m.y+Z*m.z); lensMirror=c.rgb*c.a*shade; colour=c.rgb*(1.-c.a)*shade; }
  else { float shade=exp(-max(depth,0.)*13.); lensBack=rest; lensMirror=k==0?colour*.55*shade:vec3(0.); colour*=k==0?.12*shade:1.; lensRough=.16; float in1=max(made.r,max(made.g,made.b)); vec4 own4=k==1?vec4(vec2(min(1.,.04+2.4*max(0.,made.r-made.g))),vec2(min(1.,.06+1.7*in1))):vec4(min(1.,.45+in1)); s*=mix(own4,vec4(1.),guide);
    if(guide>.004&&!lower){ vec4 c=texture(lensMap,vec3(near,layer+1.)); c.rgb*=c.rgb; vec2 q=g.rg*2.-1.; vec3 m=normalize(n+T*q.x*1.6+vec3(0.,q.y*1.6,0.)); lensBack=normalize(mix(lensBack,X*m.x+Y*m.y+Z*m.z,guide)); lensMirror=mix(lensMirror,c.rgb*c.a,guide); colour=mix(colour,c.rgb*(1.-c.a),guide); lensRough=mix(.16,.06,guide); }
    if(lower) s=vec4(0.,0.,0.,size.w>1.5?.6:0.); }
  if(k==1&&v>1.35) s=vec4(0.,.8,0.,0.); // a brake lamp of its own, high up in the middle
  { float r=run<1.?smoothstep(1.-run-.08,1.-run,u):1.; if(k==1) s.b*=r; else s.a*=r; } // an indicator that runs outwards
  vec4 soft=textureLod(lensMap,vec3(clamp(deep,.05,.95),layer),4.5);
  for(int i=0;i<4;++i){ if(levels[i]<=0.) continue; vec4 q=lensShine[k*4+i]; float power=levels[i]*mix(1.,q.w,NIGHT),I=s[i]; vec3 c=q.rgb;
    lensLit+=power*(c*I+mix(c,vec3(max(c.r,c.b))*vec3(1.,.9,.7),.48)*I*I*I*.8 + c*soft[i]*mix(1.,.38,NIGHT)*(.02+.30*dot(colour+lensMirror,vec3(.5)))); }
  lensLit*=min(1.,6./max(max(lensLit.r,max(lensLit.g,lensLit.b)),1e-3)); } /* sky.js, PRINT: far above white the picture has so few steps left that hues are chance */
`;
