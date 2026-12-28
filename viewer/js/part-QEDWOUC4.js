import{C as br,h as Zt,l as yt,v as xr,w as gr,x as wr}from"./part-ZFWIJCQE.js";import{a as V}from"./part-LJP432LP.js";import{a as wt,b as Qt,d as Wo,e as pr,f as vr,g as ve,h as yr,p as Er}from"./part-EY4H6OBZ.js";import{$d as Y,$f as dr,A as Xa,Aa as pt,Ac as Wt,Ad as Se,B as Te,C as Ya,D as Qa,Dc as Bo,Dd as Ge,Fa as Za,Fd as Uo,Ga as B,Gc as Io,Ha as ie,Hd as X,Pa as M,Pc as er,Qa as Ja,Sa as qo,Sd as We,Ua as vt,Xd as ar,ac as _o,ae as ze,ag as hr,de as L,ed as I,eg as Go,eh as Ae,fe as Vt,gd as R,gh as Ve,he as rr,hg as gt,ig as mr,ke as nr,lg as Yt,md as tr,mf as jt,n as ja,na as ne,nd as x,nf as cr,oa as Ut,oe as ir,of as Kt,pd as Ue,pe as sr,pf as Xt,q as Ka,qa as Ne,qd as No,sd as W,t as Ie,td as or,tf as ur,ud as pe,uf as fr,v as Nt,va as O,xd as xt,ya as Gt,ze as lr}from"./part-LBC2TK5V.js";import{a as qi}from"./part-AJJ3ULMT.js";var Rr={unit:.00017578125};var Tr=`vec3 ownLight=vec3(0.); vec3 rods(vec3 x){ const vec3 W=vec3(.2126,.7152,.0722); float cd=coneLight(),y=dot(x,W),m=clamp(.767+.1448*log(max(y*cd,1e-6)),0.,1.); vec3 own=min(ownLight,x); return cd>0.?own+mix(vec3(y-dot(own,W)),x-own,m*m):x; }
`;var Sr={sun:[-.4917,.743,.454],rot:.21388,gain:[.835187,.796111,.738311],skyCurve:[1,16,.3],sunE:[3.8205,3.6657,3.1102],skyUp:[.9941,1.1091,1.5218],sh:[[.5406,.6077,.8296],[.4857,.5419,.7436],[.1528,.1838,.2509],[-.1577,-.184,-.2413],[-.1671,-.1889,-.2495],[.1574,.1871,.2608],[-.0703,-.0604,-.0572],[-.0968,-.1129,-.1551],[-.0345,-.0284,-.0339]],hazeSun:[.5665,.6418,.7979],hazeAway:[.2347,.2547,.3261]},zr={sun:[-.3202,.9,.2957],rot:-.125964,gain:[2.031618,2.140138,2.135629],skyCurve:[1,4,.3],sunE:[0,0,0],skyUp:[3.5376,3.8327,4.3617],sh:[[1.7662,1.9019,2.1396],[1.7285,1.8727,2.1311],[-.0113,-.0122,-.0157],[-.1005,-.107,-.1243],[-.0695,-.0752,-.0989],[.0229,.0244,.0216],[-.1938,-.2212,-.2726],[-.0146,-.0136,-.0143],[-.3407,-.3856,-.4748]],hazeSun:[.7979,.8383,.9005],hazeAway:[.6834,.7249,.7924]};var _i=!globalThis.process?.versions?.node,je=Sr,Jt=1.05,Le={...je,skyUp:je.skyUp.map((e,t)=>t===1?e*Jt:e),sh:je.sh.map(e=>e.map((t,o)=>o===1?t*Jt:t)),sunE:je.sunE.map((e,t)=>t===1?e-je.skyUp[1]*(Jt-1)/je.sun[1]:e)},Fr=new URLSearchParams(globalThis.location?.search).get("weather")??(_i?"overcast":"clear"),Fe=Fr==="overcast",Xe=Fr==="cloud",H=Fe||Xe,Zl=e=>e>0||H,Mr=(e=>e?e==="live":!Fe)(new URLSearchParams(globalThis.location?.search).get("mirror")),Bi=[.86,.9,.97],Ii=e=>Bi.map(t=>e*t),kr=Ii(0);function Ni(){let e=[.4,.39,.36],t=[.84,.81,.75],o=[],a=[Math.sqrt(Math.PI),Math.sqrt(3*Math.PI)/2];gt.getBasisAt(new R(...Le.sun).normalize(),o);let n=Le.sh.map((l,s)=>l.map((c,u)=>{let f=s===0?1:s<4?.94:.83;return c*1.18+(a[s]||0)*e[u]+o[s]*f*t[u]})),r=new gt().fromArray(n.flat()).getIrradianceAt(new R(0,1,0),new R).toArray();return{...Le,sunE:kr,skyUp:r,sh:n}}var F=Xe?Ni():Fe?{...zr,sun:Le.sun,sunE:kr}:Le,Z=F,Vo=2e4,bt=3.912/Vo-135e-7,jo=new R(...Z.sun),se=e=>`vec3(${e.map(t=>t.toFixed(4)).join(",")})`,J=(...e)=>({...e,length:e.length}),Et=new L(new Uint8Array([120,150,190,255]),1,1);Et.colorSpace=_o;Et.needsUpdate=!0;var xe=Xe?J(Et,Et):J(Et),ge=new Float32Array(8);ge[4]=1;var eo={a:1.5,white:6,grey:.18,colour:1},Hr=(e,t,o)=>{let a=t**e,n=.18**e,i=(a-n/o)/(a-n);return{a:e,b:i,c:a-i*a}},{a:to,b:Ui,c:Gi}=Hr(eo.a,eo.white,eo.grey),Ar=Hr(...Z.skyCurve),Q=e=>e.toFixed(5),Lr=.18**to*(1/eo.grey-1),Rt=`
vec3 filmOf(vec3 x){ x=pow(max(x,vec3(0.)),vec3(${Q(to)})); return min(x/(${Q(Ui)}*x+${Q(Gi)}),vec3(1.)); }
vec3 keepOf(vec3 x){ x=pow(max(x,vec3(0.)),vec3(${Q(to)})); return x/(x+${Q(Lr)}); }
vec3 lightOf(vec3 y){ y=clamp(y,0.,.9993); return pow(${Q(Lr)}*y/(1.-y),vec3(${Q(1/to)})); }
vec3 skyOf(vec3 y){ y=min(y,vec3(.992)); return ${Q(Ar.c)}*y/(1.-${Q(Ar.b)}*y); }
vec3 encode(vec3 x){ return mix(x*12.92,1.055*pow(max(x,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),x)); }
vec3 decode(vec3 x){ return mix(x/12.92,pow((max(x,vec3(0.))+.055)/1.055,vec3(2.4)),step(vec3(.04045),x)); }
`,Ko=`uniform vec4 uView[2]; float exposed(){ return uView[1].x; } float coneLight(){ return uView[1].y; }
`,Wi=[.2126,.7152,.0722].reduce((e,t,o)=>e+t*(Z.skyUp[o]+Z.sunE[o]*Z.sun[1])/Math.PI,0),oo=`${Rt}
#define OUTDOORS (${(.18*Wi).toFixed(4)}*mix(1.,.026,NIGHT))
${Tr}vec3 stored(vec3 x){ return encode(keepOf(x*exposed())); }
vec3 finish(vec3 x){ return stored(rods(x)); }
`,Jl=`vec3 print(vec3 x){ vec3 y=min(x,vec3(12.)); float m=max(y.r,max(y.g,y.b)),own=1.-min(y.r,min(y.g,y.b))/max(m,1e-4); return encode(mix(filmOf(x),filmOf(vec3(m))*y/max(m,1e-4),smoothstep(1.,4.,m)*smoothstep(.75,.95,own))); }
`,Vi=3.912/6e4-135e-7,ji=[58e-7,135e-7,331e-7],Or=.93*bt,Ke=Fe?Z:Le,Ki=Ke.sh[0].map((e,t)=>e/(2*Math.sqrt(Math.PI))+[.13,.14,.11][t]*(Ke.sunE[t]*Ke.sun[1]+Ke.skyUp[t])/(2*Math.PI)),Xo=e=>ji.map((t,o)=>e(t,o)/(t+bt)),Xi=Xo((e,t)=>(e+Or)*Ki[t]),Yi=Xo((e,t)=>e*3/(16*Math.PI)*Ke.sunE[t]),Qi=Xo((e,t)=>Or*Ke.sunE[t]/(4*Math.PI)),ao=`
${H?"#define DIFFUSE_ONLY":""}
vec3 airOf(vec3 d){ float c=dot(normalize(d),${se(Z.sun)}),f=1.4624-1.36*c; // the light a ray ends in. The haze scatters by Henyey and Greenstein with g .68, that of the air of cities (Dubovik 2002)
  return mix(${se(Xi)}+${se(Yi)}*(1.+c*c)+${se(Qi)}*.5376/(f*sqrt(f)),vec3(.025,.021,.023),NIGHT); }
vec3 airDepth(float d){ return 1.-exp(-d*(vec3(5.8e-6,13.5e-6,33.1e-6)+${bt.toExponential(4)})); } // a day with SIGHT of sight (KAIST: 20 km): 3.912 / SIGHT in all, of which the air itself takes more blue than red
float airFall(float a,float b,float H){ float x=max(a,0.)/H,y=max(b,0.)/H; return abs(x-y)<1e-3?exp(-.5*(x+y)):(exp(-x)-exp(-y))/(y-x); } // mean density of a layer that thins as exp(-height/H), between two heights above the ground (1 on the ground)
vec3 airDepth(float d,float y0,float y1){ float g=45.,r=airFall(y0-g,y1-g,8000.),m=airFall(y0-g,y1-g,1200.); return 1.-exp(-d*(vec3(5.8e-6,13.5e-6,33.1e-6)*r+${bt.toExponential(4)}*m)); } // the same two parts with height: the air itself thins over 8 km, the haze over 1.2 km (Bruneton and Neyret 2008). Seen from above, the haze is thin; along the ground nothing changes
`,Yo=Le.skyUp.map((e,t)=>e/Z.skyUp[t]),Qo=`uniform sampler2D uPicture[${Xe?2:1}];
/* The sky is the farthest thing there is, and the same air lies in front of it as in front of a mountain: along a ray that leaves upwards the haze thins as exp(-height / 1.2 km),
   so its whole depth is haze x 1.2 km / sin(elevation). But the photograph was taken through air of its own. Its lowest degrees are the ground haze of that place alone, dim and pink
   (green .62 towards the sun, .25 beside, .21 away, .35 at ten degrees; airOf has .57, .35, .34 at 40 km of sight): there our air takes its place, all of it at one degree, none from seven on. Above, only the haze this day has more than that one is laid over it (until 2026-12-23 all of it was, a second time:
   grey clouds and a pale zenith). PHOTO: the sight on the day of the photograph, 60 km, a dry clear afternoon; read off how fast its clear sky darkens upwards, to about a third */
float skyAir(float y){ return 1.-smoothstep(.018,.125,y)*exp(-${((Fe?4e-6:Math.max(bt-Vi,4e-6))*1200).toFixed(4)}*exp(-max(cameraPosition.y-45.,0.)/1200.)/max(y,.004)); }
vec3 skyAt(vec3 d,float level){ float e=asin(clamp(d.y,-1.,1.)); vec2 u=vec2(atan(d.z,d.x)/6.2831853+${Q(Z.rot)},1.-(.5-max(e,.012)/3.14159265)/.53125); vec3 s=skyOf(textureLod(uPicture[0],u,${yt?`max(level-${yt}.,0.)`:"level"}).rgb)${Fe?"":`*vec3(1.,${Jt.toFixed(2)},1.)`}; // the light the photographed sky really had
  ${Xe?`
  vec3 sun=normalize(${se(Z.sun)}),east=normalize(cross(sun,vec3(0.,1.,0.)));
  float facing=dot(d,sun);
  if(facing>.86){
    vec2 p=vec2(dot(d,east),dot(d,cross(east,sun)))/(.54*facing);
    vec4 layer=textureLod(uPicture[1],clamp(p*.5+.5,0.,1.),max(0.,level-1.4));
    float halo=smoothstep(.86,.985,facing);
    s=mix(s,vec3(1.6,1.62,1.7),.24*halo);
    s=s*(1.-layer.a)+4.*layer.rgb;
  }`:""}
  s*=mix(vec3(1.),vec3(${[.02,.028,.052].map((e,t)=>(e*Yo[t]).toFixed(4)).join()}),NIGHT); return mix(s,airOf(d),skyAir(d.y)); }
`;async function ec(e,t){let o=`/cars/_/world/light/${Fe?"overcast":"sky"}.jpg`,a=await gr(o,"sky-up",{later:2,wrapT:Ut}),n=a??new tr(await createImageBitmap(await(await fetch(xr(o))).blob(),{colorSpaceConversion:"none",imageOrientation:"flipY"}));a||wr(Object.assign(n,{flipY:!1,colorSpace:_o,wrapS:ne,minFilter:Gt})),Xe&&(xe[1]=(await import("./part-LC4VXSUJ.js")).sunCloud(e)),n.source.dataReady&&(n.needsUpdate=!0,e.initTexture(n)),xe[0]=n,t()}var ro=new ze(new We().setAttribute("position",new X(new Float32Array([-1,-1,1,3,-1,1,-1,3,1]),3)),new jt({uniforms:{uPicture:{value:xe},uView:{value:ge}},depthWrite:!1,fog:!1,vertexShader:`varying vec3 d; void main(){ vec4 v=inverse(projectionMatrix)*vec4(position.xy,.5,1.); d=(vec4(v.xyz/v.w,0.)*viewMatrix).xyz;
#ifdef USE_REVERSED_DEPTH_BUFFER
 gl_Position=vec4(position.xy,0.,1.);
#else
 gl_Position=vec4(position.xy,1.,1.);
#endif
 }`,fragmentShader:`varying vec3 d; ${Ko}#define NIGHT uView[0].w
${oo}${ao}${Qo} void main(){ vec3 n=normalize(d); gl_FragColor=vec4(finish(skyAt(n,max(0.,log2(length(fwidth(n))*1304.)))),uView[0].x); }`}));ro.frustumCulled=!1;ro.renderOrder=1e6;ro.raycast=()=>{};ro.name="sky";var no="float rowOf(float p,float d,float w){ w=max(w,1e-4); float a=p+.5*(d+w),b=p+.5*(d-w); return clamp((floor(a)*d+min(fract(a),d)-floor(b)*d-min(fract(b),d))/w,0.,1.); }";var so=["paint","cloth","velvet","marble","vinyl","carpet","frp","steel","plate","grille","lens"],Cr=e=>so.includes(e)?"solid":e,Zo=()=>({uProbe:{value:null},uProbeAt:{value:new x},uProbeLo:{value:new x(0,0,0,6)},uProbeHi:{value:new x},uPrint:{value:null}}),io=e=>new Se(e);function Dr(e,t){let o=t.fin,a=e.userData.fin={uFA:{value:new x(...o.a||[0,0,0,0])},uFB:{value:new x(...o.b||[0,0,0,0])},uFC:{value:io(o.ink||"#ffffff")},uFD:{value:io(o.ink2||"#000000")},uCell:{value:new x(...o.cell||[0,0,1,1])},uFW:{value:new x(...o.w||[0,0,1,0])},uKind:{value:so.indexOf(o.k)},uSheen:{value:io(o.sheen||"#000000")}};if(o.scatter!==void 0){if(o.k!=="velvet")throw Error("scatter is of velvet, not of "+o.k);a.uFA.value.z=o.scatter}if(o.etched!==void 0){let n=["flower","ring"].indexOf(o.etched)+1;if(o.k!=="steel"||!n)throw Error("Unknown etching "+o.etched+" on "+o.k);a.uFA.value.set(a.uFA.value.x,o.pitch??.04,n,o.rough??2.2),a.uFB.value.x=o.matte??.6}if(o.lines){let n=o.lines;if(o.k!=="glass")throw Error("lines are printed on glass, not on "+o.k);a.uFA.value.set(a.uFA.value.x,n.every,n.share,n.thick??n.share),a.uFB.value.set(...n.plane??[0,0,.001],0),a.uFW.value.set(n.first??0,n.top,n.fade??.1,0)}return o.sheen&&(e.sheen=1,e.sheenColor=io(o.sheen),e.sheenRoughness=o.sheenR??.5),o.k==="print"&&(e.flatShading=!0,e.alphaToCoverage=!0),o.k==="shade"&&(Object.assign(e,{transparent:!0,depthWrite:!1,blending:Ie,blendEquation:Nt,blendSrc:Xa,blendDst:Ya,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),e.userData.glass=1,e.userData.order=1),a}var Zi=no+`
uniform samplerCube uProbe; uniform vec4 uProbeAt,uProbeLo,uProbeHi; uniform sampler2D uPrint; uniform vec4 uFA,uFB,uCell,uFW; uniform vec3 uFC,uFD,uSheen; uniform int uKind;
varying vec3 vVl,vRw0,vRw1,vRw2; float fpx=1e-3,fRough=1.,fMetal=1.,fProbe=0.,fShadeV=1.,fInk=0.; vec3 fBump=vec3(0.),fNl=vec3(0.,1.,0.);
float fh2(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float fn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(fh2(i),fh2(i+vec2(1,0)),f.x),mix(fh2(i+vec2(0,1)),fh2(i+vec2(1,1)),f.x),f.y); }
vec3 fw3(vec3 n){ vec3 w=pow(abs(n),vec3(4.)); return w/(w.x+w.y+w.z); }
/* dots of radius r on a grid of pitch p, every other row shifted by s of a pitch; a pixel wider than a third of the pitch sees their share instead */
float fDots(vec2 q,float p,float r,float s){ vec2 g=q/p; g.x+=s*mod(floor(g.y),2.); vec2 c=(fract(g)-.5)*p; float a=max(fpx*.6,1e-5); return mix(1.-smoothstep(r-a,r+a,length(c)),3.14159*r*r/(p*p),smoothstep(.3,.75,fpx/p)); }
/* the same dots strewn: k of the way from the even grid to places, sizes and gaps at random. As many of them, and the same mean */
float fStrewn(vec2 q,float p,float r,float k){ vec2 g=q/p,id=floor(g); float h=fh2(id+5.3); vec2 o=(vec2(fh2(id),fh2(id+3.1))-.5)*k*max(0.,1.-3.*r/p); r*=(1.+.8*k*(h-.5))/sqrt(1.+.0533*k*k); float a=max(fpx*.6,1e-5); return mix(1.-smoothstep(r-a,r+a,length((fract(g)-.5-o)*p)),3.14159*r*r/(p*p),smoothstep(.3,.75,fpx/p)); }
/* what is etched into steel, on shifted rows of pitch p: kind 1 flowers of five petals, 2 rings. 0 .. 1; far away its share */
float fEtched(vec2 q,float p,float kind){ vec2 g=q/p; g.x+=.5*mod(floor(g.y),2.); vec2 u=fract(g)-.5; float l=length(u),a=max(fpx*.6/p,1e-4),d=kind<1.5?l-.33*(.7+.3*abs(cos(2.5*atan(u.y,u.x+1e-6)))):abs(l-.27)-.055;
  float m=1.-smoothstep(-a,a,d); if(kind<1.5) m*=smoothstep(.05-a,.05+a,l); return mix(m,kind<1.5?.27:.187,smoothstep(.2,.5,fpx/p)); }
float fSeg(vec2 p,vec2 a,vec2 b){ vec2 pa=p-a,ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.)); }
/* little aeroplanes in cells of size c on shifted rows, each turned one of three ways (2025 cars: the moquette of the photographs, drawn anew) */
float fPlanes(vec2 q,float c,float big){ vec2 g=q/c; g.x+=.5*mod(floor(g.y),2.); vec2 id=floor(g),u=fract(g)-.5; float t=floor(fh2(id*1.37+.5)*3.)*2.0944+.5,cs=cos(t),sn=sin(t); u=vec2(cs*u.x-sn*u.y,sn*u.x+cs*u.y)/big;
  float d=min(fSeg(u,vec2(0.,-.36),vec2(0.,.37)),min(min(fSeg(u,vec2(-.33,-.07),vec2(0.,.13)),fSeg(u,vec2(.33,-.07),vec2(0.,.13))),min(fSeg(u,vec2(-.13,-.36),vec2(0.,-.27)),fSeg(u,vec2(.13,-.36),vec2(0.,-.27)))));
  float a=max(fpx*.6/c,1e-4); return mix(1.-smoothstep((big>1.?.030:.055)-a,(big>1.?.030:.055)+a,d),.2,smoothstep(.12,.3,fpx/c)); }
/* round flecks in cells of c: a share of the cells has one; the mean of a fleck's area is .16 of its cell */
float fFleck(vec2 q,float c,float share,float k){ vec2 g=q/c,id=floor(g); vec2 o=vec2(fh2(id+k),fh2(id+k+3.1))-.5; vec2 u=(fract(g)-.5-o*.5)*c; float r=c*.22*(.6+.8*fh2(id+k+7.)),a=max(fpx*.6,1e-5);
  return mix(step(fh2(id+k+11.),share)*(1.-smoothstep(r-a,r+a,length(u))),share*.16,smoothstep(.3,.75,fpx/c)); }
float fTurn=0.;
/* the surroundings along r from p, met at the room's box, from the picture taken at uProbeAt */
// Input is scene-linear radiance, before the stage applies its film curve.
// a: GGX alpha of the surface. The level is the one whose texel is as wide as what the pixel mirrors there: the lobe (2.57 a wide at half its height, narrower across a shallow ray: the root is the mean of
// both ways) and how far the ray turns within the pixel (a thin tube, a far edge), both carried to where the ray ends and seen from where the picture was taken. A texel is 2 / face wide in the middle of a side.
vec3 fProbeAt(vec3 p,vec3 r,float a){
  fTurn=min(max(length(dFdx(r)),length(dFdy(r))),2.);
  p=clamp(p,uProbeLo.xyz+.01,uProbeHi.xyz-.01);
  r=mix(r,vec3(1e-5),lessThan(abs(r),vec3(1e-5)));
  vec3 m=max((uProbeHi.xyz-p)/r,(uProbeLo.xyz-p)/r);
  float t=max(min(m.x,min(m.y,m.z)),0.);
  vec3 d=p+r*t-uProbeAt.xyz; vec2 w=vec2(2.57*a*sqrt(clamp(abs(dot(fNl,r)),.08,1.)),fTurn)*.5*exp2(uProbeLo.w)*t/max(length(d),.01);
  return (textureLod(uProbe,d,min(.5*log2(1.+dot(w,w)),uProbeLo.w)).rgb*PROBE_GAIN+PROBE_LAMPS)*PROBE_LEVEL;
}
`;function Pr(e,t,o,a,n=!1){Object.assign(e.uniforms,a,o.userData.fin);let i=e.vertexShader,r=e.fragmentShader;i=i.replace("#include <common>",`#include <common>
varying vec3 vVl,vRw0,vRw1,vRw2;`).replace("vW=(modelMatrix*wq).xyz;",`vW=(modelMatrix*wq).xyz; { mat3 R=mat3(modelMatrix);
      #ifdef USE_BATCHING
      R=R*mat3(batchingMatrix);
      #endif
      vRw0=R[0]; vRw1=R[1]; vRw2=R[2]; vVl=transpose(R)*(vW-cameraPosition); }`),r=r.replace("//finish",`#define PROBE_LEVEL ${n?"ROOM_LEVEL":"1."}
#define PROBE_GAIN ${n?"roomGain()":"1."}
#define PROBE_LAMPS ${n?"lampGloss(p,r,fNl,a,fTurn)":"0."}
`+Zi);let l={cloth:`{ vec3 w=fw3(n); float d=uFA.w<.5?w.x*fDots(q.zy,uFA.x,uFA.y,uFA.z)+w.y*fDots(q.xz,uFA.x,uFA.y,uFA.z)+w.z*fDots(q.xy,uFA.x,uFA.y,uFA.z):w.x*fPlanes(q.zy,uFA.x,uFA.w>1.5?1.45:1.)+w.y*fPlanes(q.xz,uFA.x,uFA.w>1.5?1.45:1.)+w.z*fPlanes(q.xy,uFA.x,uFA.w>1.5?1.45:1.);
      float pile=(fn2((w.x>.5?q.zy:w.y>.5?q.xz:q.xy)*vec2(260.,60.))-.5)*(1.-smoothstep(.0015,.006,fpx)); diffuseColor.rgb=mix(diffuseColor.rgb,uFC,d)*(1.+uFB.x*pile)*(1.+.06*(fn2(q.xy*5.3+q.z)-.5)); }`,velvet:`{ vec3 w=fw3(n); float d=w.x*fStrewn(q.zy,uFA.x,uFA.y,uFA.z)+w.y*fStrewn(q.xz,uFA.x,uFA.y,uFA.z)+w.z*fStrewn(q.xy,uFA.x,uFA.y,uFA.z);
      float up=smoothstep(.45,.75,n.y),u=(fract(mod(q.x-uFW.y,uFW.z)/uFW.x)-.5)*2.,v=mix((q.y-1.80)/.19,(abs(q.z)-1.10)/.17,up),h=fn2(vec2(q.x*7.+q.y*3.,(q.y+q.z)*6.)),s=fh2(vec2(floor(mod(q.x-uFW.y,uFW.z)/uFW.x)+9.*floor((q.x-uFW.y)/uFW.z),up*7.+sign(q.z)));
      float g=fn2(vec2(q.x*31.,(q.y+q.z)*6.)),t=v+.1,e=mix(sqrt(3.4*u*u*u*u+1.3*t*t*t*t),1.7*u*u+2.2*v*v,up);
      float rub=uFW.w*exp(-e*mix(e*1.25,1.25,up))*(.72+.34*h+.22*g)*mix(.65,1.,s)*mix(1.,.5,up);
      float pile=(fn2((up>.5?q.xz:q.xy)*vec2(240.,120.))-.5)*(1.-smoothstep(.0012,.005,fpx));
      diffuseColor.rgb=mix(mix(diffuseColor.rgb,uFD*mix(1.,.8,up),rub*.62),uFC,d*mix(.75,.5,rub))*(1.+uFB.x*pile)*(1.+.25*(fn2(q.xz*3.1+q.y*4.)-.5)); }`,marble:`{ vec2 p=q.xz; p.y+=.05*fn2(p*vec2(1.3,3.)); float far=smoothstep(.002,.012,fpx),a=fn2(vec2(p.x*13.,p.y*95.)+7.),b=fn2(vec2(p.x*41.,p.y*210.)+31.),c=fn2(p*vec2(1.9,3.7)+3.);
      float vein=smoothstep(.70,.82,a*.7+b*.3)*smoothstep(.35,.8,c)*(1.-far*.6),pit=smoothstep(.70,.78,fn2(p*vec2(23.,70.)+11.))*.35*(1.-far);
      diffuseColor.rgb=mix(mix(diffuseColor.rgb*(1.+.07*(fn2(p*vec2(1.7,4.))-.5)),uFC,mix(vein,.03,far)*uFA.z),uFD,pit*uFA.w);
      vec2 g=vec2(abs(fract(q.x/uFA.x)-.5)*uFA.x,abs(abs(q.z)-uFA.y)); g.x=uFA.x*.5-g.x; float e=max(fpx*.7,.0008),joint=max(1.-smoothstep(.0008,.0008+e,g.x),1.-smoothstep(.0008,.0008+e,g.y))*min(1.,.0016/e); diffuseColor.rgb*=1.-.45*joint;
      fRough=mix(.94,1.06,fn2(p*vec2(23.,31.)+3.)); }`,vinyl:`{ vec2 p=q.xz; float L=fFleck(p,uFA.x,uFA.y,1.),D=fFleck(p,uFA.x*.8,uFA.z,17.); diffuseColor.rgb=mix(mix(diffuseColor.rgb*(1.+uFA.w*(fn2(p*2.1)-.5)),uFC,L),uFD,D*(1.-L));
      fRough=mix(.94,1.06,fn2(p*27.+3.))*mix(uFB.x,1.,smoothstep(.25,.75,abs(q.z))); }`,carpet:"{ vec2 p=q.xz; float a=1.-smoothstep(.002,.008,fpx); diffuseColor.rgb*=1.+uFA.x*((fn2(p*420.)-.5)*a+.5*(fn2(p*37.)-.5)); fRough=1.; }",frp:"{ diffuseColor.rgb*=1.+.025*(fn2(q.xy*1.3+q.z*.7)-.5); float a=(1.-smoothstep(.0008,.003,fpx))*uFA.x; vec3 e=vec3(fn2(q.zy*190.+q.x*31.),fn2(q.xz*190.+q.y*31.),fn2(q.xy*190.+q.z*31.))-.5; fBump=(e-n*dot(e,n))*a; /* orange peel: small waves of the gel coat, along the surface */ }",steel:`{ vec3 a=abs(n); vec3 ax=a.x<a.y&&a.x<a.z?vec3(1.,0.,0.):a.y<a.z?vec3(0.,1.,0.):vec3(0.,0.,1.); /* the long axis of a bar: the one the normal turns away from */ vec3 c=q*mix(vec3(900.),vec3(3.),ax);
      float h=fn2(c.xy+c.z*1.7)*.6+fn2(c.yz*2.3+c.x)*.4,o=1.-smoothstep(.0006,.004,fpx); fRough=1.+uFA.x*(h-.5)*2.*o; diffuseColor.rgb*=1.+.08*(h-.5)*o;
      if(uFA.z>.5){ vec2 e=a.x>a.y&&a.x>a.z?q.zy:a.y>a.z?q.xz:q.xy; float k=fEtched(e,uFA.y,uFA.z); fRough*=mix(1.,uFA.w,k); fMetal=1.-uFB.x*k; } /* etching takes the polish away and leaves the metal's colour: what is no longer mirrored is scattered in that colour */ }`,paint:"{ diffuseColor.rgb*=1.+.02*(fn2(q.xy*2.7+q.z)-.5); }",plate:`{ vec2 p=q.xz/uFA.x,id=floor(p),u=fract(p)-.5; float t=mod(id.x+id.y,2.)<.5?.7854:-.7854; u=vec2(cos(t)*u.x-sin(t)*u.y,sin(t)*u.x+cos(t)*u.y); float d=fSeg(u,vec2(-.28,0.),vec2(.28,0.)),a=max(fpx/uFA.x*.6,1e-4),r=mix(1.-smoothstep(.1-a,.1+a,d),.12,smoothstep(.15,.4,fpx/uFA.x));
      diffuseColor.rgb*=mix(.88,1.18,r); fRough=mix(1.,.6,r); }`,grille:"{ vec3 w=fw3(n); float d=w.x*fDots(q.zy,uFA.x,uFA.y,.5)+w.y*fDots(q.xz,uFA.x,uFA.y,.5)+w.z*fDots(q.xy,uFA.x,uFA.y,.5); diffuseColor.rgb=mix(diffuseColor.rgb,uFC,d); }",print:"{ vec2 uv=clamp(vO.xy/vO.z*(1.+uFA.xy)+.5,0.,1.); /* uFA.xy: how much wider and higher the surface is than the picture on it, 0 as long as nothing is told; what is left over is the colour of the picture's edge */ vec4 t=texture(uPrint,mix(uCell.xy,uCell.zw,uv)); diffuseColor*=t; totalEmissiveRadiance*=t.rgb; cover(diffuseColor.a,.5); /* the clear parts of a picture: without this every print stood on a pale plate (light.js writes what is covered, not alpha) */ }",shade:"{ fShadeV=clamp(vO.x/vO.z,0.,1.); /* the share of light the seat above leaves to the floor, worked out for every point of the grid (bits.js shadeUnder) */ }",glass:`if(uFA.y>0.){ float z=abs(q.z),w=length(vec2(dFdx(q.z),dFdy(q.z))),e=max(fpx*.6/uFB.z,1e-4); vec2 u=(vec2(z,q.y)-uFB.xy)/uFB.z; u.x=abs(u.x);
      float d=min(min(fSeg(u,vec2(0.,-.36),vec2(0.,.37))-.052,fSeg(u,vec2(0.,.10),vec2(.36,-.13))-mix(.075,.03,clamp(u.x/.36,0.,1.))),fSeg(u,vec2(0.,-.28),vec2(.15,-.38))-.032);
      fInk=rowOf((z-uFW.x)/uFA.y,mix(uFA.z,uFA.w,1.-smoothstep(-e,e,d)),w/uFA.y)*smoothstep(uFW.y,uFW.y-uFW.z,q.y); float k=mix(diffuseColor.a*GLASS_HAZE,1.,fInk); diffuseColor.rgb=mix(diffuseColor.rgb,uFC,fInk/max(k,1e-5)); /* its share of what the pane scatters, k below */ }`,pane:""},s=t==="solid"?so.map((c,u)=>l[c]&&`if(uKind==${u}) ${l[c]}`).filter(Boolean).join(`
    else `):l[t];if(typeof s!="string")throw Error("Unknown inlay "+t);r=r.replace("#include <color_fragment>",`#include <color_fragment>
      fpx=max(length(dFdx(vL)),length(dFdy(vL))); { vec3 q=vL,n=normalize(vO); ${s} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor*fRough,.03,1.);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor*=fMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { mat3 R=mat3(vRw0,vRw1,vRw2); if(dot(fBump,fBump)>0.) normal=normalize(normal+(viewMatrix*vec4(R*fBump,0.)).xyz); fNl=normalize(transpose(R)*inverseTransformDirection(normal,viewMatrix)); }`).replace("#include <lights_fragment_end>",`#if defined( RE_IndirectSpecular )
      if(uProbeAt.w>0.){ radiance=fProbeAt(vL,reflect(normalize(vVl),fNl),material.roughness*material.roughness); fProbe=1.; ${n?"roomLit(vL,fNl); radiance*=min(1.,fRoomMean*2.2);":""} }
      #endif
      #include <lights_fragment_end>`).replaceAll("roomLight(vL,normalize(vO)*faceDirection)","roomLight(vL,fNl)"),t==="solid"&&(r=r.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 if(uKind==${so.indexOf("lens")}) totalEmissiveRadiance*=uFA.y*mix(uFA.x,1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),.7))*(.93+.07*fn2(vL.xz*vec2(1.3,9.)))`+(n?"*mix(1.,lampEnds(vL.x,0.),.55)*lampAcross(abs(vL.z))*mix(vec3(1.02,1.,.93),vec3(.95,.99,1.05),fh2(vec2(floor((vL.x-uLampX.x)/uLampX.z),sign(vL.z))))":"")+";")),t==="pane"&&(r=r.replace("#include <opaque_fragment>","{ vec3 V=normalize(vVl); float c=clamp(-dot(V,fNl),0.,1.),F=uFA.x+(1.-uFA.x)*pow(1.-c,5.); gl_FragColor=uProbeAt.w>0.?vec4(F*fProbeAt(vL,reflect(V,fNl),0.),F):vec4(0.); }")),t==="glass"&&(r=r.replace("#include <opaque_fragment>",`if(uProbeAt.w>0.){ vec3 V=normalize(vVl); float c=clamp(-dot(V,fNl),0.,1.),F=uFA.x+(1.-uFA.x)*pow(1.-c,5.),a=mix(diffuseColor.a,1.,fInk); vec3 body=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
      gl_FragColor=vec4(F*fProbeAt(vL,reflect(V,fNl),material.roughness*material.roughness)+(1.-F)*mix(diffuseColor.a*GLASS_HAZE,1.,fInk)*body,F+(1.-F)*a); } else {
      outgoingLight-=totalDiffuse*(1.-mix(diffuseColor.a*GLASS_HAZE,1.,fInk)); diffuseColor.a=mix(diffuseColor.a,1.,fInk);
      #include <opaque_fragment>
      }`)),(t==="pane"||t==="glass")&&(r=r.replace("#include <tonemapping_fragment>",`if(uProbeAt.w>0.&&abs(vL.z-vVl.z)>max(abs(uProbeLo.z),abs(uProbeHi.z))+.1) gl_FragColor.rgb*=.3; /* what a train's tinted window lets through */
#include <tonemapping_fragment>`)),t==="shade"&&(r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor=vec4(vec3(fShadeV),1.);`)),e.vertexShader=i,e.fragmentShader=r}var Jo="float placeFall(vec3 to,vec3 n){ float l=length(to),r=min(1.,l),q=.5+.5*dot(to,n)/max(l,1e-4),e=1.+2.*r,a=(1.-r)/(1.+r); return a+(1.-a)*(e+1.)*pow(max(q,0.),e); }";var ic=Object.freeze({tone:[0,0,0],to:[0,0,0],share:0});var sc=`
${Jo}
uniform vec4 uPlace; uniform vec3 uPlaceTo;
#ifdef PLACED_COPIES
varying vec4 vPlace; varying vec3 vPlaceTo;
#define PLACE vPlace
#define PLACE_TO vPlaceTo
#else
#define PLACE uPlace
#define PLACE_TO uPlaceTo
#endif
vec3 placedLight(PhysicalMaterial m,vec3 n,vec3 eye,vec3 own){ vec3 world=normalize((vec4(n,0.)*viewMatrix).xyz); float l=length(PLACE_TO),facing=saturate(dot(n,eye));
  vec3 white=PLACE.rgb*placeFall(PLACE_TO,world),f0=m.specularColorBlended;
  // what it mirrors: the room, a third as bright as a white surface in it (as lamp-field.js), and the side the light comes from
  vec3 seen=(f0+(max(vec3(1.-m.roughness),f0)-f0)*pow(1.-facing,5.))*m.specularF90*PLACE.rgb*.33;
  if(l>.01){ vec3 L=normalize((viewMatrix*vec4(PLACE_TO/l,0.)).xyz); m.roughness=max(m.roughness,.3); seen+=12.566*min(l,1.)*PLACE.rgb*saturate(dot(n,L))*BRDF_GGX(L,eye,n,m); }
  return own+m.diffuseContribution*white+seen; }
`;var $r=1e5,qr=new x(0,0,-$r,3),Ji=new x(0,0,$r,3),es=6,ea=[1.1,-.32,.316],ta=30;var oa=`
float mouthOut(vec4 v,vec3 p) { return dot(v.xyz,vec3(p.xz,1.)); }
float mouthLeft(float u) { return u>${ta}.?0.:1./(1.+u*(${ea[0]}+u*(${ea[1]}+u*${ea[2]}))); }
float roomDay(vec4 a,vec4 b,vec3 p) { vec2 u=max(-vec2(mouthOut(a,p)/a.w,mouthOut(b,p)/b.w),0.),k=.25+.75*exp(-1.5*u); return max(mouthLeft(u.x)*k.x,mouthLeft(u.y)*k.y); }`,_r=`
uniform vec3 uOpenSky;
${oa}
float fieldDay(vec3 p) { return clamp(.5+max(mouthOut(uDay[0],p),mouthOut(uDay[1],p))/${es}.,0.,1.); } // 0 under ground .. 1 under the sky
// what comes in at a mouth: on a white surface at p facing n, and what a smooth one (roughness squared a; 0: none) mirrors of the bright opening along r
void mouthLight(vec4 v,vec3 p,vec3 n,vec3 r,float a,inout float white,inout float shine) {
  float u=-mouthOut(v,p)/v.w; if (u>${ta}.||u<-${ta}.) return; u=max(u,0.);
  float c=dot(n.xz,v.xy),left=mouthLeft(u),straight=.54+.38/(1.+.9*u*u); // the rest has been thrown on by the walls and comes from all sides
  // a floor and a wall see the opening from its rim, a face turned to it sees all of it, one turned away nothing. Its upper half is sky, the lower one ground
  white+=.5*left*(straight*((1.-abs(c))*(.72+.38*n.y)+max(c,0.)*(1.44+.54*u))+1.-straight);
  float to=dot(r.xz,v.xy); if (a<=0.||to<=0.) return;
  float aside=u*sqrt(max(1.-to*to,0.))/to; shine+=.6*(1.-a)*step(.001,u)*(1.-smoothstep(.45,.45+1.1*a+.35,aside));
}
void fieldSky(vec3 p,vec3 n,vec3 r,float a,out vec3 white,out vec3 shine) { float w=0.,s=0.; mouthLight(uDay[0],p,n,r,a,w,s); mouthLight(uDay[1],p,n,r,a,w,s); white=w*uOpenSky; shine=s*uOpenSky; }
`;var Br=`${Jo}
uniform highp sampler3D uRoom; uniform float uRoomLevel; uniform vec4 uRoomLo; uniform vec3 uRoomSpan,uRoomN; float fRoomMean=1.; vec3 fRoomTint=vec3(1.);
#ifdef ROOM_TWO
uniform highp sampler3D uRoomBright; uniform vec4 uRoomBrightN; uniform vec4 uRoomSun; uniform vec4 uRoomDay[2];
#ifndef FIELD_SKY
${oa}
#endif
#endif
/* irradiance / pi at p facing n: Geomerics' reading of the mean radiance R0 and the vector R1 / R0. The place is moved off the surface by half a probe, so that probes behind a wall do not count */
float roomLit(vec3 p,vec3 n){ vec3 s=clamp((p+n*.045-uRoomLo.xyz)/uRoomSpan,0.,1.),g=(s*(uRoomN-1.)+.5)/uRoomN; float R=0.; vec3 v=vec3(0.);
#ifdef ROOM_TWO
  float day=roomDay(uRoomDay[0],uRoomDay[1],vW); /* wholly in the tunnel or wholly in the day one set is read. The means are added, and the vectors with their means as weights: what a grid baked with both lights would hold */
  if(day<1.){ vec4 t=textureLod(uRoom,g,0.); R=t.r*t.r*uRoomLo.w*(1.-day); v=R*(t.gba*2.-1.); }
  if(day>0.){ vec4 t=textureLod(uRoomBright,(s*(uRoomBrightN.xyz-1.)+.5)/uRoomBrightN.xyz,0.); float B=t.r*t.r*uRoomSun.w*day; v+=B*(t.gba*2.-1.); R+=B; fRoomTint=mix(vec3(1.),uRoomSun.rgb,B/max(R,1e-6)); }
  v/=max(R,1e-6);
#else
  vec4 t=texture(uRoom,g); R=t.r*t.r*uRoomLo.w; v=t.gba*2.-1.;
#endif
  fRoomMean=R; return R*placeFall(v,n); }
/* the picture was taken by the light of the lamps; by day the room it shows is brighter, by one factor for the whole room (daylit below). The windows themselves are not in it */
vec3 roomGain(){
#ifdef ROOM_TWO
  float day=roomDay(uRoomDay[0],uRoomDay[1],vW); return mix(vec3(1.),uRoomBrightN.w*uRoomSun.rgb,day);
#else
  return vec3(1.);
#endif
}
/* the lamps: a strip of covers on each side, inner edge uLampZ.xy and outer edge uLampZ.zw as (z, y), from x to y of uLampX, each uLampX.z long, uLampX.w bright. A cover is darker towards its ends and, the tubes standing in its middle, towards its edges */
uniform vec4 uLampZ,uLampX;
float lampEnds(float x,float blur){ float u=fract((x-uLampX.x)/uLampX.z); return mix(mix(.12,1.,smoothstep(0.,.17,min(u,1.-u)*uLampX.z)),.9,smoothstep(.1,.6,blur)); }
float lampAcross(float z){ float v=abs(2.*(z-uLampZ.x)/(uLampZ.z-uLampZ.x)-1.); return 1.-.55*v*v*v; }
float lampBand(float v,float a,float b,float w){ return smoothstep(a-w,a+w,v)-smoothstep(b-w,b+w,v); }
/* what a mirror at p sees of them along r: where the ray meets the strip, its edges softened by the width of the reflected lobe there (a: GGX alpha). At a shallow angle to the surface (n) the lobe
   is drawn out along the ray and narrow across it. The picture of the room holds no lamps, so they are sharp and in their right place wherever one stands */
float lampsAt(vec3 p,vec3 r,vec3 n,float a){ float sum=0.,up=clamp(abs(dot(n,r)),.08,1.),m=(uLampZ.w-uLampZ.y)/(uLampZ.z-uLampZ.x); vec2 d=abs(r.xz)/max(length(r.xz),1e-4);
  for(int i=0;i<2;i++){ float s=float(i)*2.-1.,z=p.z*s,den=r.y-m*r.z*s; if(den<.015) continue; float t=(uLampZ.y+m*(z-uLampZ.x)-p.y)/den; if(t<.01) continue;
    float l=2.*a*t,x=p.x+r.x*t,wx=.004+length(vec2(d.x/up,d.y*up))*l,wz=.004+length(vec2(d.y/up,d.x*up))*l; z+=r.z*s*t; sum+=.65*(.35*lampBand(z,uLampZ.x,uLampZ.z,wz)+lampBand(z,uLampZ.x+.045,uLampZ.z-.045,wz+.02))*lampBand(x,uLampX.x,uLampX.y,wx)*lampEnds(x,wx); }
  return sum*uLampX.w; }
/* a waxed floor or a gel coat mirrors in two lobes, a clear one and a haze around it (Barla et al. 2018): so does the long tail of GGX, which the strip's soft edge leaves out.
   turn: how far r turns within the pixel, a lobe of its own (lampsAt softens by 2 a to each side) */
float lampGloss(vec3 p,vec3 r,vec3 n,float a,float turn){ vec2 w=sqrt(vec2(a*.55,min(1.,a*2.4))*vec2(a*.55,min(1.,a*2.4))+turn*turn/16.); return .62*lampsAt(p,r,n,w.x)+.38*lampsAt(p,r,n,w.y); }
`;var Tt=3.6/Math.PI;var Ir=`
const float TUBE_REACH=${60 .toFixed(1)};
void tubeLight(vec4 P,vec4 A,vec4 F,vec3 p,vec3 n,inout float e) {
  vec3 L=P.xyz-p; float t=dot(L,A.xyz),off=max(0.,abs(t)-A.w); vec3 Q=L-t*A.xyz;
  float q2=dot(Q,Q),near=sqrt(q2+off*off);
  if (near>TUBE_REACH) return;
  float fade=smoothstep(TUBE_REACH,TUBE_REACH*.75,near),r2=max(q2,.0025),a=t-A.w,b=t+A.w,c=dot(n,A.xyz),d=dot(n,Q);
  if (c>1e-4) a=max(a,-d/c); else if (c<-1e-4) b=min(b,-d/c); // only the part in front of the surface
  float qa=inversesqrt(r2+a*a),qb=inversesqrt(r2+b*b),r=sqrt(r2),g=a<b?${.1.toFixed(4)}*(d/r2*(b*qb-a*qa)+c*(qa-qb))+${Tt.toFixed(4)}*(d/(2.*r2)*(r*(b*qb*qb-a*qa*qa)+atan(r*(b-a),r2+a*b))+c*r*.5*(qa*qa-qb*qb)):0.;
  e+=fade*(F.w*exp(-near/${10 .toFixed(1)})+P.w*(${.25}+${.75}*max(0.,-dot(Q,F.xyz)*inversesqrt(r2)))*max(0.,g));
}`;var lo=[1.4,2.8],ra=[3,6],Nr=1.5,Ur=12,Gr=60;var wc=128;var jr=`
uniform mediump sampler3D uBaked;
vec3 bakedLight(vec4 B,vec4 D,vec4 H,vec3 p,vec3 n) {
  vec3 q=p-B.xyz,size=vec3(textureSize(uBaked,0)); q=vec3(dot(q.xz,D.xy),q.y,q.z*D.x-q.x*D.y); n=vec3(dot(n.xz,D.xy),n.y,n.z*D.x-n.x*D.y);
  vec3 at=vec3(clamp(q.xz/${Nr.toFixed(2)},vec2(0.),D.zw-1.),B.w+clamp(q.y/${Nr.toFixed(2)},0.,H.x-1.))+.5;
  vec4 a=texture(uBaked,at/size); at.z+=H.x; vec4 b=texture(uBaked,at/size);
  return vec3(dot(n*n,mix(b.xyz,a.xyz,step(0.,n))),b.w,
    smoothstep(${(Gr-Ur).toFixed(1)},${Gr.toFixed(1)},q.x+H.w)*(1.-smoothstep(H.y,H.y+${Ur.toFixed(1)},q.x+H.w)));
}`;var Ye=64,co;function ts(){if(co)return co;let e=new Uint8Array(Ye**3*4),t=625341585;for(let o=0;o<e.length;o++)t^=t<<13,t^=t>>>17,t^=t<<5,e[o]=t>>>24;return co=Object.assign(new W(e,Ye,Ye,Ye),{format:M,type:pt,minFilter:Gt,magFilter:O,generateMipmaps:!0,wrapS:ne,wrapT:ne,wrapR:ne,needsUpdate:!0}),co}var uo=e=>e?(e.grain?1:0)+(e.stain?2:0)+(e.dust?4:0)+(e.rib?8:0):0,j=e=>({uWear:{value:ts()},uWorn:{value:new x(e.grain??0,1/(Ye*(e.size??.003)),e.stain??0,e.dust??0)},...e.rib&&{uRib:{value:e.rib}}}),Me=(e=null)=>{let t=(o,a,n)=>e===null?`if (${a}>0.) {${n}}`:e&o?`{${n}}`:"";return`
uniform highp sampler3D uWear; uniform vec4 uWorn;${e&8?" uniform float uRib;":""}
float wearLevel(vec3 x,vec3 y) { return .5*log2(max(max(dot(x,x),dot(y,y)),1e-12))+${Math.log2(Ye).toFixed(1)}; }
vec4 wearAt(vec3 q,float level) { return textureLod(uWear,q,level); }
void worn(inout vec3 col,inout float rough,vec3 p,inout vec3 n) {
  vec3 X=dFdx(p),Y=dFdy(p); float metre=wearLevel(X,Y);
  ${e&8?`if (abs(n.y)<.5) { // upright folds: the flanks turn away and the bottoms get less light; folds finer than a pixel are read as their mean
    vec3 side=normalize(vec3(n.z,0.,-n.x)); float s=dot(p,side)/uRib,wide=fwidth(s),clear=1.-smoothstep(.09,.3,wide),t=fract(s)-.5;
    float deep=smoothstep(.12,.30,abs(t)),flank=sign(t)*smoothstep(.08,.16,abs(t))*(1.-smoothstep(.24,.32,abs(t)));
    n=normalize(n-side*flank*.45*clear); col*=mix(.93,mix(1.,.84,deep),clear);
    float sheet=abs(fract(s/72.)-.5)*72.; col*=1.-.55*smoothstep(.5+wide,.0,sheet)*min(1.,.5/max(wide,.001)); // where two sheets meet
  }`:""}
  ${t(1,"uWorn.x",` // two sizes of crystal, turned against each other so that the block is not seen to repeat; the dark ones are rarer and darker
    vec3 q=p*uWorn.y; float level=metre+log2(uWorn.y); vec4 a=wearAt(q,level),b=wearAt(vec3(.8*q.x-.6*q.z,q.y+.37,.6*q.x+.8*q.z)*.41,level-1.286);
    float g=(a.r-.5)+(b.g-.5)*1.1-1.5*(max(b.b-.72,0.)-.0392)+.5*(max(a.a-.8,0.)-.02);
    col*=max(.15,1.+uWorn.x*g); rough=clamp(rough*(1.+.35*uWorn.x*(b.a-.5)),.04,1.);
  `)}
  ${t(2,"uWorn.z",` // clouds, runs from above, blotches: the sizes of detailed.js
    const vec3 A=vec3(.16,.5,.5)/64.,B=vec3(2.1,.22,2.1)/64.;
    float a=wearAt(p*A+.13,wearLevel(X*A,Y*A)).r,b=wearAt(p*B+.41,wearLevel(X*B,Y*B)).g,c=wearAt(p*6./64.,metre-3.415).b;
    col*=mix(1.,.62+.46*a+.18*c-.26*smoothstep(.55,.95,b),uWorn.z);
  `)}
  ${t(4,"uWorn.w",`
    float d=wearAt(p*9./64.,metre-2.83).r*.5+wearAt(p*31./64.,metre-1.046).g*.5; col=mix(col,vec3(.30,.20,.125),clamp(.18+.55*d*max(n.y,0.),0.,1.)*uWorn.w);
  `)}
}
`};var os=(e,t,o)=>`vec2 one = fwidth( ${t} ) * vec2( textureSize( ${e}, 0 ) ); float soft = min( .5, .5 * max( one.x, one.y ) / ( 2. * ${o} ) ), ink = smoothstep( .5 - soft, .5 + soft, texture2D( ${e}, ${t} ).r );`,na={declare:`attribute vec2 word; varying vec2 vWord;
`,place:`
 vWord=word;`},Kr=`
varying vec2 vWord; uniform sampler2D uWords; uniform float uWordSpread; float inked() { ${os("uWords","vWord","uWordSpread")} return ink; }
`,Xr=({sheet:e,spread:t})=>({uWords:{value:e},uWordSpread:{value:t}});var fo=e=>({uDots:{value:new R(...e)}}),Qe={declare:`attribute vec2 cells; varying vec2 vCells;
`,place:`
 vCells=cells;`},ho=`
varying vec2 vCells; uniform vec3 uDots;
float dotted() {
  vec2 fine=fwidth(vCells)*uDots.xy; float wide=max(max(fine.x,fine.y),1e-6),cell=min(uDots.x,uDots.y);
  float near=clamp(.5-(length((fract(vCells)-.5)*uDots.xy)-uDots.z)/wide,0.,1.);
  return mix(near,3.14159*uDots.z*uDots.z/(uDots.x*uDots.y),smoothstep(.35,.9,wide/cell));
}
`;var mo=10,Yr=(e,t)=>({...j({}),uSheetA:{value:t[0]},uSheetB:{value:t[1]},uFace:{value:new x(e.layer,1/e.width,e.bump??1,e.tone??1)},uSoil:{value:new R(e.low??0,e.leak??0,e.rust??0)}}),ia={declare:`attribute vec4 lay; attribute vec2 way; varying vec4 vLay; varying vec2 vWay;
`,place:`
  vLay=lay; vWay=(mat3(modelMatrix)*vec3(way.x,0.,way.y)).xz; // what is baked in its own axes is laid along where it stands
  #ifdef USE_INSTANCING
  { vec3 d=mat3(instanceMatrix)*transformed; vLay.xyz+=vec3(dot(d.xz,way),d.y,dot(d.xz,vec2(-way.y,way.x))); }
  #endif`},Qr=`
varying vec4 vLay; varying vec2 vWay; uniform highp sampler2DArray uSheetA,uSheetB; uniform highp sampler3D uWear; uniform vec4 uFace; uniform vec3 uSoil;
float marks(vec3 p) { return texture(uWear,p/64.).r*.5+texture(uWear,p*2.3/64.+.31).g*.3+texture(uWear,p*5.1/64.+.67).b*.2; }
float lot(float k) { return fract(sin(k*12.9898)*43758.5453); }
void section(inout vec3 col,inout float rough,inout vec3 n) {
  vec3 t=normalize(vec3(vWay.x,0.,vWay.y)),r=vec3(-t.z,0.,t.x),up=vec3(0.,1.,0.),N=vec3(dot(n,t),n.y,dot(n,r)),P=vLay.xyz;
  vec3 w=N*N*N*N; w/=w.x+w.y+w.z;
  vec3 q=P*uFace.y,gx=dFdx(q),gy=dFdy(q),tone=vec3(0.),bump=vec3(0.); vec2 body=vec2(0.);
  if (w.z>.02) { vec3 uv=vec3(q.xy,uFace.x); tone+=w.z*textureGrad(uSheetA,uv,gx.xy,gy.xy).rgb; vec4 b=textureGrad(uSheetB,uv,gx.xy,gy.xy); body+=w.z*b.zw; b=b*2.-1.; bump+=w.z*(t*b.x+up*b.y); }
  if (w.y>.02) { // a floor is seen along its whole length: the tile is laid with a new shift every few steps and blended in between (Quilez, texture repetition), so no row of it can be followed
    float k=marks(vec3(q.x*.9,4.,q.z*.9))*14.,i=floor(k),f=smoothstep(.25,.75,k-i); vec2 s0=fract(sin(vec2(3.1,7.7)*i)*43.7),s1=fract(sin(vec2(3.1,7.7)*(i+1.))*43.7);
    vec3 u=vec3(q.xz+s0,uFace.x),v=vec3(q.xz+s1,uFace.x);
    tone+=w.y*mix(textureGrad(uSheetA,u,gx.xz,gy.xz).rgb,textureGrad(uSheetA,v,gx.xz,gy.xz).rgb,f);
    vec4 b=mix(textureGrad(uSheetB,u,gx.xz,gy.xz),textureGrad(uSheetB,v,gx.xz,gy.xz),f); body+=w.y*b.zw; b=b*2.-1.; bump+=w.y*(t*b.x+r*b.y); }
  if (w.x>.02) { vec3 uv=vec3(q.zy+.71,uFace.x); tone+=w.x*textureGrad(uSheetA,uv,gx.zy,gy.zy).rgb; vec4 b=textureGrad(uSheetB,uv,gx.zy,gy.zy); body+=w.x*b.zw; b=b*2.-1.; bump+=w.x*(r*b.x+up*b.y); }
  col*=mix(vec3(1.),tone/.2159,uFace.w)*mix(1.,body.y,.6*uFace.w);
  rough=clamp(rough*mix(.7,1.2,body.x),.05,1.);
  // the large marks: clouds a few metres wide, then what belongs to the wall and what belongs to the floor
  float cloud=marks(vec3(P.x*.35,P.y*.6,P.z*.6)),wall=1.-smoothstep(.35,.8,N.y),ground=1.-wall;
  col*=.72+.56*cloud;
  if (wall>.01) {
    float low=smoothstep(2.6,.6,P.y+2.4*(cloud-.5));
    col*=mix(vec3(1.),vec3(.50,.51,.48),uSoil.x*low*wall);
    if (uSoil.y>0.) {
      float k=P.x/${mo.toFixed(1)},id=floor(k+.5),far=abs(k-id)*${mo.toFixed(1)},side=sign(P.z),px=fwidth(P.x);
      float wander=marks(vec3(id*7.,P.y*1.3,side*9.)),wide=.10+.5*wander*wander+px,wet=lot(id+side*3.7);
      float run=marks(vec3(P.x*2.6,P.y*.16,side*17.)),streak=smoothstep(.50,.74,run)*smoothstep(.40,.62,marks(vec3(P.x*.21,P.y*.12,side*5.)))*smoothstep(.75,.3,abs(N.y)); // on the crown water drips, it does not run
      col*=1.+.16*(lot(floor(k)+.5)-.5); // every pour has its own tone
      col*=1.-uSoil.y*wall*min(1.,.45*streak+(.12+.5*wet)*exp(-far/wide)*.10/wide*2.);
      col=mix(col,vec3(.36,.35,.32),uSoil.y*wall*step(.72,wet)*.45*exp(-far/(wide*.6))*smoothstep(.42,.6,wander)); // lime where a seam has wept
    }
  }
  if (ground>.01) { // what a slab carries: soot drawn out along the line by the trains, a joint at every pour, now and then the edge of dried water
    float drawn=marks(vec3(P.x*.045,11.,P.z*1.9)),fine=marks(vec3(P.x*.16,23.,P.z*7.5)),k=P.x/${mo.toFixed(1)},far=abs(k-floor(k+.5))*${mo.toFixed(1)},px=fwidth(P.x);
    float pool=marks(vec3(P.x*.42,31.,P.z*.8)),edge=smoothstep(.035,.0,abs(pool-.62))*.16+smoothstep(.60,.66,pool)*.13;
    col*=mix(1.,(.30+1.0*drawn+.40*fine)*(1.+.10*(lot(floor(k))-.5))*(1.-edge)*(1.-.42*min(1.,.012/(.012+px))*smoothstep(.012+px,.004,far)),ground);
    rough=clamp(rough*mix(1.,1.12-.3*edge,ground),.05,1.);
  }
  if (uSoil.z>0.) {
    float d=abs(abs(P.z)-vLay.w),on=exp(-d*d/2.)*smoothstep(1.1,.2,P.y)*smoothstep(-.3,.5,N.y);
    col=mix(col,vec3(.145,.110,.078)*(.55+.9*cloud)*mix(vec3(1.),tone/.2159,.7),uSoil.z*on);
  }
  n=normalize(n+bump*uFace.z);
}
`;var po=8,as=.18,rs=4,Zr=1,Jr=.2;var sa=12,ns=({hole:e,foot:t,through:o=.8})=>{if(e.length!==4)throw Error(`a way down has a hole of four corners, not of ${e.length}`);let a=[0,1,2].map(f=>e.reduce((m,d)=>m+d[f],0)/4),n=(f,m)=>[(e[m][0]-e[f][0])/2,(e[m][2]-e[f][2])/2],i=[a[0]-t[0],a[2]-t[1]],[r,l]=[n(0,1),n(1,2)].sort((f,m)=>Math.abs(m[0]*i[0]+m[1]*i[1])/Math.hypot(...m)-Math.abs(f[0]*i[0]+f[1]*i[1])/Math.hypot(...f));r[0]*i[0]+r[1]*i[1]<0&&(r=r.map(f=>-f));let s=Math.hypot(...r),c=Math.hypot(...l),u=r.map(f=>f/s);return[...a,o,...u,s,c,-(i[0]*u[0]+i[1]*u[1]),0,0,0]};function en(e){if(e.length>po)throw Error(`${e.length} ways down, and a field knows ${po}`);let t=new Float32Array(sa*po);return e.forEach((o,a)=>t.set(ns(o),sa*a)),{list:t,n:e.length}}var tn=`
uniform vec4 uWell[${sa/4*po}]; uniform int uWells;
vec3 wellEdge(vec3 a,vec3 b) { float x=dot(a,b),y=abs(x),v=(.8543985+(.4965155+.0145206*y)*y)/(3.4175940+(4.1616724+y)*y); return cross(b,a)*(x>0.?v:.5*inversesqrt(max(1.-x*x,1e-7))-v); } // as three.js: the angle over its sine, over two pi
// of the hole with the corners P what lies before a surface that faces n
float wellBefore(vec3 P[4],vec3 n) {
  vec3 gone=vec3(0.),back=vec3(0.); float f=0.;
  for (int i=0;i<4;i++) {
    vec3 a=P[i],b=P[(i+1)&3]; float x=dot(a,n),y=dot(b,n); if (x<=0.&&y<=0.) continue;
    if (x<0.||y<0.) { vec3 q=normalize(x>y?x*b-y*a:y*a-x*b); if (x<0.) a=back=q; else b=gone=q; }
    f+=dot(wellEdge(a,b),n);
  }
  return max(0.,dot(gone,gone)*dot(back,back)>0.?f+dot(wellEdge(gone,back),n):f);
}
void wellLight(vec3 p,vec3 n,vec3 r,float a,inout float white,inout float shine) {
  for (int i=0;i<uWells;i++) {
    vec4 c=uWell[3*i],s=uWell[3*i+1]; float foot=uWell[3*i+2].x; vec2 d=p.xz-c.xz,q=vec2(dot(d,s.xy),d.y*s.x-d.x*s.y);
    if (q.x<=foot||q.x>s.z+${Zr.toFixed(1)}||abs(q.y)>s.w+${Zr.toFixed(1)}) continue;
    float h=max(c.y-p.y,${Jr}),k=c.w*smoothstep(foot,foot+${rs.toFixed(1)},q.x); if (c.y-p.y<${Jr}) q=clamp(q,-.9*s.zw,.9*s.zw);
    vec2 l=-s.zw-q,g=s.zw-q; vec3 P[4]=vec3[4](normalize(vec3(l.x,h,l.y)),normalize(vec3(g.x,h,l.y)),normalize(vec3(g.x,h,g.y)),normalize(vec3(l.x,h,g.y))),E=wellEdge(P[0],P[1])+wellEdge(P[1],P[2])+wellEdge(P[2],P[3])+wellEdge(P[3],P[0]);
    vec3 m=vec3(dot(n.xz,s.xy),n.y,n.z*s.x-n.x*s.y); float e=length(E),f=wellBefore(P,m); white+=k*(f+${as}*e*(1.-f));
    if (a>0.&&r.y>.01) { float t=h/r.y; vec2 at=abs(q+t*vec2(dot(r.xz,s.xy),r.z*s.x-r.x*s.y)),w=vec2(.1+(a+.1)*t),in_=1.-smoothstep(s.zw-w,s.zw+w,at); shine+=k*(1.-a)*in_.x*in_.y*mix(.35,1.,smoothstep(0.,.7,r.y)); } // low over the pavement stand walls and houses, the sky lies over them
  }
}
`;var is=e=>[1,3,5].reduce((t,o)=>{let a=parseInt(e.slice(o,o+2),16)/255;return t*256+Math.round(255*Math.sqrt(a<=.04045?a/12.92:((a+.055)/1.055)**2.4))},0),ss=({up:e=!1,at:t,every:o=20,gap:a=0,w:n=.017,color:i})=>{if(o>20||n>=1)throw Error("rules: every up to 20 m, w under 1 m");return[t,e?-o:o,Math.round(a*1e3)+n,is(i)]},on=({w:e,h:t=1e4,gap:o=.003,bond:a=0,tone:n=.05,joint:i=.55,at:r=[0,t===1e4?-5e3:0],turned:l=!1,round:s=!1,rules:c=[]})=>{if(c.length>2)throw Error("a finish has two rules at most");return[[e,t,o,a+l+2*s+4*c.length],[n,i,...l?[r[1],r[0]]:r],...c.map(ss)]},la={declare:`attribute vec4 lay; attribute vec2 way; varying vec3 vLay; varying vec2 vWay;
`,place:`
 vLay=lay.xyz; vWay=(mat3(modelMatrix)*vec3(way.x,0.,way.y)).xz;`},an=`
varying vec3 vLay; varying vec2 vWay;
${no}
vec2 slabLean=vec2(0.); // how far the slab here lies off the level: no floor is laid flatter than some 2 mm in a metre, and what is mirrored in it breaks at its joints
float apart(float n) { return smoothstep(1.,2.,n); } // shown() of light.js, which comes later in the program: n pixels to half a period
float lotOf(vec2 id) { vec3 q=fract(id.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
// the tone of the tile at x of a row, a pixel across its edge takes its share of the next
float toneAt(float x,float row,float wide) { float i=floor(x),f=x-i; return mix(lotOf(vec2(i,row)),lotOf(vec2(i+(f<.5?-1.:1.),row)),clamp(.5-min(f,1.-f)/wide,0.,.5)); }
void ruled(inout vec3 col,inout float rough,vec2 p,vec2 f,vec4 R) {
  float every=abs(R.y),gap=floor(R.z)*.001/every,w=fract(R.z)/every,x=((R.y<0.?p.y:p.x)-R.x)/every,wide=(R.y<0.?f.y:f.x)/every,c=rowOf(x-.5*gap,w,wide);
  if (gap>0.) c=min(1.,c+rowOf(x+.5*gap,w,wide));
  vec3 k=vec3(floor(R.w/65536.),floor(mod(R.w/256.,256.)),mod(R.w,256.))/255.; col=mix(col,k*k,c); rough=mix(rough,max(rough,.5),c);
}
void tiled(inout vec3 col,inout float rough,vec3 n,vec4 A,vec4 B,vec3 wide) {
  float kind=floor(A.w); A.w-=kind;
  vec3 at=vLay; vec2 q,f; if (mod(kind,4.)>1.5 && at.z<0.) at.xz=-at.xz;
  if (abs(n.y)>.5) { q=at.xz; f=wide.xz; if (mod(kind,2.)>.5) { q=q.yx; f=f.yx; } } else if (abs(dot(n.xz,vWay))>.7) { q=at.zy; f=wide.zy; } else { q=at.xy; f=wide.xy; }
  vec2 p=q,pixel=f; q=(q-B.zw)/A.xy; f=max(f/A.xy,1e-5); vec2 d=A.z/A.xy;
  float row=floor(q.y),y=q.y-row,x=q.x+A.w*mod(row,2.),up=rowOf(x,d.x,f.x);
  if (A.w>0.) up=mix(.5*(rowOf(q.x,d.x,f.x)+rowOf(q.x+A.w,d.x,f.x)),up,apart(.5/f.y)); // a pixel that sees several rows sees the joints of both kinds
  float joint=1.-(1.-up)*(1.-rowOf(q.y,d.y,f.y)),clear=apart(.5/max(f.x,f.y));
  if (clear>0.) { // tiles under two pixels are their mean tone
    float next=row+(y<.5?-1.:1.),over=clamp(.5-min(y,1.-y)/f.y,0.,.5),t=toneAt(x,row,f.x);
    if (over>0.) t=mix(t,toneAt(q.x+A.w*mod(next,2.),next,f.x),over);
    col*=1.+B.x*(2.*t-1.)*clear;
    vec2 one=vec2(floor(x),row); slabLean=(vec2(lotOf(one+17.),lotOf(one+41.))*2.-1.)*.002*clear;
  }
  col*=mix(1.,B.y,joint); rough=mix(rough,max(rough,.8),joint);
  if (kind>3.5) { ruled(col,rough,p,pixel,ruleOf(0)); if (kind>7.5) ruled(col,rough,p,pixel,ruleOf(1)); }
}
`;var ls=100;var cs=.065,rn=[.35,.03];var nn=`
uniform sampler2D uAbove; uniform vec4 uAboveAt[2],uAboveOf;
vec2 aboveMet(vec3 p,vec3 r) { return p.xz+r.xz*((uAboveOf.y-p.y)/max(r.y,.02)); }
bool aboveSeen(vec3 p,vec3 r,float a,vec2 at,float wide,out float seen) {
  seen=0.; if (a>=${cs}||r.y<=0.||p.y<uAboveOf.x-.2||p.y>uAboveOf.y) return false;
  // the lobe is half as strong 1.3 a to either side of the glance
  float t=(uAboveOf.y-p.y)/max(r.y,.02); vec3 q=vec3(at,1.); vec2 uv=vec2(dot(uAboveAt[0].xyz,q),dot(uAboveAt[1].xyz,q)),lod=log2(max(max(2.6*vec2(a,max(a,${rn[1]}))*t,wide)*uAboveOf.z,1.));
  vec2 b=textureLod(uAbove,uv,lod.x).rg,c=textureLod(uAbove,uv,lod.y).rg; vec2 l=vec2(b.r*b.r,c.r*c.r)*${ls.toFixed(1)}+vec2(b.g,c.g)*uAboveOf.w; seen=mix(l.x,l.y,${rn[0]}); return true;
}
`;var us=8;var fs=.2,ds=.06;var sn=`
uniform vec4 uPane[${2*us}]; uniform int uPanes;
float openAt(float up) { return mix(${fs},3./7.*(1.+2.*max(up,0.)),smoothstep(0.,1.,.5+up/${ds})); }
float windowSeen(vec3 p,vec3 r,float a,out float hid) {
  float seen=0.; hid=0.;
  for (int i=0;i<uPanes;i++) {
    vec4 c=uPane[2*i],w=uPane[2*i+1]; float to=dot(r.xz,w.xy); if (to<=.01) continue;
    vec3 d=p-c.xyz; float t=-dot(d.xz,w.xy)/to; if (t<=0.) continue;
    vec3 q=d+r*t; vec2 b=vec2(.02+1.3*a*t),in_=1.-smoothstep(w.zw-b,w.zw+b,abs(vec2(q.x*w.y-q.z*w.x,q.y))); float k=in_.x*in_.y; hid+=k; seen+=k*c.w;
  }
  hid=min(hid,1.); return seen*openAt(r.y);
}
`,ln=()=>({uPicture:{value:xe}}),cn=`
uniform sampler2D uPicture[${xe.length}]; vec3 skyOf(vec3 y); // of sky.js, which comes later in the program
// the sky as it is drawn (sky.js skyAt), without the air before it; as bright as the open is now (uOpenSky), by night too
vec3 skyThere(vec3 d) { return skyOf(textureLod(uPicture[0],vec2(atan(d.z,d.x)/6.2831853+${F.rot.toFixed(5)},1.-(.5-max(asin(clamp(d.y,-1.,1.)),.012)/3.14159265)/.53125),${Math.max(1-(yt||0),0).toFixed(1)}).rgb)*uOpenSky*vec3(${F.skyUp.map((e,t)=>(Math.PI/(e+F.sunE[t]*F.sun[1])).toFixed(4)).join()}); }
vec3 openMirror(vec3 r,vec3 f0,float facing) {
  float az=atan(r.z,r.x)*4.14,lot=lotOf(vec2(floor(az),3.)),low=1.-smoothstep(-.008,.008,r.y-.05-.2*lot*lot); // a house every 14 degrees, 3 to 14 degrees high
  vec3 seen=skyThere(normalize(vec3(r.x,max(r.y,.02),r.z))); if (low>0.) seen=mix(seen,uOpenSky*(r.y>0.?mix(.1,.24,lotOf(vec2(floor(az),9.))):.17),low);
  return (f0+(1.-f0)*pow(1.-facing,5.))*seen;
}
vec3 tinted(vec3 c,float through) { return through*mix(vec3(1.),c/max(dot(c,vec3(.2126,.7152,.0722)),1e-3),.1); }
`;var hs=4,un=1024;var ca=[6,8];var su=en([]);var St=`
// a lamp too bright for the picture keeps its colour instead of turning white in every channel (the picture holds nothing above 1)
vec3 heldGlow(vec3 e) { return e*min(1.,1.5/max(max(e.r,max(e.g,e.b)),1e-4)); }
uniform highp sampler2D uLampCells,uLampList; uniform vec4 uLampGrid; uniform vec3 uLampTint; uniform float uExposure,uUsed;
uniform vec4 uHeadAt,uHeadTo,uTailAt,uComing,uComingTo,uParted; uniform vec3 uTailTo; uniform vec4 uDay[2];
#define FIELD_SKY
${_r}
${tn}
${Ir}
${jr}
${nn}
${sn}
float hallDay=0.; // of the last place that was asked about: the day that comes in by the windows, as a share of a white sheet under the open sky
// highlight of a tube on a smooth surface: the point of the tube nearest to the mirrored ray, widened by the tube's length (Karis 2013)
// what it depends on besides the smoothness: x: how near the half angle is to the normal, squared (<0: not seen), y: the tube's length over its distance, z: the light
vec3 tubeSeen(vec4 P,vec4 A,vec3 p,vec3 n,vec3 r,float own,out vec3 L) {
  vec3 L0=P.xyz-A.xyz*A.w-p,D=A.xyz*2.*A.w; float rd=dot(r,D),dd=dot(D,D);
  float t=clamp((dot(r,L0)*rd-dot(L0,D))/max(dd-rd*rd,1e-4),0.,1.); L=L0+D*t; float d=length(L); L/=d;
  float nl=dot(n,L); if (nl<=0.||d>TUBE_REACH) return vec3(-1.,0.,0.);
  float nh=max(dot(n,normalize(L-reflect(r,n))),0.);
  return vec3(nh*nh,2.*own/(3.*d),P.w*2.*own/(d*d+.01)*nl*.25/3.14159*smoothstep(TUBE_REACH,TUBE_REACH*.75,d));
}
float tubeGloss(vec3 S,float a) { float a2=a*a,q=S.x*(a2-1.)+1.; return a2/(q*q)*(a/min(1.,a+S.y)); }
vec4 lampTexel(int k) { return texelFetch(uLampList,ivec2(k%${un},k/${un}),0); }
// the lamps alone. tubes: as a, for the tubes alone (0: they are mirrored in another way)
void fieldLamps(vec3 p,vec3 n,vec3 r,float tubes,float a,float ac,out vec3 white,out vec3 shine,out vec3 coat) {
  hallDay=0.; vec2 lux=vec2(0.),s=vec2(0.),c=vec2(0.); ivec2 cell=ivec2(floor((p.xz-uLampGrid.xy)/${hs.toFixed(1)}));
  if (all(greaterThanEqual(cell,ivec2(0)))&&all(lessThan(cell,ivec2(uLampGrid.zw)))) {
    vec4 list=texelFetch(uLampCells,cell,0); int from=int(list.x),told=int(list.y),rows=told&255,sum=rows+(told>>8&255),count=tubes>0.||ac>0.?sum+(told>>16):sum,hall=int(list.w)&255,kept=rows+(int(list.w)>>8); float held=0.;
    if (hall>0) { int g=3*(hall-1); vec4 G=lampTexel(g),W=lampTexel(g+1),H=lampTexel(g+2); vec3 all=bakedLight(G,W,H,p,n); lux+=all.x*vec2(all.y,1.-all.y); held=all.z; if (H.z>0.) hallDay=bakedLight(vec4(G.xyz,H.z),W,H,p,n).x; }
    // first the tubes of rows that are near, none of them where the point lies lower than that; then the single lamps, those first (up to kept) whose light the hall holds; then the rows as they are mirrored
    for (int i=p.y<list.z?rows:0;i<count;i++) {
      vec4 P=lampTexel(from+3*i),A=lampTexel(from+3*i+1);
      int k=A.w<0.?1:0; A.w=abs(A.w); // neutral white is marked by a minus
      // of a row's tubes most are only near the cell, not near the point: they are left before anything is worked out
      vec3 L=P.xyz-p; float t=dot(L,A.xyz),near=length(L-A.xyz*(i<sum?clamp(t,-A.w,A.w):t)),beside;
      if (i<rows?near>${lo[1].toFixed(1)}:i>=sum&&near>${ca[1].toFixed(1)}) continue;
      vec4 F=lampTexel(from+3*i+2);
      if (i<sum) {
        float e=0.; tubeLight(P,A,vec4(F.xyz,max(F.w,0.)),p,n,e);
        beside=i<rows?1.-smoothstep(${lo[0].toFixed(1)},${lo[1].toFixed(1)},near):i>=kept?1.:1.-held*smoothstep(${ra[0].toFixed(1)},${ra[1].toFixed(1)},near); lux[k]+=e*beside;
        if (i<rows) continue; // a single lamp is mirrored as far as it is summed: the hall's things do not mirror the tunnel's
      } else beside=1.-smoothstep(${ca[0].toFixed(1)},${ca[1].toFixed(1)},near);
      if (tubes<=0.&&ac<=0.) continue;
      vec3 to,S=tubeSeen(P,A,p,n,r,F.w<0.?-F.w:A.w,to); // of a row, the length of one of its tubes
      if (S.x<0.) continue;
      float ax=dot(to,A.xyz); beside*=S.z*(.25+.75*max(0.,-dot(to,F.xyz)))*(${.1.toFixed(4)}+${Tt.toFixed(4)}*sqrt(max(0.,1.-ax*ax)));
      if (tubes>0.) s[k]+=beside*tubeGloss(S,tubes);
      if (ac>0.) c[k]+=beside*tubeGloss(S,ac);
    }
  }
  vec3 beam=p-uHeadAt.xyz; float far=length(beam); beam/=max(far,1e-3);
  float off=acos(clamp(dot(beam,uHeadTo.xyz),-1.,1.));
  white=(lux.x*uLampTint+lux.y+uHeadAt.w*(1.-smoothstep(0.,uHeadTo.w,off))*max(0.,-dot(n,beam))/max(far*far,.25)*vec3(.93,.95,1.))/3.14159;
  vec3 behind=p-uTailAt.xyz; float d2=max(dot(behind,behind),.05); behind*=inversesqrt(d2);
  white.r+=uTailAt.w*max(0.,dot(behind,uTailTo))*max(0.,-dot(n,behind))/(d2*3.14159);
  shine=s.x*uLampTint+s.y; coat=c.x*uLampTint+c.y;
  if (uComing.w>0.) { // what comes towards the eye lies in every smooth thing between: the heads of the rails above all
    vec3 L=uComing.xyz-p; float d=max(length(L),.5); L/=d; float along=dot(-L,uComingTo.xyz),nl=dot(n,L);
    if (nl>0.&&along>0.) {
      vec4 g=smoothstep(uParted-6.,uParted,vec4(d*along)); float open=(1.-g.x*(1.-g.y))*(1.-g.z*(1.-g.w));
      float c2=max(along*along,1e-6),fall=1.+(1.-c2)/(c2*uComingTo.w*uComingTo.w); vec3 e=uComing.w/(fall*fall)*open*nl/(d*d)*vec3(1.,.95,.86); white+=e/3.14159;
      float nh=max(dot(n,normalize(L-reflect(r,n))),0.); nh*=nh;
      if (a>0.) { float a2=a*a,q=nh*(a2-1.)+1.; shine+=e*.25/3.14159*a2/(q*q); }
      if (ac>0.) { float a2=ac*ac,q=nh*(a2-1.)+1.; coat+=e*.25/3.14159*a2/(q*q); }
    }
  }
  white*=uUsed; shine*=uUsed; coat*=uUsed;
}
void fieldLamps(vec3 p,vec3 n,vec3 r,float a,float ac,out vec3 white,out vec3 shine,out vec3 coat) { fieldLamps(p,n,r,a,a,ac,white,shine,coat); }
// the lamps and the day. The light of the open is that of the scene already: what the callers multiply by is taken out of it, and the eye in the open does not see it darker
void fieldLight(vec3 p,vec3 n,vec3 r,float tubes,float a,float ac,out vec3 white,out vec3 shine,out vec3 coat) {
  fieldLamps(p,n,r,tubes,a,ac,white,shine,coat);
  vec3 day,bright; fieldSky(p,n,r,max(a,ac),day,bright); if (uWells>0) { float w=0.,s=0.; wellLight(p,n,r,max(a,ac),w,s); day+=w*uOpenSky; bright+=s*uOpenSky; } day+=hallDay*uOpenSky; white+=day/uExposure; bright/=uExposure; if (a>0.) shine+=bright; if (ac>0.) coat+=bright;
}
void fieldLight(vec3 p,vec3 n,vec3 r,float a,float ac,out vec3 white,out vec3 shine,out vec3 coat) { fieldLight(p,n,r,a,a,ac,white,shine,coat); }
// what a surface mirrors, f0 straight on: the tubes, and its surroundings, a third as bright as a white surface there (추정)
vec3 fieldMirror(vec3 white,vec3 shine,vec3 f0,float a,float facing) {
  return (f0+(max(vec3(1.-sqrt(a)),f0)-f0)*pow(1.-facing,5.))*(white*.33+shine);
}
`,ms=`
varying float vSide; uniform vec3 uHall,uHallTones;
vec3 paneMirror(vec3 p,vec3 n,vec3 eye,vec3 white,vec3 shine) {
  vec3 r=reflect(eye,n),room=white*.06;
  if (vSide>0.) {
    float up=((r.y<0.?uHall.x:uHall.y)-p.y)/(abs(r.y)<1e-4?(r.y<0.?-1e-4:1e-4):r.y),out_=uHall.z/max(dot(r,n),1e-3),t=min(max(min(up,out_),0.),80.);
    vec3 at=p+r*t,face=up<out_?vec3(0.,r.y<0.?1.:-1.,0.):-n,w,s,c;
    fieldLight(at,face,face,0.,0.,w,s,c);
    room=w*(up<out_?(r.y<0.?uHallTones.x:uHallTones.y):uHallTones.z);
  }
  return (.08+.92*pow(1.-abs(dot(n,eye)),5.))*(room+shine);
}
`,xo=[.62,.3],ps=(e,t)=>t<xo[0]||e>xo[1],fn=({opacity:e=1})=>e<1;var ua=8,vs=e=>{if(e.some(o=>o.detail?.rib||fn(o)!==fn(e[0])))throw Error("A table holds either what one sees through or what one does not, and nothing with ribs");let t=new Float32Array(4*ua*e.length);return e.forEach(({color:o,opacity:a=1,metalness:n=0,roughness:i=.8,detail:r,glow:l,tile:s},c)=>[[o.r,o.g,o.b,a],[n,i,+!!r?.sight],r?j(r).uWorn.value.toArray():[],l??[],...s?on(s):[]].forEach((u,f)=>t.set(u,4*(ua*c+f)))),Object.assign(new L(t,ua,e.length,M,B),{needsUpdate:!0})},vo={vertex:`attribute float row; flat varying float vRow;
`,place:`
 vRow=row;`,fragment:`flat varying float vRow; uniform highp sampler2D uRows; vec4 vTone,vWorn,vTile,vTiled; vec2 vSurface; vec3 vGlow; float vSight;
vec4 ofRow(int k) { return texelFetch(uRows,ivec2(k,int(vRow+.5)),0); }
`,take:"vTone=ofRow(0); vec3 its=ofRow(1).xyz; vSurface=its.xy; vSight=its.z; vWorn=ofRow(2); vGlow=ofRow(3).rgb; vTile=ofRow(4); vTiled=vTile.x>0. ? ofRow(5) : vec4(0.);"},xs={fragment:`vec4 ruleOf(int k) { return ofRow(6+k); }
`+an};function dn({values:e,field:t,metalness:o=0,roughness:a=.8,glow:n=null,detail:i,section:r,sheets:l,dots:s,pane:c,rows:u,words:f,on:m=!1,lit:d=!1}){if(f&&!u)throw Error("Words have their ink in a table (rows)");(r||c||u)&&(i=null);let h=new Y({...e,fog:!1}),p=ps(o,a),v=uo(i),T=u&&vs(u);T&&h.addEventListener("dispose",()=>T.dispose());let E=!s&&(!!c||(u?u[0].opacity:h.opacity)<1),w=E||!!s,S=E&&u&&!f;E&&ve(h,{through:1-h.opacity,own:!0,on:m,behind:d||S?"behindPane":"0.",haze:"hazeOf(uSurface.y)",...u&&{clear:u.every(z=>(z.opacity??1)<=1-Qt[1])}}),s&&(Object.assign(h,{transparent:!0,depthWrite:!1,forceSinglePass:!0}).userData.layer=wt.onGlass),f&&(Object.assign(h,{transparent:!0,depthWrite:!1,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),m&&(h.userData.layer=wt.onGlass));let g=v||u&&!f,D=!w&&!f&&(u||p),P=u?`uSurface.y<${xo[0]}||uSurface.x>${xo[1]}?a:0.`:p?"a":"0.";return h.customProgramCacheKey=()=>"lamp-field:"+(u?["rows",+E,+d,...f?["words"]:[]]:[+w,+!!n,+p,v,+!!r,+!!s,+!!c,+E,+d]).join("."),h.onBeforeCompile=z=>{Object.assign(z.uniforms,t.uniforms,{uSurface:{value:new I(o,a)}},g&&j(i??{}),r&&Yr(r,l),s&&fo(s),c&&{uHall:{value:new R(c.floor,c.ceiling,c.deep)},uHallTones:{value:new R(...c.tones)}},n&&{uGlow:{value:new R(...n)}},u&&{uRows:{value:T}},S&&ln(),f&&Xr(f)),z.vertexShader=(u?vo.vertex+(f?na:la).declare:"")+(c?`attribute float side; varying float vSide;
`:"")+(r?ia.declare:"")+(s?Qe.declare:"")+`varying vec3 vFieldAt,vFieldNormal;
`+z.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 fieldAt=vec4(transformed,1.); vec3 fieldNormal=normal;
      #ifdef USE_SKINNING
        fieldAt=skinMatrix*fieldAt; fieldNormal=objectNormal; // parts that move as one mesh (a lift)
      #endif
      #ifdef USE_INSTANCING
        fieldAt=instanceMatrix*fieldAt; fieldNormal=mat3(instanceMatrix)*fieldNormal;
      #endif
      vFieldAt=(modelMatrix*fieldAt).xyz; vFieldNormal=mat3(modelMatrix)*fieldNormal;${r?ia.place:""}${s?Qe.place:""}${c?`
 vSide=side;`:""}${u?vo.place+(f?na:la).place:""}`),z.fragmentShader="varying vec3 vFieldAt,vFieldNormal;"+(E?pr:"")+(d||S?`float behindPane=0.;
`:"")+St+(u?vo.fragment+`#define uSurface vSurface
#define uGlow vGlow
`:"uniform vec2 uSurface;"+(n?"uniform vec3 uGlow;":""))+(f?Kr:u?Me().replace("uniform vec4 uWorn;",`
#define uWorn vWorn
`)+xs.fragment+(S?cn:""):v?Me(v):"")+(r?Qr:"")+(s?ho:"")+(c?ms:"")+`
`+z.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>${f?`
      float ink=inked(); if (ink<.004) discard; diffuseColor.a*=ink;`:""}${u?`
      `+vo.take+" diffuseColor*=vTone;":""}
      {
        vec3 n=normalize(vFieldNormal)${w?"":"*(gl_FrontFacing?1.:-1.)"},eye=normalize(vFieldAt-cameraPosition),white,shine,coat; float rough=uSurface.y;
        ${g?"worn(diffuseColor.rgb,rough,vFieldAt,n);":r?"section(diffuseColor.rgb,rough,n);":""}${u&&!f?" { vec3 wide=fwidth(vLay); if (vTile.x>0.) tiled(diffuseColor.rgb,rough,n,vTile,vTiled,wide); }":""}
        float a=${c?".02":"max(.04,rough*rough)"};
        ${D?`float glossy=${P},tubes=glossy,over=0.; vec3 r=reflect(eye,n); bool shows=false;
        if (uAboveOf.w>0.) { float wide=length(fwidth(aboveMet(vFieldAt,r)))*.7; if (glossy>0.&&n.y>.9) { vec3 to=${u?"reflect(eye,normalize(n+vec3(slabLean.x,0.,slabLean.y)))":"r"}; shows=aboveSeen(vFieldAt,to,rough*rough,aboveMet(vFieldAt,to),wide,over); if (shows) { r=to; tubes=0.; glossy=a=rough*rough; } } }
        fieldLight(vFieldAt,n,r,tubes,glossy,0.,white,shine,coat); if (shows) { float out_=0.,bright=uPanes>0?windowSeen(vFieldAt,r,a,out_):0.; shine+=over*uUsed*(1.-out_)+bright*uOpenSky/uExposure-white*.33; }`:`fieldLight(vFieldAt,n,reflect(eye,n),${P},0.,white,shine,coat);`}
        ${c?`vec3 mirror=paneMirror(vFieldAt,n,eye,white,shine)*uExposure;
        diffuseColor.rgb=diffuseColor.rgb*white*uExposure*diffuseColor.a*GLASS_HAZE+mirror;`:`
        ${S?"vec3 own=diffuseColor.rgb; float held=diffuseColor.a; bool outer=vSight>.5&&dot(n,eye)>0.;":""}
        vec3 seen=diffuseColor.rgb*(1.-uSurface.x)*white${E?"*diffuseColor.a*GLASS_HAZE":""}
          +${S?"(outer?openMirror(reflect(eye,n),.04+.4*held*own/max(max(own.r,max(own.g,own.b)),1e-3),dot(n,eye))/uExposure:":""}fieldMirror(white,shine,mix(vec3(.04),diffuseColor.rgb,uSurface.x),a,${w?"abs(dot(n,eye))":"max(0.,-dot(n,eye))"})${S?")":""}; // a sheet seen from behind mirrors as from before, not in full
        ${S?"if (vSight>.5) { vec3 T=tinted(own,1.-held); float least=min(T.r,min(T.g,T.b)); vec3 there=outer?white*.5:openAt(eye.y)*uOpenSky/uExposure; seen+=(T-least)*there; diffuseColor.a=1.-least; behindPane=dot(there,vec3(1./3.))*uExposure; } // one number holds back all three colours (glass.js): that of the colour it stops most; what more of the others goes through is added, of a middle tone behind it":""}
        ${n||u?"seen+=uGlow*uUsed; ownLight=uGlow*uUsed*uExposure;":""}${d?`${S?"if (vSight<.5) ":""}behindPane=.18*white.g*uExposure;`:""}
        diffuseColor.rgb=seen*uExposure;${s?" diffuseColor.a*=dotted();":""}`}
      }`)},h}var Ze={int:1,float:1,vec2:2,vec3:3,vec4:4},gs="xyzw";function ws(e){let t=[],o=[];for(let[a,[n,,i,r]]of Object.entries(e).sort((l,s)=>Ze[s[1][0]]-Ze[l[1][0]])){let l=Ze[n];if(!l)throw Error(`${a}: a row holds ${Object.keys(Ze).join(", ")} and no ${n}`);let s=t.findIndex(c=>c>=l);s<0&&(s=t.push(4)-1),o.push({name:a,type:n,texel:s,from:4-t[s],when:i,times:r}),t[s]-=l}return{wide:t.length,places:o}}function ys(e,{places:t,wide:o}){let a=new Map(t.map(c=>[c.name,c])),n=new Set,i=e.replace(/\buniform\s+((?:highp|mediump|lowp)\s+)?(\w+)\s+([^;]+);/g,(c,u="",f,m)=>{let d=m.split(",").map(v=>v.trim()),h=d.filter(v=>a.has(v)),p=d.filter(v=>!a.has(v));if(!h.length)return c;for(let v of h){if(a.get(v).type!==f)throw Error(`${v} is a ${f} in the program and a ${a.get(v).type} in the table`);n.add(v)}return`${p.length?`uniform ${u}${f} ${p.join(",")}; `:""}${f} ${h.join(",")};`}),r=t.filter(c=>!n.has(c.name)&&!c.when).map(c=>c.name);if(r.length)throw Error("The program has no uniform "+r.join(", "));let l=t.map(({name:c,texel:u,from:f,type:m,when:d,times:h})=>{let p=`row${u}.${gs.slice(f,f+Ze[m])}${h?"*"+h:""}`,v=m==="int"?`${c}=int(floor(${p}+.5));`:`${c}=${p};`;return d?`
#ifdef ${d}
${v}
#endif
`:v}).join(" ");return"flat varying float vRow; uniform highp sampler2D uRows;"+[...new Set(t.flatMap(c=>c.times??[]))].map(c=>` uniform float ${c};`).join("")+`
`+i.replace(/void\s+main\s*\(\s*\)\s*\{/,`void readRow() { int k=int(vRow+.5); ${Array.from({length:o},(c,u)=>`vec4 row${u}=texelFetch(uRows,ivec2(${u},k),0);`).join(" ")} ${l} }
void main() { readRow();`)}function Es(e,t){let o=ws(e),a=new Float32Array(4*o.wide*t.length);t.forEach((i,r)=>{for(let{name:l,texel:s,from:c,type:u}of o.places){let f=e[l][1](i),m=f==null?[]:typeof f=="number"?[f]:f.toArray?f.toArray():f;if(m.length>Ze[u]||m.some(d=>!Number.isFinite(d)))throw Error(`${l} of finish ${r}: ${m}`);a.set(m,4*(o.wide*r+s)+c)}});let n=Object.assign(new L(a,o.wide,t.length,M,B),{needsUpdate:!0});return{picture:n,into(i){i.uniforms.uRows={value:n},i.vertexShader=`attribute float row; flat varying float vRow;
`+i.vertexShader.replace(/void\s+main\s*\(\s*\)\s*\{/,"$& vRow=row;"),i.fragmentShader=ys(i.fragmentShader,o)},dispose(){n.dispose()}}}var bs=["side","transparent","depthWrite","depthTest","blending","blendSrc","blendDst","blendSrcAlpha","blendDstAlpha","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","alphaToCoverage","flatShading","fog","map","alphaMap","emissiveMap","normalMap","roughnessMap","metalnessMap","envMapIntensity","ior","specularIntensity","vertexColors"];function go(e,t,o={}){let[a]=e,n=s=>JSON.stringify([s.customProgramCacheKey(),s.defines??null,s.clearcoat>0,s.sheen>0,s.userData.layer??null,s.userData.order??null]);e.forEach((s,c)=>{let u=n(s)!==n(a)?"program":bs.find(f=>s[f]!==a[f]);if(u)throw Error(`Finish ${c} (${s.name||"without a name"}) cannot share a draw with the first: another ${u}`)});let i=Es(t,e),r=a.onBeforeCompile,l=a.customProgramCacheKey();return a.onBeforeCompile=(s,c)=>{r.call(a,s,c),i.into(s);for(let[u,f]of Object.entries(o))s.uniforms[u]={get value(){return f(a)}}},a.customProgramCacheKey=()=>l+":rows",a.addEventListener("dispose",()=>i.dispose()),a}var Rs=`varying vec3 vW; varying vec3 vL; varying vec3 vO;
uniform vec4 uStrip;
uniform vec4 uAged; /* wave, dust, grime, metres between ribs: 0 where there is none */
uniform vec4 uMore; /* sheet, stain, share of the light outside, 1: the corners say what is hidden */
float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float h2(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float roomLight(vec3 p,vec3 n){ float e=0.; for(int s=-1;s<=1;s+=2){ vec3 L=vec3(0.,max(uStrip.x-p.y,.03),float(s)*uStrip.y-p.z); float r=length(L); e+=(max(dot(n,L)/r,0.)+.5*abs(n.x))*(L.y/r)/max(r,.25); } return .34+.62*e; }
`,Ts=`{ vec3 n=inverseTransformDirection(normal,viewMatrix),eye=normalize(vW-cameraPosition),white,shine,coat; float a=max(.04,roughnessFactor*roughnessFactor),ac=0.;
      #ifdef USE_CLEARCOAT
      if (material.clearcoat>.01) ac=max(.02,material.clearcoatRoughness*material.clearcoatRoughness);
      #endif
      fieldLight(vW,n,reflect(eye,n),roughnessFactor<.62||metalnessFactor>.3?a:0.,ac,white,shine,coat);
      float facing=max(0.,-dot(n,eye)); INSIDE
      reflectedLight.directDiffuse=reflectedLight.directSpecular=vec3(0.);
      reflectedLight.indirectDiffuse=diffuseColor.rgb*(1.-metalnessFactor)*white*uExposure;
      reflectedLight.indirectSpecular=fieldMirror(white,shine,mix(vec3(.04),diffuseColor.rgb,metalnessFactor),a,facing)*uExposure;
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect=vec3(0.); clearcoatSpecularIndirect=(.04+.96*pow(1.-facing,5.))*(white*.33+coat)*uExposure;
      #endif
      }`,pn=`vec3 geometryPosition=-vViewPosition,geometryNormal=normal,geometryViewDir=normalize(vViewPosition),geometryClearcoatNormal=vec3(0.);
      #ifdef USE_CLEARCOAT
      geometryClearcoatNormal=clearcoatNormal;
      #endif`,Ss=pn+`
      material.dfg=texture2D(dfgLUT,vec2(material.roughness,saturate(dot(geometryNormal,geometryViewDir)))).rg;
      vec3 irradiance=vec3(0.),iblIrradiance=vec3(0.),radiance=vec3(0.),clearcoatRadiance=vec3(0.);`,vn=e=>`{ float in_=${e?"uStrip.w":"uMore.z"}; ${e?"reflectedLight.directDiffuse*=in_; reflectedLight.indirectDiffuse*=in_;":""} reflectedLight.directSpecular*=in_; reflectedLight.indirectSpecular*=in_;
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect*=in_; clearcoatSpecularIndirect*=in_;
      #endif
      }`,zs=e=>Ae.lights_fragment_end+` /* written out: inlay.js puts the mirror of a room before the #include */
      ${vn(e)}
      ${e?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*(1.-metalnessFactor)*roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*uExposure*vec3(1.,.98,.93);":""}
      }
      if (day<1.) { ReflectedLight sunlit=reflectedLight;
      #ifdef USE_CLEARCOAT
      vec3 coatDirect=clearcoatSpecularDirect,coatIndirect=clearcoatSpecularIndirect;
      #endif
      ${Ts.replace("INSIDE",e?As:"")}
      ${e?"":`reflectedLight.indirectSpecular*=uMore.z; /* what a cab mirrors of the lamps in the tunnel: the same share as of the day, or it jumps at the mouth */
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=uMore.z;
      #endif`}
      if (day>0.) {
      reflectedLight.directDiffuse=sunlit.directDiffuse*day; reflectedLight.directSpecular=sunlit.directSpecular*day;
      reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,sunlit.indirectDiffuse,day); reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,sunlit.indirectSpecular,day);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect=coatDirect*day; clearcoatSpecularIndirect=mix(clearcoatSpecularIndirect,coatIndirect,day);
      #endif
      } }
      totalEmissiveRadiance=heldGlow(totalEmissiveRadiance*uExposure);`,As="white*=uStrip.w; shine*=uStrip.w; coat*=uStrip.w; white+=roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*vec3(1.,.98,.93);",Ls=`if (uMore.w>0.) { float open=1.-vHidden,nv=saturate(dot(geometryNormal,geometryViewDir)),sun=min(1.,open*1.6);
    reflectedLight.indirectDiffuse*=openDiffuse(open,material.diffuseColor); reflectedLight.indirectSpecular*=openMirror(open,nv,material.roughness); reflectedLight.directDiffuse*=sun; reflectedLight.directSpecular*=sun;
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect*=openMirror(open,saturate(dot(geometryClearcoatNormal,geometryViewDir)),material.clearcoatRoughness); clearcoatSpecularDirect*=sun;
  #endif
  }`,hn=new Map,Fs=e=>({diffuse:["vec3",t=>t.color],opacity:["float",t=>t.opacity],emissive:["vec3",t=>t.emissive,void 0,"uShine"],roughness:["float",t=>t.roughness],metalness:["float",t=>t.metalness],...e.clearcoat>0&&{clearcoat:["float",t=>t.clearcoat],clearcoatRoughness:["float",t=>t.clearcoatRoughness]},...e.sheen>0&&{sheenColor:["vec3",t=>t.sheenColor.clone().multiplyScalar(t.sheen)],sheenRoughness:["float",t=>t.sheenRoughness]},uAged:["vec4",t=>t.userData.own.aged.value],uMore:["vec4",t=>t.userData.own.more.value],...e.defines?.GLASS&&{uHaze:["float",t=>Wo(t.roughness)]},...e.defines?.FALLEN==="uFallen"&&{uFallen:["float",t=>t.userData.own.fallen]},...e.userData.fin&&Object.fromEntries(["uFA","uFB","uCell","uFW","uFC","uFD","uSheen","uKind"].map(t=>[t,[t==="uKind"?"int":/^u(FC|FD|Sheen)$/.test(t)?"vec3":"vec4",o=>o.userData.fin[t].value]]))});function xn({rows:e,...t}){if(!e)return mn(t);let o={resources:Zo(),...t},a=e.map(c=>c.detail??o.detail),n=e.map(c=>mn({...o,...c,among:a,values:{...o.values,...c.values}})),i=n.filter(c=>c.emissive.getHex()),r=i[0]?.emissiveIntensity??1,l=i.find(c=>c.emissiveIntensity!==r);if(l)throw Error(`What shines in one draw shines alike: ${r} and ${l.emissiveIntensity} (${l.name||"without a name"})`);let s=go(n,Fs(n[0]),{uShine:c=>c.emissiveIntensity});return s.emissiveIntensity=r,s}function mn({values:{through:e,...t},detail:o={},resources:a=Zo(),strip:n,finish:i,field:r,volume:l=!1,share:s=1,before:c,fallen:u=!1,hidden:f=!1,among:m=[o]}){l&&(r||(n=null),i??={k:"paint"});let d=!n&&!l,h=!!c||d&&e!==void 0,p=new Xt(t),v=i?.k==="pane";(e!==void 0||v)&&ve(p,{through:e??1,own:v||i?.k==="glass",on:v,...i?.lines&&{clear:!1},...v?{behind:"0."}:r&&{behind:"OUTDOORS*fieldDay(vW)"},...h&&{room:`vO.z*vL.z>0.?uBehind${r?"*uExposure":""}:0.`,...!c&&!i?.lines&&{clear:e>=Qt[1]}},haze:"uHaze"});let{wave:T=0,sheet:E=0,dust:w=0,grime:S=0,stain:g=0,rib:D=0}=o,P={value:new x(T,w,S,D)},z={value:new x(E,g,s,f?1:0)},_e=e!==void 0||v,$o=t.clearcoat>0,he=y=>m.some(me=>me?.[y]>0),$={outside:d,wave:d||he("wave"),dust:d&&!_e&&!$o||he("dust"),grime:d&&!_e||he("grime"),rib:he("rib"),sheet:he("sheet"),stain:he("stain"),fin:i&&Cr(i.k),room:!!n,under:!!r,volume:l,two:l&&!!a.uRoomBright,behind:h};if(f&&(n||l||s<1))throw Error("A surface with a light of its own is not dimmed by what stands round it");p.userData.own={aged:P,more:z,fallen:u?1:0},i&&Dr(p,{fin:i}),l&&(p.sheen=0),p.onBeforeCompile=y=>{y.uniforms.uAged=P,y.uniforms.uMore=z,p.defines?.GLASS&&(y.uniforms.uHaze={value:Wo(p.roughness)}),d&&(y.uniforms.uFallen={value:u?1:0}),n&&(y.uniforms.uStrip=n),r&&Object.assign(y.uniforms,r.uniforms),h&&(y.uniforms.uBehind=c??{value:0}),i&&Object.assign(y.uniforms,a,p.userData.fin);let me=[y.vertexShader,y.fragmentShader],ht=hn.get(Be)??hn.set(Be,[]).get(Be),mt=ht.find(Va=>Va[0]===me[0]&&Va[1]===me[1]);if(mt){[,,y.vertexShader,y.fragmentShader]=mt;return}y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vL; varying vec3 vO;`).replace("#include <fog_vertex>",`#include <fog_vertex>
      vec4 wq=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;
      #endif
      vL=wq.xyz; vO=normal;
      #ifdef USE_BATCHING
      wq=batchingMatrix*wq;
      #endif
      vW=(modelMatrix*wq).xyz;`),d&&(y.vertexShader=y.vertexShader.replace("varying vec3 vW;","attribute vec4 hidden; varying float vHidden; varying vec3 vW;").replace("vL=wq.xyz;","vHidden=hidden.w; vL=wq.xyz;"));let b=y.fragmentShader.replace("#include <common>",`#include <common>
`+(p.defines?.GLASS?`uniform float uHaze;
`:"")+(h?`uniform float uBehind;
`:"")+(d?`uniform float uFallen;
varying float vHidden;
`+yr:"")+Rs+(r?St:"")+(l?($.two?`
#define ROOM_TWO
`:"")+Br+`
#define ROOM_LEVEL `+(r?"(uRoomLevel*uExposure)":"uRoomLevel"):"")+`
//finish
`);$.wave&&(b=b.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if (uAged.x>0.) { float far=1./(1.+wide.x*30.); vec3 q=vec3(vL.x*.85,vL.y*1.9,sign(vL.z)*7.); float e=.06; vec2 g=vec2(n3(q+vec3(e,0,0))-n3(q-vec3(e,0,0)),n3(q+vec3(0,e,0))-n3(q-vec3(0,e,0)))/(2.*e); vec3 d=(viewMatrix*vec4(g.x,g.y,0.,0.)).xyz*uAged.x*far; normal=normalize(normal+d*smoothstep(.75,.95,abs(inverseTransformDirection(normal,viewMatrix).z))); }`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
 if (uAged.x>0.) clearcoatNormal=normal;
#endif`)),$.sheet&&(b=b.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float far=1./(1.+pow(wide.x*14.,2.)),side=smoothstep(.75,.95,abs(inverseTransformDirection(normal,viewMatrix).z)),e=.1; vec2 q=vec2(vL.x*1.7+sign(vL.z)*31.,vL.y*2.3); q.x+=.5*n2(q*1.9+7.); vec2 r=q*vec2(4.1,2.6)+19.; float a=n2(q),b=n2(r);
        vec2 g=(vec2(n2(q+vec2(e,0.)),n2(q+vec2(0.,e)))-a)/e*vec2(.055,.085)+(vec2(n2(r+vec2(e,0.)),n2(r+vec2(0.,e)))-b)/e*vec2(.030,.022)*far; normal=normalize(normal+(viewMatrix*vec4(g,0.,0.)).xyz*side*mix(.35,1.,far)*uMore.x); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor*=mix(1.,mix(.28,.80,uneven),min(1.,uMore.x));`).replace("#include <color_fragment>",`#include <color_fragment>
      float uneven=n2(vec2(vL.x*1.5,vL.y*.8+5.))*.45+n2(vec2(vL.x*8.,vL.y*.8+40.))*.55; if (uMore.x>0.) diffuseColor.rgb*=.86+.24*uneven;`)),$.rib&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 slope=vec2(0.,1.); if (uAged.w>0.) { float u=vL.x/uAged.w,f=wide.x/uAged.w,w=max(f,1e-4)*1.25,a=u-.5*w,b=u+.5*w; vec4 lo=vec4(0.,.62,.74,0.),hi=vec4(.12,.74,1.,0.);
        vec4 cover=(floor(vec4(b))*(hi-lo)+clamp(fract(vec4(b))-lo,vec4(0.),hi-lo)-floor(vec4(a))*(hi-lo)-clamp(fract(vec4(a))-lo,vec4(0.),hi-lo))/w; cover=mix(cover,vec4(.12,.12,.26,0.),smoothstep(.28,.62,f)); /* before a rib is as narrow as two pixels */
        slope=vec2(cover.y-cover.x,1.-.6*(cover.x+cover.y)); diffuseColor.rgb*=1.-.55*cover.z-.22*(cover.x+cover.y); }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if (uAged.w>0.) normal=normalize(normal*slope.y+normalize(cross((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal))*sign(vO.z)*slope.x*.9);`)),$.dust&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
      if (uAged.y>0.) { float u=clamp(normalize(vNormal).y*.5+.5,0.,1.); float k=n3(vL*9.)*.5+n3(vL*31.)*.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.20,.125),clamp(.18+.55*k*u,0.,1.)*uAged.y); }`)),$.grime&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
      if (uAged.z>0.) { float low=smoothstep(1.75,.95,vL.y)*(.45+.55*n3(vec3(vL.x*3.,vL.y*1.2,vL.z))); float run=smoothstep(.62,.95,n3(vec3(vL.x*9.,vL.y*.55,1.)))*.5; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.64,.55),clamp(low*.42+run*.07,0.,1.)*uAged.z); }`)),$.stain&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
      { float a=n3(vec3(vW.x*.16,vW.y*.5,vW.z*.5)),b=n3(vec3(vW.x*2.1,vW.y*.22,vW.z*2.1)),c=n3(vW*6.); diffuseColor.rgb*=mix(1.,.62+.46*a+.18*c-.26*smoothstep(.55,.95,b),uMore.y); }`)),($.wave||$.rib||$.sheet)&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 wide=fwidth(vL);`)),r&&!l?b=b.replace("#include <lights_fragment_begin>",pn+`
      float day=fieldDay(vW); if (day>0.) {
      #include <lights_fragment_begin>`).replace("#include <lights_fragment_end>",zs(!!n)).replace("#include <fog_fragment>",Ae.fog_fragment.replace("airDepth(","day*airDepth(")):l||(b=b.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      ${vn(!!n)}${n?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*vec3(1.,.98,.93);":""}`)),l&&(b=b.replace("#include <lights_fragment_begin>",Ss).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float lit=roomLit(vL,fNl)*ROOM_LEVEL; reflectedLight.directDiffuse=vec3(0.); reflectedLight.directSpecular=vec3(0.);
        reflectedLight.indirectDiffuse=material.diffuseContribution*lit*fRoomTint+uSheen*lit*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
        ${r?`if (fieldDay(vW)<1.) { vec3 white,shine,coat,n=inverseTransformDirection(normal,viewMatrix); fieldLamps(vW,n,n,0.,0.,white,shine,coat); /* the day comes with the second set of the room */
        reflectedLight.indirectDiffuse+=material.diffuseContribution*white*uStrip.w*uExposure*(1.-fieldDay(vW)); } totalEmissiveRadiance=heldGlow(totalEmissiveRadiance*uExposure);`:""} }`)),d&&(b=b.replace("#include <aomap_fragment>",Ls)),y.fragmentShader=b,i&&Pr(y,$.fin,p,a,l),ht.push([...me,y.vertexShader,y.fragmentShader])};let Be="detailed:"+JSON.stringify($);return(d||u)&&(p.defines={...p.defines,FALLEN:d?"uFallen":"1."}),p.customProgramCacheKey=()=>Be,p}function gn({values:e,level:t,gain:o}){let a=new Y({...e,fog:!1});return o!=null?a.color.multiplyScalar(o):(a.customProgramCacheKey=()=>"local-light",a.onBeforeCompile=n=>{n.uniforms.localGain=t,n.vertexShader=`varying vec3 vTestNormal,vTestPosition;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vTestNormal=mat3(modelMatrix)*normal;
        vTestPosition=(modelMatrix*vec4(position,1.)).xyz;
      `),n.fragmentShader=`varying vec3 vTestNormal,vTestPosition; uniform float localGain;
`+n.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 normalTest=normalize(vTestNormal);
        vec3 reflection=reflect(normalize(vTestPosition-cameraPosition),normalTest);
        float gleam=1.-smoothstep(.02,.32,abs(reflection.y-.28));
        diffuseColor.rgb=localGain*(diffuseColor.rgb*(.75+.3*normalTest.y)+.071*gleam);
      `)}),a}var wn=-4,Ms=16;var ks=null,Hs=()=>ks??={uLampGrid:{value:new x(0,0,0,0)},...Object.fromEntries(["uLampCells","uLampList"].map(e=>[e,{value:Object.assign(new L(new Float32Array(4),1,1,M,B),{needsUpdate:!0})}])),uBaked:{value:Object.assign(new W(new Uint16Array(4),1,1,1),{format:M,type:ie,needsUpdate:!0})}};function yn({field:e,side:t=ja,name:o=""}){let a=new Y({side:t,fog:!1,name:o});return a.customProgramCacheKey=()=>"far-field",a.onBeforeCompile=n=>{Object.assign(n.uniforms,e.uniforms,Hs()),n.vertexShader=`attribute vec4 tone; varying vec3 vFieldAt,vFieldNormal,vTone; varying float vLux;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vFieldAt=(modelMatrix*vec4(transformed,1.)).xyz; vFieldNormal=mat3(modelMatrix)*normal; vTone=tone.rgb*tone.rgb; vLux=exp2(tone.a*${Ms.toFixed(1)}+${wn.toFixed(1)})-${(2**wn).toFixed(4)};`),n.fragmentShader=`varying vec3 vFieldAt,vFieldNormal,vTone; varying float vLux;
`+St+n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      {
        vec3 n=normalize(vFieldNormal)*(gl_FrontFacing?1.:-1.),white,shine,coat; fieldLight(vFieldAt,n,n,0.,0.,white,shine,coat);
        diffuseColor.rgb=vTone*white*uExposure+heldGlow(vTone*vLux*uUsed/3.14159*uExposure); // a sign keeps its colour as it does near by (detailed.js)
      }`)},a}var Os=`varying vec3 vHall;
uniform float uGain; uniform vec4 uRow[8]; uniform vec4 uEnds; uniform vec4 uIsle[2];
uniform vec4 uStripA[16]; uniform vec4 uStripB[16]; uniform vec4 uWell[4]; uniform vec4 uReach;
float inWell(vec3 p,vec4 w,float reach){
  bool up=p.y>uRow[0].x+.1; float d=(p.x-w.x)*sign(w.y-w.x),o=up?1.6:.03;
  return w.z==w.w||d<-.02||d>(up?abs(w.y-w.x)+.1:reach)||p.z<w.z-o||p.z>w.w+o?-1.:max(d,0.);
}
float hallLight(vec3 p,vec3 n){
  float into=0.,s=0.; int at=-1;
  for(int i=0;i<4;i++){ float d=inWell(p,uWell[i],uReach[i]); if(d>=0.){ into=d; at=i; } }
  if(at>=0) for(int i=0;i<16;i++){
    vec4 a=uStripA[i]; if(a.w<=0.) break; if(int(uStripB[i].w)!=at) continue;
    vec3 u=uStripB[i].xyz-a.xyz,q=a.xyz-p; float l=length(u); u/=l; float t=-dot(q,u); vec3 L=q+u*t;
    float r=max(length(L),.2),v=.5*((l-t)/sqrt((l-t)*(l-t)+r*r)+t/sqrt(t*t+r*r));
    s+=a.w*v*(max(dot(n,L)/r,0.)/r+(.11+.30*max(-n.y,0.))/(1.+.10*r*r));
  }
  float on=0.;
  for(int j=0;j<2;j++){ vec4 q=uIsle[j]; if(q.w>0.) on=max(on,smoothstep(-.4,.4,p.z-q.x)*smoothstep(-.4,.4,q.y-p.z)); }
  float inX=smoothstep(-.4,0.,p.x-uEnds.x)*smoothstep(-.4,0.,uEnds.y-p.x),cut=1.-on*(1.-inX);
  // what floor and walls throw back, most of it at the ceiling: on the platforms only
  float e=.035+on*inX*(.09+.26*max(-n.y,0.)+.05*(1.-abs(n.y)));
  for(int i=0;i<8;i++){
    vec4 h=uRow[i]; if(h.z<=0.) continue;
    vec3 L=vec3(0.,h.x-p.y,h.y-p.z); float r=max(length(L),.15),a=uEnds.y-p.x,b=p.x-uEnds.x;
    float v=.5*(a/sqrt(a*a+r*r)+b/sqrt(b*b+r*r));
    for(int j=0;j<4;j++){
      vec4 q=uIsle[j/2]; float z=j%2==0?q.x:q.y; if(q.w<=0.) continue;
      if((h.y-z)*(p.z-z)<0.){ float t=(z-p.z)/(h.y-p.z),y=mix(p.y,h.x,t); v*=.5*smoothstep(1.15,1.45,y)*(1.-smoothstep(3.05,3.35,y)); }
    }
    e+=h.z*v*max(dot(n,L)/r,0.)*max(L.y/r,0.)/r*cut;
  }
  return at<0?e:e*exp(-into*.45)+s+.03;
}`;function En({values:{through:e,...t},lamps:o,detail:a,dots:n}){let i=new Kt(t),r=uo(a);return e!==void 0&&ve(i,{through:e,own:!0,behind:"0."}),n&&(Object.assign(i,{transparent:!0,depthWrite:!1}).userData.layer=wt.onGlass),i.onBeforeCompile=l=>{Object.assign(l.uniforms,o,r&&j(a),n&&fo(n)),l.vertexShader=(n?Qe.declare:"")+`varying vec3 vHall;
`+l.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
 vHall=(modelMatrix*vec4(transformed,1.)).xyz;`+(n?Qe.place:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+Os+(r?Me(r):"")+(n?ho:"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float hallE=hallLight(vHall,inverseTransformDirection(normal,viewMatrix))*uGain;
        reflectedLight.directDiffuse=vec3(0.); reflectedLight.directSpecular=vec3(0.);
        reflectedLight.indirectDiffuse=diffuseColor.rgb*(1.-.45*metalnessFactor)*hallE;
        reflectedLight.indirectSpecular*=mix(1.,min(hallE/max(uGain,.001)*2.2,1.),.8);`),r&&(l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      { vec3 wornN=inverseTransformDirection(normalize(vNormal),viewMatrix)*(gl_FrontFacing?1.:-1.); worn(diffuseColor.rgb,roughnessFactor,vHall,wornN); }`)),e!==void 0&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=reflectedLight.indirectDiffuse*diffuseColor.a*GLASS_HAZE+reflectedLight.indirectSpecular;
#include <opaque_fragment>`)),n&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=dotted();
#include <opaque_fragment>`))},i.customProgramCacheKey=()=>"hall:"+(e!==void 0)+r+!!n,i}var Hu=new R,Ou=new R;var Cs=`attribute vec4 light,own; uniform mat4 uCab; uniform vec3 uLight[6]; uniform vec4 uRect[15]; uniform vec2 uShare;
varying vec3 vLit,vP,vN,vL; varying vec3 vMark;
`,Ds=`#include <project_vertex>
  { vec3 turn=normal;
  #ifdef USE_BATCHING
    turn=mat3(batchingMatrix)*turn;
  #endif
  #ifdef USE_INSTANCING
    turn=mat3(instanceMatrix)*turn;
  #endif
  vL=position; vP=(uCab*mvPosition).xyz; vN=mat3(uCab)*(normalMatrix*turn);
  vec4 a=light*light; vec2 b=own.xy*own.xy;
  vLit=uLight[0]*a.x+uLight[1]*a.y+uLight[2]*a.z+uLight[3]*a.w+uLight[4]*b.x+uLight[5]*b.y;
  // how much of the windscreen is in sight: what comes from it over what would with nothing between
  vec3 to=uRect[0].xyz-vP,face=cross(uRect[1].xyz,uRect[2].xyz); float far=dot(to,to); to/=sqrt(far);
  float whole=4.*abs(dot(face,to))*max(dot(vN,to),.12)/(3.1416*far)*uRect[0].w; vMark=vec3(own.zw,min(1.,(a.x*uShare.x+a.y*uShare.y)/max(whole,1e-3))); }`,Ps=`uniform mat4 uCab; uniform vec4 uRect[15]; uniform vec3 uFront[2],uAround; uniform float uScreen,uExposure; uniform vec2 uSurface; uniform vec4 uLook,uUnder; uniform vec3 uGlow;
uniform highp sampler3D uWear; varying vec3 vLit,vP,vN,vL; varying vec3 vMark;
float within(float x,float w) { return smoothstep(-1.-w,-1.+w,x)-smoothstep(1.-w,1.+w,x); }
// how much of a flat bright shape a surface mirrors along r: its edges are as soft as the lobe is wide there (a: GGX alpha)
float mirrored(int i,vec3 at,vec3 r,float a) { vec3 c=uRect[i].xyz,u=uRect[i+1].xyz,v=uRect[i+2].xyz,face=cross(u,v); float den=dot(r,face); if (abs(den)<1e-7) return 0.;
  float t=dot(c-at,face)/den; if (t<.004) return 0.; vec3 q=at+r*t-c; float y=dot(q,v)/dot(v,v),x=dot(q,u)/dot(u,u)/(1.+uRect[i+1].w*y),w=2.*a*t+.002; return within(x,w/length(u))*within(y,w/length(v)); }
`,$s=`#include <color_fragment>
  { vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.),eye=normalize(vP-uCab[3].xyz),base=diffuseColor.rgb; float rough=uSurface.y,metal=uSurface.x;
    // read by the place on the part itself; the block has its smaller copies, so what is finer than a pixel is read as its mean
    vec3 fine=texture(uWear,vL*uLook.y).rgb-.5; vec4 hand=texture(uWear,vL*.47+.3),wide=texture(uWear,vL.zxy*.085+.6);
    n=normalize(n+fine*uLook.x); float spots=hand.r*.6+wide.g*.4+wide.b*.5-.75;
    base*=1.+fine.r*uLook.x*1.2+(wide.r-.5)*.10; rough=clamp(rough*(1.+uLook.z*spots*1.6),.03,1.);
    float deep=1.-vMark.x,rub=smoothstep(.22,.60,vMark.y+(hand.g-.5)*.7)*uUnder.a; base*=1.-uLook.w*(.55*deep+.12*max(0.,wide.a-.5)); base=mix(base,uUnder.rgb,rub);
    // dust: a thin pale film on what looks up, more where nobody wipes: along the feet of things
    float dust=uLook.w*max(0.,normalize(vN).y)*(1.-rub)*clamp(.05+.35*deep+.5*(wide.r-.45),0.,.3)*(.7+.6*fine.g); base=mix(base,vec3(.30,.29,.27),dust); rough=mix(rough,.9,dust); rough=mix(rough,.42,rub);
    vec3 r=reflect(eye,n),f0=mix(vec3(.04),base,metal); float a=max(.02,rough*rough),c=clamp(-dot(n,eye),0.,1.);
    vec3 mirror=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-c,5.); float win=mirrored(0,vP,r,a)*vMark.z,screens=0.;
    for (int i=3;i<15;i+=3) screens+=mirrored(i,vP,r,a)*uRect[i].w*step(0.,-dot(r,cross(uRect[i+1].xyz,uRect[i+2].xyz)));
    vec3 seen=mix(uFront[1],uFront[0],clamp(.5+r.y*4.,0.,1.))*uRect[0].w*win+uScreen*screens+uAround*(1.-win)*(1.-.7*deep);
    vec3 e=uGlow*uExposure; ownLight=e*min(1.,1.5/max(max(e.r,max(e.g,e.b)),1e-4)); diffuseColor.rgb=base*(1.-metal)*vLit+mirror*seen+ownLight; }`;function Rn({rows:e,...t}){if(!e)return bn(t);let o=a=>n=>n.userData.own[a].value;return go(e.map(a=>bn({...t,...a,values:{...t.values,...a.values}})),{diffuse:["vec3",a=>a.color],opacity:["float",a=>a.opacity],uSurface:["vec2",o("uSurface")],uGlow:["vec3",o("uGlow")],uLook:["vec4",o("uLook")],uUnder:["vec4",o("uUnder")]})}function bn({values:e,metalness:t=0,roughness:o=.5,look:a={},glow:n=null,cab:i,field:r}){let l=new Y({...e,fog:!1}),s=new Se(a.under??"#8a8a88"),c=new Se(n??0),u=l.userData.own={uSurface:{value:new I(t,o)},uGlow:{value:new R(c.r,c.g,c.b)},uLook:{value:new x(a.grain??0,1/(64*(a.size??.002)),a.grease??0,a.dirt??0)},uUnder:{value:new x(s.r,s.g,s.b,a.worn??0)}};return l.customProgramCacheKey=()=>"cab",l.onBeforeCompile=f=>{Object.assign(f.uniforms,i.uniforms,j({}),{uExposure:r.uniforms.uExposure,uShare:{value:new I(i.max[0],i.max[1])}},u),f.vertexShader=Cs+f.vertexShader.replace("#include <project_vertex>",Ds),f.fragmentShader=Ps+f.fragmentShader.replace("#include <color_fragment>",$s)},l.onBeforeRender=i.ask,l}var qs=Me(),_s=()=>Ae.batching_pars_vertex.includes("vec4 cellPlace()")?"- cellPlace().xyz / cornerStep":"";function Tn(e,t){return e.onBeforeCompile=o=>{Object.assign(o.uniforms,j(t)),o.vertexShader=`varying vec3 vWeather;
`+o.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
      #ifdef USE_BATCHING
      vWeather = ( transformed ${_s()} ) * cornerStep;
      #else
      vWeather = transformed;
      #endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWeather;
`+qs).replace("#include <color_fragment>",`#include <color_fragment>
      #ifdef USE_COLOR_ALPHA
      diffuseColor.rgb*=vColor.a;
      #endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      { vec3 wornN=inverseTransformDirection(normalize(vNormal),viewMatrix)*(gl_FrontFacing?1.:-1.); worn(diffuseColor.rgb,roughnessFactor,vWeather,wornN); }`)},e.customProgramCacheKey=()=>"weathered",e}var Bs=new Map([["unlit",Y],["diffuse",ur],["pbr",Kt],["physical",Xt],["line",nr],["depth",fr],["points",ir],["sprite",ar]]);function Wu(e,t={}){let o=e==="detailed"?xn:e==="local-light"?gn:e==="lamp-field"?dn:e==="far-field"?yn:e==="hall"?En:e==="cab"?Rn:null,a=o??Bs.get(e);if(!a)throw new Error("Unknown material kind "+e);for(let u of["onBeforeCompile","customProgramCacheKey","fragmentShader","vertexShader"])if(Object.hasOwn(t,u)||Object.hasOwn(t.values??{},u))throw new Error("Program hooks belong to the renderer: "+u);if(o)return o(t);let{through:n,skyTold:i,skyNarrow:r,wear:l,...s}=t,c=new a(s);if(i&&(c.defines={...c.defines,SKY_TOLD:""}),r&&(c.defines={...c.defines,SKY_NARROW:""}),(e==="unlit"||e==="sprite")&&(c.defines={...c.defines,SHINES:""}),l){if(e!=="pbr"||n!==void 0)throw new Error("Only a pbr material that is no glass is worn");Tn(c,l)}return n===void 0?c:ve(c,{through:n})}var zt=new Float32Array(16),Sn=.8;function ju(e){if(!e){zt[3]=zt[7]=0;return}let{at:t,along:o,half:a=.65,low:n=1,high:i=0,edge:r=-.01,kerb:l=.268,wide:s=1,power:c=1}=e,u=Math.hypot(o[0],o[2])||1;if(![...t,...o,a,n,i,r,l,s,c].every(Number.isFinite)||!(s>0))throw Error("headlight: "+JSON.stringify(e));zt.set([...t,n,...o,i,-o[2]/u,0,o[0]/u,a,r,l,1/(s*s),c])}var zn=`
uniform vec4 uBeam[4];
#define beamOn() (NIGHT>0.&&uBeam[0].w+uBeam[1].w>0.)
vec3 headBeam(vec3 P,vec3 n){ vec3 d=P-uBeam[0].xyz; float f=dot(d,uBeam[1].xyz); if(f<.15||f>260.) return vec3(0.);
  vec3 up=cross(uBeam[2].xyz,uBeam[1].xyz); float s=dot(d,uBeam[2].xyz),v=dot(d,up)/f,x=sign(s)*max(0.,abs(s)-uBeam[2].w)/f,edge=uBeam[3].x+uBeam[3].y*clamp(x,0.,.14),xx=x*x*uBeam[3].z,w=v-edge,r2=dot(d,d),r=sqrt(r2);
  float low=1.4*(smoothstep(.012,-.03,w)*(exp(min(w,0.)*9.-xx*9.)+.35*exp(min(w,0.)*2.5-xx*2.2))+.03*exp(-xx*3.-v*v*30.))*smoothstep(180.,90.,f)/(r2*.03+5.*r+70.);
  float high=(3.2*exp(-(xx+v*v)*45.)+1.1*exp(-(xx*3.+v*v*14.)))*smoothstep(260.,140.,f)/(r2*.02+5.*r+70.);
  float facing=max(-dot(n,d)/r,0.),e=(uBeam[0].w*low+uBeam[1].w*high)*smoothstep(0.,7.,f)*(.35*facing+.65*sqrt(facing))*uBeam[3].w*900.;
  return vec3(1.,.95,.87)*e/(1.+.3*e); }
`;var yo=4,At=5,An=7;var Is=new WeakMap;function Ns(e,t,o,a){return!e.isMesh||e.isSkinnedMesh||e.morphTargetInfluences||!t.attributes.position||Array.isArray(o)||o.displacementMap||o.alphaTest||o.alphaMap||o.alphaHash||o.clipShadows?!1:a?a.before===e.onBeforeShadow&&a.after===e.onAfterShadow&&a.depth===e.customDepthMaterial:!e.isBatchedMesh&&!t.isInstancedBufferGeometry&&!e.customDepthMaterial&&e.onBeforeShadow===xt.prototype.onBeforeShadow&&e.onAfterShadow===xt.prototype.onAfterShadow}var da=[];function Ln(e){let t=0,o=!1;for(let a of da){let n=a.deref();if(!n||(da[t++]=a,o||!n.visible||n.count===0))continue;let i=n.parent;for(;i&&i!==e&&i.visible;)i=i.parent;o=i===e}return da.length=t,o}var wo=class{constructor(){this.last=[],this.record=t=>{if(!this.valid||!t.castShadow||!(t.layers.mask&this.mask))return;let o=t.geometry,a=t.material,n=Is.get(t);if(!Ns(t,o,a,n)){this.valid=!1;return}n?.changes?.(this.frustum)&&(this.same=!1);let i=o.attributes.position,r=o.index,l=t.instanceMatrix??t._matricesTexture,s=this.last[this.n++]??={world:new pe};(s.mesh!==t||s.g!==o||s.p!==i||s.v!==i.version||s.ix!==r||s.iv!==r?.version||s.instances!==l||s.rev!==l?.version||s.count!==(t.count??o.instanceCount)||s.begin!==o.drawRange.start||s.length!==o.drawRange.count||s.visible!==a.visible||s.side!==(a.shadowSide??a.side)||s.wireframe!==a.wireframe||s.cull!==t.frustumCulled||!s.world.equals(t.matrixWorld))&&(this.same=!1,s.mesh=t,s.g=o,s.p=i,s.v=i.version,s.ix=r,s.iv=r?.version,s.instances=l,s.rev=l?.version,s.count=t.count??o.instanceCount,s.begin=o.drawRange.start,s.length=o.drawRange.count,s.visible=a.visible,s.side=a.shadowSide??a.side,s.wireframe=a.wireframe,s.cull=t.frustumCulled,s.world.copy(t.matrixWorld))}}reset(){this.last.length=0,this.valid=!1}unchanged(t,o,a=null){let n=1<<o;return this.same=this.valid&&n===this.mask,this.mask=n,this.frustum=a,this.valid=!0,this.n=0,t.traverseVisible(this.record),this.valid?(this.last.length!==this.n&&(this.same=!1),this.last.length=this.n,!!this.same):(this.reset(),!1)}};var wa={};qi(wa,{DEEP:()=>Gs,PATIENCE:()=>Fn,View:()=>Ro,WIDE:()=>Mn,WIDER:()=>kn,ask:()=>ga,casting:()=>Us,due:()=>xa,since:()=>Je,sizes:()=>va,stir:()=>Lt,throws:()=>Vs});var bo={on:!1},we=16,K=192,Eo={sky:24,far:6},ha={sky:K/Eo.sky,far:K/Eo.far},ma={sky:[220,320],far:[900,1300]};var Us=bo.on&&!H,Fn=[0,.5,2],Gs=4096,Mn=1e3,kn=2.5,va=(e,t=[])=>(t[0]=e,t[1]=Math.min(5*e,700),t[2]=Math.max(Mn,kn*t[1]),t),Ws=0,Ro=class{constructor(){this.place=0,this.R=0,this.cell=0,this.small=!1}set(t,o,a,n,i,r){return this.R===n&&this.x===o&&this.y===a&&this.cell===i&&this.small===r?this:(Object.assign(this,{axes:t,x:o,y:a,R:n,cell:i,small:r,place:++Ws}),this)}holds(t,o,a,n){let{axes:{r:i,u:r},R:l}=this;return Math.abs(i.x*t+i.y*o+i.z*a-this.x)<l+n&&Math.abs(r.x*t+r.y*o+r.z*a-this.y)<l+n}sees({min:t,max:o}){if(!(o.x>=t.x))return!1;let{axes:{r:a,u:n},R:i}=this,r=(t.x+o.x)/2,l=(t.y+o.y)/2,s=(t.z+o.z)/2,c=(o.x-t.x)/2,u=(o.y-t.y)/2,f=(o.z-t.z)/2;return Math.abs(a.x*r+a.y*l+a.z*s-this.x)<i+Math.abs(a.x)*c+Math.abs(a.y)*u+Math.abs(a.z)*f&&Math.abs(n.x*r+n.y*l+n.z*s-this.y)<i+Math.abs(n.x)*c+Math.abs(n.y)*u+Math.abs(n.z)*f}};function xa(e,t,o,a,n,i=[]){i.length=0,i.late=!1;let r=-1,l=s=>{let c=e[s],u=t[s];return c.x!==u.x||c.y!==u.y||c.ex!==u.ex||c.ez!==u.ez};for(let s=0;s<3;s++){let c=e[s],u=t[s];(!c||c.z!==u.z||c.R!==u.R||Math.abs(c.x-u.x)>=u.R||Math.abs(c.y-u.y)>=u.R)&&i.push(s)}if(!i.length&&!n){for(let s=0;s<3&&r<0;s++)l(s)&&(r=s);for(let s=0;s<3&&r<0;s++)a-o[s]>=Fn[s]&&(r=s);r>=0&&i.push(r)}for(let s=0;s<3;s++)!i.includes(s)&&(l(s)||o[s]<1/0)&&(i.late=!0);return i}var Hn=[0,1,2].map(()=>new Ro),pa=new Set,Je=[1/0,1/0,1/0],Vs=e=>(pa.add(e),Lt(),()=>{pa.delete(e),Lt()});function Lt(e=null,t=1/0){for(let o=0;o<3;o++){let a=Hn[o];a.place&&Je[o]===1/0&&t>a.cell/2&&(!e||a.sees(e))&&(Je[o]=V.picture)}}function ga(e,t,o,a,n,i,r){let l=Hn[e].set(t,o,a,n,i,r);Je[e]=1/0;for(let s of pa)s.cast(l)}function On(e){let t=e.whole??e,o=Math.ceil(Math.max(t.nx,t.nz)/1100);if(o<=1)return e;let a=c=>(o-Math.round(c/e.c)%o)%o,n=a(e.x0-t.x0),i=a(e.z0-t.z0),r=Math.ceil((e.nx-n)/o),l=Math.ceil((e.nz-i)/o),s=new Float32Array(r*l);for(let c=0;c<l;c++)for(let u=0;u<r;u++)s[c*r+u]=e.h[(i+c*o)*e.nx+n+u*o];return{...e,x0:e.x0+n*e.c,z0:e.z0+i*e.c,nx:r,nz:l,c:e.c*o,h:s}}var To="vec3 lampLight(vec3 P,vec3 n,float h){ vec3 t=lampsOver(P.xz+n.xz*1.4); return t*t*4.*(n.y>0.?mix(.5,1.,n.y):mix(.5,.1,-n.y))*smoothstep(12.,4.,h); }";function js([e,t,o,,,,a],{x0:n,z0:i,nx:r,nz:l,c:s},c,u){let f=Math.max(2,t-c(e,o)),m=4.2*f,d=Math.max(0,Math.floor((e-m-n)/s)),h=Math.min(r-1,Math.ceil((e+m-n)/s)),p=Math.max(0,Math.floor((o-m-i)/s)),v=Math.min(l-1,Math.ceil((o+m-i)/s)),T=2.6*a*Math.min(1,60/(f*f)+.35);for(let E=p;E<=v;E++)for(let w=d;w<=h;w++){let S=n+(w+.5)*s,g=i+(E+.5)*s,D=Math.hypot(S-e,g-o);if(D>=m)continue;let P=Math.max(1.5,t-c(S,g)),z=D/(1.15*P);u(E*r+w,T/(1+z*z)**1.5*(1-(D/m)**4))}}var Ks=e=>(t,o)=>e.h[Math.max(0,Math.min(e.nz-1,Math.round((o-e.z0)/e.c)))*e.nx+Math.max(0,Math.min(e.nx-1,Math.round((t-e.x0)/e.c)))],Xs=e=>({x0:e.x0-e.c/2,z0:e.z0-e.c/2,nx:2*e.nx,nz:2*e.nz,c:e.c/2}),Ys=e=>Math.min(255,Math.sqrt(Math.max(0,e)/4)*255+.5);function Cn(e,t){let o=Xs(e),a=o.nx*o.nz,n=new Float32Array(3*a),i=Ks(e);for(let l of t)js(l,o,i,(s,c)=>{for(let u=0;u<3;u++)n[3*s+u]+=c*l[3+u]});let r=new Uint8Array(4*a);for(let l=0;l<a;l++)for(let s=0;s<3;s++)r[4*l+s]=Ys(n[3*l+s]);return{nx:o.nx,nz:o.nz,px:r}}var ya=128,Ea=(e,t,o)=>(e.source.dataReady=!1,Object.assign(e,{format:t,type:o,minFilter:O,magFilter:O,wrapS:ne,wrapT:ne,generateMipmaps:!1,unpackAlignment:1,needsUpdate:!0})),$n=Ea(new W(null,K,K,2*we),M,pt),ba=Ea(new No(null,K,K,2),vt,ie),Ra=Ea(new No(null,2*K,2*K,2),M,pt),cf=K*K*(2*we*4+8+32),Ta=new Float32Array([0,0,1/(ya*ha.sky),1/(ya*ha.far),0,0,0,0]);var uf=new W(null,1,1,1),ff=new R;var Qs=new Map;function qn(e,t){let o=null,a=1/0;for(let n of Qs.values()){if(n.c>=a)continue;let i=Math.round((e-n.x0)/n.c),r=Math.round((t-n.z0)/n.c);i>=0&&r>=0&&i<n.nx&&r<n.nz&&(o=n.h[r*n.nx+i],a=n.c)}return o}var ee=e=>e.toFixed(5),Dn=Object.fromEntries(Object.entries(Eo).map(([e,t])=>[e,ya/t])),et=e=>`1.-smoothstep(${ee(ma[e][0])},${ee(ma[e][1])},away)`,Zs=e=>`(clamp(l,${ee(.5/we)},${ee(1-.5/we)})+${ee(e)})*.5`,Pn=(e,t)=>`if(w>0.){ vec3 q=P+n*vec3(${ee(Dn[e])},1.3,${ee(Dn[e])}); vec2 u=(q.xz-uBox.xy)*uBox.${"zw"[t]}; vec2 g=textureLod(uFloor[0],vec3(u,${ee(t)}),0.).rg; if(g.y>0.){ float h=q.y-g.x/g.y-60.,l=skyLayer(h,h-n.y*1.3,n.y); v+=w*mix(textureLod(uField[0],vec3(u,${Zs(t)}),0.),vec4(.5,1.,.5,1.)*g.y,skyFree(l)); high+=w*g.y*h; had+=w*g.y; } }`,_n=`/* what the lamps give the ground there, as its root (lamp-map.js) */
vec3 lampsOver(vec2 at){ float away=distance(at,cameraPosition.xz); vec4 t=(${et("sky")})*textureLod(uLamp[0],vec3((at-uBox.xy)*uBox.z,0.),0.); return t.rgb+(1.-t.a)*(${et("far")})*textureLod(uLamp[0],vec3((at-uBox.xy)*uBox.w,1.),0.).rgb; }
`,Js=`float skyLayer(float h,float own,float up){ return max(layerOf(h),layerOf(own)+max(up,0.)*${ee(1/we)}); } float skyFree(float l){ return clamp(l*${we}.-${ee(we-1.5)},0.,1.); }
`,Bn=`${Js}
/* the sky at a point beside a surface: its share by direction (light.js settle), and how high it lies above the ground. What of the ground lies in the sun nobody has worked out: these cells are made under cloud */
vec4 skyOver(vec3 P,vec3 n,out float high,out float sunny){ float away=distance(P.xz,cameraPosition.xz),had=0.; high=0.; sunny=1.; vec4 v=vec4(0.);
  { float w=${et("sky")}; ${Pn("sky",0)} }
  { float w=(1.-had)*(${et("far")}); ${Pn("far",1)} }
  high+=(1.-had)*9.; return v+(1.-had)*vec4(.5,1.,.5,1.); }
${_n}`,df={uniforms:e=>({uBox:{value:Ta},uFloor:{value:e(ba)},uLamp:{value:e(Ra)}}),GLSL:`uniform vec4 uBox[2]; uniform sampler2DArray uFloor[1],uLamp[1];
#define uBox uBox[0]
${_n}
${To}
vec3 lampsAt(vec3 P,vec3 n){ if(NIGHT<=0.) return vec3(0.); float away=distance(P.xz,cameraPosition.xz); vec2 g=(${et("sky")})*textureLod(uFloor[0],vec3((P.xz-uBox.xy)*uBox.z,0.),0.).rg; g+=(1.-g.y)*(${et("far")})*textureLod(uFloor[0],vec3((P.xz-uBox.xy)*uBox.w,1.),0.).rg; return lampLight(P,n,g.y>0.?P.y-g.x/g.y-60.:9.)*NIGHT; }
`};var tl=H?24:64,at=tl;var q=bo.on,ae=16,ri=15/Math.log2(61),ni=e=>e.toFixed(5),ue=R,rt=e=>`vec3(${e.toArray().map(t=>t.toFixed(9)).join(",")})`,In=3,Lo=new Ge,ii=new hr,Ee=new Go;Lo.matrixWorldAutoUpdate=!1;ii.layers.set(9);Ee.layers.set(9);Ee.castShadow=!0;Ee.matrixAutoUpdate=!1;var ol=new Ue(1,1,{depthBuffer:!1}),si=e=>{let t=new ue(0,1,0).cross(e).normalize();return{d:e,r:t,u:new ue().crossVectors(e,t)}};function Ht(e){let t=new Ue(e,e,{format:qo});return t.depthTexture=new lr(e,e,Za),Object.assign(t.depthTexture,{format:Ja,compareFunction:Wt,minFilter:O,magFilter:O}),t}var ka=!0,Tf=e=>{ka=!!e},Ha=!1,li=e=>Ha=!!e.capabilities.reversedDepthBuffer;function Ca(e,t,o,a,n,i,r,l,s,c,u=[0,0],f=!1){o.depthTexture.compareFunction=li(e)?Bo:Wt;let m=Ee.shadow,d=m.camera;d.layers.set(c?At:yo),f&&d.layers.enable(An),m.map=o,m.mapSize.set(o.width,o.height),m.updateMatrices=()=>{d.position.copy(a.r).multiplyScalar(n).addScaledVector(a.u,i).addScaledVector(a.d,s),d.quaternion.setFromRotationMatrix(new pe().makeBasis(a.r,a.u,a.d)),Object.assign(d,{left:-r,right:r,top:r,bottom:-r,near:0,far:s-l}),d.updateProjectionMatrix(),d.projectionMatrix.elements[8]-=u[0]/r,d.projectionMatrix.elements[9]-=u[1]/r,d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.updateMatrixWorld(),m._updateMatrix(d,m.matrix,m.getFrustum())},Lo.children=[Ee,...t.children];let h=e.getRenderTarget();e.setRenderTarget(ol),e.render(Lo,ii),e.setRenderTarget(h)}function Sf(e,t){if(H)return;let o=Ht(2),a=e.getRenderTarget(),n=Ee.shadow.map;try{for(let i of t)i.layers.enable(At);Ca(e,{children:t},o,C,0,0,1,-1,1,!0)}finally{Lo.children=[],Ee.shadow.map=n,e.setRenderTarget(a),o.dispose()}}var kt=Zt.shadow,He=H?J():J(Ht(1),Ht(1),Ht(1)),Da=new Float32Array(12),U=new Float32Array([0,1,0,0]),ci=q?Ta:new Float32Array([0,0,1,1,1.3,1.3,1.3,0]),Sa=(e,t,o,a,n)=>{let i=a?new or(t,o,a,n):new Ue(t,o,n);return i.texture.wrapR=Ut,i},Nn={minFilter:O,magFilter:O,depthBuffer:!1},ui=new W(new Uint8Array([128,255,128,255]),1,1,1),fi=new L(new Float32Array([-1e3,1]),1,1,vt,B);ui.needsUpdate=fi.needsUpdate=!0;var Pa=new L(new Uint8Array(4),1,1);Pa.needsUpdate=!0;var Ao=J(q?Ra:Pa),di=H?J():J(...[0,1,2].map(e=>He[e].depthTexture)),Dt=J(q?$n:ui),Ot=J(q?ba:fi),al=new Float32Array(4),rl={uShadow:di,uLevel:Da,uRange:U,uBox:ci,uField:Dt,uFloor:Ot,uLamp:Ao,uPicture:xe,uJitter:al,uView:ge,uBeam:zt};for(let e of["lambert","phong","standard","physical","toon"])for(let[t,o]of Object.entries(rl))Ve[e].uniforms[t]={value:o};var C=si(jo.clone().normalize()),nl=F.sunE.map(e=>e*F.sun[1]),_=Ae,il=`float layerOf(float h){ return (log2(1.+max(h,0.)/1.5)*${ni(ri)}+.5)/${ae}.; }`,sl=`
vec4 skyOver(vec3 P,vec3 n,out float high,out float sunny){ vec3 q=P+n*skyStep(); vec2 u=(q.xz-uBox.xy)*uBox.zw,g=texture(uFloor[0],u).rg; high=q.y-g.x-60.; sunny=g.y; return texture(uField[0],vec3(u,layerOf(high))); }
vec3 lampsOver(vec2 at){ return texture(uLamp[0],(at-uBox.xy)*uBox.zw).rgb; }
`,ll=e=>`float sun${e}(vec3 p,float k){ vec2 t=vec2(1./${Zt.shadow}.); vec2 u=(p.xy${e?"":"-uRange.zw*(p.z-uRange.x)"}-uLevel[${e}].xy)*uLevel[${e}].z+.5+uJitter.xy*t; float z=(uRange.x-p.z)*uRange.y; vec4 o=vec4(-.75,-.75,.75,.75)*t.xyxy;
#ifdef USE_REVERSED_DEPTH_BUFFER
  z=1.-z;
#endif

  return .25*(texture(uShadow[${e}],vec3(u+o.xy,z))+texture(uShadow[${e}],vec3(u+o.zy,z))+texture(uShadow[${e}],vec3(u+o.xw,z))+texture(uShadow[${e}],vec3(u+o.zw,z))); }`;var Un={faint:1/8,detail:Zt.detail},zf={value:0};_.common+=`
float shown(float n){ return smoothstep(1.,2.,n); }
#define FAINT ${Un.faint.toFixed(4)}
#define DETAIL_PIXEL ${Un.detail.toFixed(4)}
`;_.lights_pars_begin+=`
uniform sampler2DShadow uShadow[3]; uniform vec4 uLevel[3],uRange[1],uBox[2],uJitter[1],uView[2]; uniform sampler3D uField[1]; uniform ${q?"sampler2DArray":"sampler2D"} uFloor[1],uLamp[1]; float exposed(){ return uView[1].x; } float coneLight(){ return uView[1].y; } vec3 skyStep(){ return uBox[1].xyz; }
#define uRange uRange[0]
#define uBox uBox[0]
#define uJitter uJitter[0]
#define uView uView[0]
#define NIGHT uView.w
float litSun=1.,litOpen=1.,litHigh=9.; vec4 litField=vec4(.5,1.,.5,1.); // litHigh: metres above the ground, litField: the sky that is seen from there, as the field holds it (both known after the light of the sky has been worked out)
#define HAS_COVER
float litCover=1.;
#define LIT_GROUND ${se(F.sunE.map((e,t)=>(e*F.sun[1]+F.skyUp[t])*.17/Math.PI))} // the light an open ground of .17 gives back by day: what stands before the lower half of a mirroring metal (materials/coating.js, which the server reads too and which therefore knows no sky)
/* A surface that is cut out of a picture (leaves) or fades in (a tree changing its level of detail) says how much of the pixel it covers. In a multisampled picture that share of the samples
   is written (alpha to coverage: the edges come out smooth and nothing depends on the frame before); without samples the pixel is kept or dropped against its own number q.
   SECOND: the surface was drawn once before, depth only (domains/terrain/ground/greens/_module/runtime/shading.js): which samples it covers is already in the depth buffer and this pass draws where the depth is equal. */
#ifdef SECOND
#define cover(a,q) { litCover*=(a); }
#elif defined( ALPHA_TO_COVERAGE )
#define cover(a,q) { litCover*=(a); if(litCover<=0.) discard; }
#else
#define cover(a,q) { if((a)<=(q)) discard; }
#endif
${oo}${ao}${Qo}${il}${q?Bn:sl}${zn}
#define litWorld() (cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz)
#ifdef DIFFUSE_ONLY
float sunlight(vec3 P,vec3 n){ return 0.; }
#else
${[0,1,2].map(ll).join(`
`)}

float sunlight(vec3 P,vec3 n){ // n: the real surface, not a bumped one
  const vec3 sx=${rt(C.r)},sy=${rt(C.u)},sz=${rt(C.d)}; float c=dot(n,sz),s=sqrt(max(1.-c*c,0.)); vec3 p=vec3(dot(P,sx),dot(P,sy),dot(P,sz)),q=vec3(dot(n,sx),dot(n,sy),c);
  /* Three maps of the sun's view lie inside each other, each coarser than the one within. A point is read from the map whose cells are the size of a pixel there, as a picture is read
     at the copy that fits the pixel (docs/renderer.md, law 3): between two maps by the logarithm of the sizes, so the shadow is about as soft as one pixel wherever a map that fine
     reaches. Then it does not matter which map a point happens to lie in: the fine map may move on or change its size and the picture stays (laws 2 and 4). Read from the finest
     map it lay in, a shadow was sharper than the screen could show far away, and everything changed when the map did (apps/viewer/test/perf/approach.mjs, 2026-12-22).
     wa, wb: towards the rim of a map the next one takes over, across the outer quarter of its half width: where the map that fits does not reach, the next best is used. */
  vec2 a=abs((p.xy-uLevel[0].xy)*uLevel[0].z),b=abs((p.xy-uLevel[1].xy)*uLevel[1].z); float wa=1.-smoothstep(.36,.49,max(a.x,a.y)),wb=1.-smoothstep(.36,.49,max(b.x,b.y)),v=0.;
  float fp=max(distance(P,cameraPosition)*uView.z,1e-5); wa*=1.-clamp(log(fp/uLevel[0].w)/log(uLevel[1].w/uLevel[0].w),0.,1.); wb*=1.-clamp(log(fp/uLevel[1].w)/log(uLevel[2].w/uLevel[1].w),0.,1.); // fp: the size of a pixel at P (0 in a pass without an eye: the finest map)
  if(wb<1.) v=sun2(p+q*uLevel[2].w*(.5+2.*s)+vec3(0.,0.,uLevel[2].w*.4),0.);${q?`
  { vec2 e=abs((p.xy-uLevel[2].xy)*uLevel[2].z); v=mix(1.,v,1.-smoothstep(.36,.49,max(e.x,e.y))); } // cells have no widest map that holds everything: beyond this one lies the sun`:""}
  if(wb>0.&&wa<1.) v=mix(v,sun1(p+q*uLevel[1].w*(.5+2.*s)+vec3(0.,0.,uLevel[1].w*.4),0.),wb);
  if(wa>0.) v=mix(v,sun0(p+q*uLevel[0].w*(.6+2.2*s)+vec3(0.,0.,uLevel[0].w*.5),0.),wa); return v; }
#endif
/* The light of the lamps at night, at a point h metres above the ground: read from the map of what they give the ground (lamps() below), a little way out from the surface.
   A wall gets less than the ground, an underside only what the ground throws back; above the lamps, which shine downwards, there is none. */
${To}
vec3 skylight(vec3 P,vec3 n,vec3 sky){ // sky: what the open sky would give; returns that times the part of it in sight, plus light thrown back by ground and walls
  float h,inSun;
  #ifdef SKY_NARROW
    vec4 v=mix(skyOver(P,vec3(0.,1.,0.),h,inSun),vec4(.5,1.,.5,1.),.5); // the sky over the place itself, not that a step before the surface: two walls three metres apart see the same one. Half of it is an open one: how much of it the trees beside hide nobody knows so near
  #else
    vec4 v=skyOver(P,n,h,inSun);
  #endif
  litHigh=h;
  #ifdef SKY_TOLD
    v=vec4(.5,1.,.5,1.); // an open sky: how much of it is hidden there lies in its colours already, and it is taken off once (standard.js)
  #endif
  litField=v; float full=1.5708+1.5708*n.y;
  vec3 d=vec3((v.x*2.-1.)*.767,v.y*1.535,(v.z*2.-1.)*.767); float c0=v.a*1.772; float e=max(.886227*c0+1.023328*dot(d,n),0.),up=clamp((.886227*c0+1.023328*d.y)*.3183,0.,1.); litOpen=clamp((e+.06)/(full+.06),0.,1.);
  #ifdef DIFFUSE_ONLY
    // Keep recesses legible in diffuse light, without an extra texture read.
    litOpen*=.7+.3*litOpen;
  #endif
  float sunny=mix(inSun,.65,(.5-.5*n.y)*max(h,0.)/(max(h,0.)+14.)); // the higher a soffit, the farther the sunlit ground it looks at
  vec3 back=(${se(nl)}*sunny+${se(F.skyUp)}*up)*vec3(.22,.215,.19); vec3 all=max(sky,vec3(0.))*litOpen+back*(.5-.5*n.y+(1.-litOpen)*(.5+.5*n.y)*.6)*mix(1.,.02,NIGHT);
  #ifndef LEAF
    all*=mix(1.,1.+.5*(1.-abs(n.y)),NIGHT); // at night the glow of the town comes from the side: walls get more of it than the ground // by day the shade is as dark as the light makes it: opening it up, the deeper the more, took the depth out of every recess
  #endif
  if(NIGHT>0.) { vec3 lamps=lampLight(P,n,h); all+=lamps*NIGHT; if(beamOn()) all+=headBeam(P,n)*NIGHT*(1.+${Sn.toFixed(2)}*lamps.g); }
  return all; }
`;var Gn=(e,t,o)=>{let a=e.indexOf(t),n=e.indexOf(o,a);if(a<0||n<0)throw new Error("three.js shader changed: "+t);return[e.slice(0,a),e.slice(n+o.length)]};{let[e,t]=Gn(_.lights_fragment_begin,"#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )",`#pragma unroll_loop_end
#endif`),[o,a]=Gn(t,"vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );",`irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif`);_.lights_fragment_begin=`
#ifdef CUTOUT
 { float q=fract(52.9829189*fract(dot(gl_FragCoord.xy+uJitter.zw,vec2(.06711056,.00583715)))); if(diffuseColor.a<mix(.5,.08+.84*q,uView.y)) discard; }
#endif
`+e+`
  vec3 litP=litWorld();
  #if defined( USE_LIGHT_PROBES )
    bool litSky=lightProbe[ 0 ].r+lightProbe[ 0 ].g+lightProbe[ 0 ].b>0.; // black: an eye under the ground (below.js). All that hangs on sun and sky is then left out
  #else
    const bool litSky=true;
  #endif
  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
    if(litSky){ getDirectionalLightInfo( directionalLights[ 0 ], directLight );
    #ifdef LEAF
      litSun=sunlight(litP,vec3(0.)); directLight.color*=litSun; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
      reflectedLight.directDiffuse+=directLight.color*BRDF_Lambert(diffuseColor.rgb*vec3(1.1,1.15,.55))*float(LEAF)*(saturate(-dot(geometryNormal,directLight.direction))+.15);
    #else
      litSun=dot(geometryNormal,directLight.direction)>0.?sunlight(litP,transformNormalByInverseViewMatrix(nonPerturbedNormal,viewMatrix)):0.;
      directLight.color*=litSun; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    #endif
    }
  #endif
`+o+`vec3 irradiance=vec3(0.);
  #if defined( USE_LIGHT_PROBES )
    if(litSky){ vec3 wn=transformNormalByInverseViewMatrix(geometryNormal,viewMatrix); irradiance=skylight(litP,wn,shGetIrradianceAt(wn,lightProbe)); }
  #endif`+a}_.lights_fragment_maps+=`
#if defined( RE_IndirectSpecular ) && defined( STANDARD )
  { vec3 r=transformNormalByInverseViewMatrix(reflect(-geometryViewDir,geometryNormal),viewMatrix); radiance+=skyAt(r,material.roughness*8.)*litOpen; iblIrradiance+=irradiance*.3183; }
#endif
`;var hi=`
#if ( defined( ALPHA_TO_COVERAGE ) || defined( SECOND ) ) && defined( HAS_COVER )
 gl_FragColor.a=litCover<1.?clamp(litCover+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.25,0.,1.):1.; /* four samples a pixel give five steps of cover: a little noise of one step spreads them, so that something fading does not go in jumps */
#elif defined( OPAQUE )
 gl_FragColor.a=uView.x;
#endif
`,Ct="( defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG ) || defined( TOON ) )";_.fog_pars_vertex=`#if defined( USE_FOG ) && !${Ct}
 varying vec3 vAir;
#endif
`;_.fog_vertex=`#if defined( USE_FOG ) && !${Ct}
 vAir=mvPosition.xyz;
#endif
`;_.lights_pars_begin=`#define FINISH
`+_.lights_pars_begin;_.alphatest_fragment=_.alphatest_fragment.replace("smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );","clamp( ( diffuseColor.a - alphaTest ) / max( fwidth( diffuseColor.a ), .0001 ) + .5, 0., 1. );")+`
#if defined( USE_ALPHATEST ) && defined( ALPHA_TO_COVERAGE ) && defined( HAS_COVER )
 litCover*=diffuseColor.a;
#endif
`;_.fog_pars_fragment=`#if defined( USE_FOG ) && !${Ct}
 varying vec3 vAir;
#elif defined( USE_FOG )
#define vAir (-vViewPosition)
#endif
`;var mi=`
#if ${Ct} && defined( FALLEN )
 ownLight=totalEmissiveRadiance*(1.-FALLEN);
#elif ${Ct}
 ownLight=totalEmissiveRadiance;
#elif defined( SHINES ) || defined( ADDS_LIGHT )
 ownLight=gl_FragColor.rgb;
#endif
`,pi=e=>`
#ifdef GLASS
 ${vr(e)}
#else
 gl_FragColor.rgb=finish(${e});
#endif
`;_.tonemapping_fragment=`
#if !defined( USE_FOG ) && defined( FINISH )
#ifdef ADDS_LIGHT
 gl_FragColor.rgb*=gl_FragColor.a;
#endif
${mi}${pi("gl_FragColor.rgb")} ${hi}
#endif
`;_.fog_fragment=`
#if defined( USE_FOG ) && defined( FINISH )
 { vec3 av=(vec4(vAir,0.)*viewMatrix).xyz; vec3 thick=airDepth(length(av),cameraPosition.y,cameraPosition.y+av.y);${mi} ownLight*=1.-thick; vec3 kept=mix(gl_FragColor.rgb,airOf(av)
#ifdef GLASS
 *gl_FragColor.a /* the haze before the pane lies on what is behind it already */
#endif
 ,thick)
#ifdef ADDS_LIGHT
 *gl_FragColor.a
#endif
 ;${pi("kept")} }
 ${hi}
#endif
`;for(let e of["basic","points","sprite","dashed","matcap"])Ve[e]&&(Ve[e].fragmentShader=`#define FINISH
${Ko}#define uView uView[0]
#define NIGHT uView.w
${oo}${ao}
`+Ve[e].fragmentShader,Ve[e].uniforms.uView={value:ge});var Af={sun:.02,sky:.055*Yo[1]},fe=new sr(new We,new jt({uniforms:{uView:{value:ge.subarray(0,4)},uTall:{value:800}},transparent:!0,depthWrite:!1,blending:Ka,vertexShader:"attribute vec4 tone; varying vec4 vTone; uniform float uTall; uniform vec4 uView; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; float d=max(-p.z,1.),px=1.6*tone.a*uTall*projectionMatrix[1][1]*.5/d,least=uTall*.0042; gl_PointSize=max(px,least)*step(.01,uView.w); vTone=vec4(tone.rgb*uView.w*mix(.9,min(1.,px*px/(least*least)*1.5+.35),step(px,least)),1.); }",fragmentShader:"varying vec4 vTone; void main(){ vec2 c=gl_PointCoord*2.-1.; float r2=dot(c,c); if(r2>1.) discard; gl_FragColor=vec4(vTone.rgb*(exp(-r2*9.)*.9+exp(-r2*2.2)*.18)*(1.-r2),1.); }"})),cl=new x;fe.frustumCulled=!1;fe.name="lamp-glow";fe.visible=!1;fe.renderOrder=9;fe.onBeforeRender=(e,t,o)=>{fe.material.uniforms.uTall.value=e.getCurrentViewport(cl).w};var vi=new Go(new Se(...F.sunE.map(e=>e/(F.sunE[0]||1))),F.sunE[0]);vi.position.copy(jo).multiplyScalar(300);var ul=new mr(new gt().fromArray(F.sh.flat()),1),A=null,Wn=0,Vn=(e,t)=>{if(q)return Wn=qn(e,t)??Wn;if(!A)return 0;let o=Math.max(0,Math.min(A.nx-1,Math.round((e-A.x0)/A.c))),a=Math.max(0,Math.min(A.nz-1,Math.round((t-A.z0)/A.c)));return A.h[a*A.nx+o]};function fl(e){A=e=On(e),q||ci.set([e.x0-e.c/2,e.z0-e.c/2,1/(e.nx*e.c),1/(e.nz*e.c),e.c,1.3,e.c])}var jn=[],Kn=[],Xn=[],Yn=[],dl=new xt().onBeforeRender,Oa=NaN,te=null,hl=new Set(["curb","steps","paint","road","parking","sidewalk","plaza","path","soil","pitch"]),Qn=new Set(["curb","steps"]);function ml(e){e?.alphaToCoverage&&!ka?(e.alphaToCoverage=!1,e.defines={...e.defines,CUTOUT:""},e.needsUpdate=!0):ka&&e?.defines&&("LEAF"in e.defines||"COVER"in e.defines)&&!("SECOND"in e.defines)&&!e.alphaToCoverage&&(e.alphaToCoverage=!0,e.needsUpdate=!0)}var za=new wo,Zn=new rr;function Lf(e){let t=0,o=0,a=new Uo,n=new Uo;e.updateMatrixWorld();let i=(r,l)=>{if(!(!r.visible&&!r.userData.clustered)){if(r.isMesh){let s=r.material;if(ml(s),l&&(s?.transparent&&(r.layers.enable(In),Yn.push(r)),Mr&&r.userData.share&&!r.userData.ask&&(r.userData.ask=r.onBeforeRender,r.onBeforeRender=dl),r.userData.ask&&Kn.push(r)),hl.has(r.name)&&Xn.push(r),(Qn.has(r.name)||r.userData.b)&&(r.castShadow=!0),r.castShadow&&(r.layers.enable(At),!l&&!Qn.has(r.name)&&r.layers.enable(yo),!r.userData.forOthers)){let c=r.geometry,u=r.matrixWorld.elements;t=(t*31+r.id*7+c.id*13+(r.instanceMatrix?.count??r.count??0)+u[12]*3.1+u[13]*5.3+u[14]*7.7+u[0]*11)%1e9,o++;let f=r.isInstancedMesh?(r.boundingBox||r.computeBoundingBox(),r.boundingBox):(c.boundingBox||c.computeBoundingBox(),c.boundingBox);f&&!f.isEmpty()&&(n.copy(f).applyMatrix4(r.matrixWorld),[n.min.x,n.min.y,n.min.z,n.max.x,n.max.y,n.max.z].every(Number.isFinite)?a.union(n):r.userData.bad||(r.userData.bad=!0,console.warn("그림자 범위에서 뺌 (NaN 좌표):",r.name||r.type)))}}for(let s of r.children)i(s,l)}};{let r=[];for(let s of e.children){s.userData.lamps&&r.push(s.userData.lamps);for(let c of s.children)c.userData.lamps&&r.push(c.userData.lamps)}let l=r.map(s=>s.length+":"+(s[0]?.[0]??0)+":"+(s.at(-1)?.[2]??0)).join();l!==ai&&(ai=l,ke=r.flat(),Ei())}Kn=[],Xn=[],Yn=[],jn=e.children.filter(r=>r.getObjectByName("pond"));for(let r of[vi,ul])r.layers.enable(In);for(let r of e.children)i(r,jn.includes(r));return o+t===Oa?!1:(Oa=o+t,te=o&&!a.isEmpty()?a:null,!0)}var xi=e=>{let t=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9];for(let a=0;a<8;a++){let n=new ue(a&1?te.max.x:te.min.x,a&2?te.max.y:te.min.y,a&4?te.max.z:te.min.z);[e.r,e.u,e.d].forEach((i,r)=>{let l=n.dot(i);t[r]=Math.min(t[r],l),o[r]=Math.max(o[r],l)})}return{cx:(t[0]+o[0])/2,cy:(t[1]+o[1])/2,R:Math.max(o[0]-t[0],o[1]-t[1])/2+4,z0:t[2]-30,z1:o[2]+5}},N=[null,null,null],le=new ue,tt=new ue,Jn=null,Aa=1;function gi(e){e.getWorldDirection(tt);let t=Math.max(1.5,e.position.y-Vn(e.position.x,e.position.z)),o=Math.hypot(tt.x,tt.z)||.001,a=Math.min(Math.PI-.1,Math.max(.06,Math.asin(-tt.y)+e.fov*Math.PI/360)),n=t/Math.sin(a),i=Math.log2(n*1.6/26);Math.abs(i-Aa)>.62&&(Aa=Math.max(0,Math.round(i)));let r=Math.min(416,26*2**Aa),l=Math.min(t/Math.tan(a),900)+r*.75;return le.set(e.position.x+tt.x/o*l,0,e.position.z+tt.z/o*l),le.y=Vn(le.x,le.z),r}var ce={maps:[0,0,0],sky:0,now:-1,cache:!0,reused:0,late:!1};function Fo(e,t,o,a,n,i,r,l){He[o].width!==kt&&He[o].setSize(kt,kt);let s=2*i/kt;ce.maps[o]++,ce.now=o,o||(U[2]=l?.[0]||0,U[3]=l?.[1]||0),a=Math.round(a/s)*s,n=Math.round(n/s)*s,q&&ga(o,C,a,n,i,s,s<.08),Ca(e,t,He[o],C,a,n,i,r.z0,r.z1,s<.08,l,!o&&s<.08),Da.set([a,n,.5/i,s],o*4),N[o]={...N[o],cx:a,cy:n,R:i,n:V.n},ce.now=-1}var So=8,wi=(e,t)=>[Math.round(e/So)*So,Math.round(t/So)*So];function Ff(e,t,o,a,n=!1,i=!0){if(ce.late=!1,H)return 0;if(q)return vl(e,t,o,a,n,i);a&&za.reset();let r=0;if(a&&(N.fill(null),Jn=null),!i)return 0;if(!te)return U.set([0,0,0,0]),0;let l=Jn||=xi(C),s=gi(o),c=le.dot(C.r),u=le.dot(C.u),[f,m]=wi(o.position.x,o.position.z),d=0;U[0]=l.z1,U[1]=1/(l.z1-l.z0),N[2]||(Fo(e,t,2,l.cx,l.cy,l.R,l),d++);for(let[h,p]of[[0,s],[1,Math.min(s*5,700)]]){let v=p/4,T=Math.round(c/v)*v,E=Math.round(u/v)*v,w=N[h],S=!1;if(w&&w.R===p){if(w.gx===T&&w.gy===E&&(h||w.ex===f&&w.ez===m))continue;if(d||n){ce.late=!0;continue}w.gx===T&&w.gy===E&&(S=!U[2]&&!U[3])}if(!h)if(ce.cache&&!Er(p)){let g=2*p/kt<.08?At:yo;if(za.unchanged(t,g,S?Zn:null)&&S){w.ex=f,w.ez=m,ce.reused++,r++,d++;continue}}else za.reset();Fo(e,t,h,T,E,p,l),h||Zn.copy(Ee.shadow.getFrustum()),Object.assign(N[h],{gx:T,gy:E,ex:f,ez:m}),d++}return d-r}var La=[{},{},{}],Fa=[0,0,0],Ft=[],Mt={z0:0,z1:0},pl=!1;function vl(e,t,o,a,n,i){if(a&&Lt(),pl=i,!i)return 0;let{DEEP:r}=wa,l=gi(o),s=le.dot(C.r),c=le.dot(C.u),u=Math.round(le.dot(C.d)/r)*r,[f,m]=wi(o.position.x,o.position.z);va(l,Fa);for(let d=0;d<3;d++){let h=Fa[d]/4;Object.assign(La[d],{x:Math.round(s/h)*h,y:Math.round(c/h)*h,R:Fa[d],z:u,ex:d?0:f,ez:d?0:m})}xa(N,La,Je,V.picture,n,Ft),ce.late=Ft.late,Mt.z0=u-1.5*r,Mt.z1=u+1.5*r,U[0]=Mt.z1,U[1]=1/(3*r),!Ft.includes(0)&&V.dt>0&&N[0].n!==V.n&&Ln(t)&&Fo(e,t,0,N[0].x,N[0].y,N[0].R,Mt);for(let d of Ft){let h=La[d];Fo(e,t,d,h.x,h.y,h.R,Mt),Object.assign(N[d],h)}return Ft.length}var Mo=new ze(new We().setAttribute("position",new X(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3))),yi=new Ge,ko=Object.assign(new dr,{updateProjectionMatrix(){}});Mo.frustumCulled=!1;yi.add(Mo);function ye(e,t,o,a,n=null){Mo.material=t,e.setRenderTarget(o,a);let i=()=>e.render(yi,ko);n?n(i):i(),e.setRenderTarget(null)}var ei=new Set,re=(e,t,o)=>{let a=new cr({glslVersion:er,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(e).map(([n,i])=>[n,{value:i}])),vertexShader:"in vec3 position; out vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; precision highp sampler2DShadow; precision highp sampler3D; in vec2 v; out vec4 o;
${t}`,...o});return ei.add(a),a.addEventListener("dispose",()=>ei.delete(a)),a},xl=e=>{let t=(.5+e*.7548776662)%1,o=(.5+e*.569840291)%1,a=.06+.93*t,n=Math.sqrt(1-a*a),i=2*Math.PI*o;return new ue(n*Math.cos(i),a,n*Math.sin(i))},Oe=null,de=null,Ce=null,zo=null,oe=0,st,nt,De,gl=null,$a=[],Ma=3072,ot=Ht(1);var ke=null,ti=null,oi="",ai="",wl=e=>{let t=0;for(let o=0;o<e.length;o+=97)t+=e[o];return e.length+":"+t};function Ei(){if(q||!A||!ke)return;let e=wl(A.h);if(ti===ke&&oi===e)return;ti=ke,oi=e;let{nx:t,nz:o,px:a}=Cn(A,ke),n=new L(a,t,o);Object.assign(n,{minFilter:O,magFilter:O,needsUpdate:!0}),Ao[0]!==Pa&&Ao[0].dispose(),Ao[0]=n;let i=ke.length,r=new Float32Array(i*3),l=new Float32Array(i*4);ke.forEach(([s,c,u,f,m,d,h],p)=>{r.set([s,c-.06,u],p*3),l.set([f,m,d,Math.sqrt(h)],p*4)}),fe.visible=i>0,fe.geometry.dispose(),fe.geometry=new We().setAttribute("position",new X(r,3)).setAttribute("tone",new X(l,4))}function yl(){let{nx:e,nz:t}=A;Oe?.dispose(),zo?.dispose();for(let o of[de,Ce])o&&(o.texture===Dt[0]||o.texture===Ot[0]?$a.push(o):o.dispose());zo=new L(A.h,e,t,qo,B),zo.needsUpdate=!0,Oe=Sa(0,e*4,t*4,0,{type:ie,minFilter:Ne,magFilter:Ne,depthBuffer:!1}),de=Sa(0,e,t,ae,Nn),Ce=Sa(0,e,t,0,{...Nn,format:vt,type:ie}),El();for(let o of[st,nt,De]){let a=o.uniforms;a.uH&&(a.uH.value=zo),a.uG?.value.set(A.x0,A.z0,A.c,0),a.uSum&&(a.uSum.value=Oe.texture),a.uCells&&(a.uCells.value=[e,t])}}function El(){if(st)return;let e=`uniform sampler2D uH; uniform vec4 uG; uniform ivec2 uCells; float heightOf(int l){ return 1.5*(exp2(float(l)/${ni(ri)})-1.); }`,t=[1,1];if(st=re({uH:null,uG:new x,uCells:t,uMap:ot.depthTexture,uR:new ue,uU:new ue,uD:new ue,uC:new x,uZ:new I},`${e} uniform sampler2DShadow uMap; uniform vec3 uR,uU,uD; uniform vec4 uC; uniform vec2 uZ;
    void main(){ ivec2 n=uCells,p=ivec2(gl_FragCoord.xy),q=p/n,c=p-q*n; float h=max(heightOf(q.y*4+q.x),.35); vec3 P=vec3(uG.x+float(c.x)*uG.z,texelFetch(uH,c,0).r+h,uG.y+float(c.y)*uG.z); P+=uD*.35; vec2 u=(vec2(dot(P,uR),dot(P,uU))-uC.xy)*uC.z+.5; float zz=(uZ.x-dot(P,uD))*uZ.y;
#ifdef REV
      zz=1.-zz;
#endif
      float a=texture(uMap,vec3(u,zz));
      o=vec4(.4886*uD,.2821)*a; }`,{defines:Ha?{REV:""}:{},blending:Ie,blendSrc:Te,blendDst:Te,blendSrcAlpha:Te,blendDstAlpha:Te,transparent:!0}),nt=re({uSum:null,uCells:t,uN:1,uL:0},`uniform sampler2D uSum; uniform float uN; uniform int uL; uniform ivec2 uCells;
    vec4 at(ivec2 c){ c=clamp(c,ivec2(0),uCells-1); return texelFetch(uSum,c+ivec2(uL%4,uL/4)*uCells,0)*uN; } // cells inside a building see nothing and would darken its walls: they take the value of their neighbours outside
    void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 s=at(c); if(s.a<.05){ vec4 t=vec4(0.); float w=0.; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec4 q=at(c+ivec2(i,j)); float k=q.a<.05?0.:1./float(i*i+j*j); t+=q*k; w+=k; } if(w>0.) s=t/w; }
      o=vec4(s.x/.767*.5+.5,s.y/1.535,s.z/.767*.5+.5,s.a/1.772); }`),H){De=re({uH:null},`uniform sampler2D uH;
      void main(){ o=vec4(texelFetch(uH,ivec2(gl_FragCoord.xy),0).r-60.,0.,0.,1.); }`);return}De=re({uH:null,uG:new x,uCells:t,uSun:di[2],uSum:null,uL:new x,uZ:new I,uKnown:0},`${e} uniform sampler2DShadow uSun; uniform sampler2D uSum; uniform vec4 uL; uniform vec2 uZ; uniform float uKnown;
    const vec3 sx=${rt(C.r)},sy=${rt(C.u)},sz=${rt(C.d)};
    void main(){ ivec2 n=uCells,c=ivec2(gl_FragCoord.xy); float h=texelFetch(uH,c,0).r,t=0.,w=0.; for(int i=0;i<28;i++){ float a=float(i)*2.39996,r=sqrt((float(i)+.5)/28.)*9.; vec2 d=r*vec2(cos(a),sin(a)); ivec2 q=clamp(c+ivec2(round(d/uG.z)),ivec2(0),n-1); float k=uKnown>0.&&texelFetch(uSum,q,0).a*uKnown<.05?.02:1.;
        vec3 P=vec3(uG.x+float(c.x)*uG.z+d.x,texelFetch(uH,q,0).r+.4,uG.y+float(c.y)*uG.z+d.y); float zz=(uZ.x-dot(P,sz))*uZ.y;
#ifdef REV
        zz=1.-zz;
#endif
        t+=k*texture(uSun,vec3((vec2(dot(P,sx),dot(P,sy))-uL.xy)*uL.z+.5,zz)); w+=k; } o=vec4(h-60.,t/w,0.,1.); }`,{defines:Ha?{REV:""}:{}})}function bl(e){let t=li(e)?Bo:Wt;for(let o of[He[0],He[1],He[2],ot])o&&(o.depthTexture.compareFunction=t,e.initRenderTarget(o))}var Rl=e=>{let t=new Ge;for(let o of[st,nt,De]){let a=new ze(Mo.geometry,o);a.frustumCulled=!1,t.add(a)}return e.compileAsync(t,ko).catch(o=>console.warn("하늘빛 셰이더를 미리 만들지 못함",o))},it=null;async function Mf(e,t){if(!H||q)return t();if(it=await br("sky-light",async()=>(await t(),null),{pack:()=>Tl(e),unpack:o=>o}),!!it)try{await t()}finally{it=null}}function Tl(e){if(!te||!de||Dt[0]!==de.texture||oe<at)return null;let{nx:t,nz:o}=A,a=t*o*4,n=new Uint8Array(12+a*ae),i=e.getContext();new Uint32Array(n.buffer,0,3).set([t,o,ae]);for(let r=0;r<ae;r++)e.setRenderTarget(de,r),i.readPixels(0,0,t,o,i.RGBA,i.UNSIGNED_BYTE,n.subarray(12+a*r,12+a*(r+1)));return e.setRenderTarget(null),n}function Sl(e){let{nx:t,nz:o}=A,[a,n,i]=new Uint32Array(it,0,3);if(a!==t||n!==o||i!==ae)return console.error(`/cars/_/baked/sky-light ${a} x ${n} x ${i}: the ground here has ${t} x ${o} x ${ae}`),!1;let r=new W(new Uint8Array(it,12),t,o,ae);Object.assign(r,{minFilter:O,magFilter:O,needsUpdate:!0}),e.initTexture(r),r.source.data={width:t,height:o,depth:ae},de.dispose(),de={texture:r,dispose:()=>r.dispose()},ye(e,De,Ce),Dt[0]=r,Ot[0]=Ce.texture;for(let l of $a.splice(0))l.dispose();return oe=at,!0}async function kf(e){bl(e),!q&&(A||fl({x0:-512,z0:-512,nx:32,nz:32,c:32,h:new Float32Array(1024)}),yl(),Ei(),oe=0,!(it&&Sl(e))&&(e.setRenderTarget(Oe),e.setClearColor(0,0),e.clear(),e.setRenderTarget(null),await(gl??=Rl(e))))}var Hf=()=>!!(te&&Oe&&oe<at);function Of(e,t,o=2){for(ot.width!==Ma&&ot.setSize(Ma,Ma);o--&&oe<at;oe++){ce.sky++;let n=si(xl(oe)),i=xi(n);Ca(e,t,ot,n,i.cx,i.cy,i.R,i.z0,i.z1,!1);let r=st.uniforms;r.uR.value.copy(n.r),r.uU.value.copy(n.u),r.uD.value.copy(n.d),r.uC.value.set(i.cx,i.cy,.5/i.R,0),r.uZ.value.set(i.z1,1/(i.z1-i.z0)),ye(e,st,Oe)}if(![8,24,at].includes(oe))return!1;let a=2*Math.PI/oe;nt.uniforms.uN.value=a;for(let n=0;n<ae;n++)nt.uniforms.uL.value=n,ye(e,nt,de,n);if(!H){let n=De.uniforms;n.uL.value.fromArray(Da,8),n.uZ.value.set(U[0],U[1]),n.uKnown.value=a}(!H||Ot[0]!==Ce.texture)&&ye(e,De,Ce),Dt[0]=de.texture,Ot[0]=Ce.texture;for(let n of $a.splice(0))n.dispose();return oe===at&&(ot.setSize(1,1),Oe.dispose()),!0}var Cf=()=>{Oa=NaN};var $t=[32,20],ut=-20,_t=32,Do={on:!0,exact:!1,day:H?0:.4,dim:-4.5,bright:0,share:.85,bend:.75,most:9,least:-3,toLight:1,toDark:1.5},bi=(e,t)=>e<=-t?0:e>=t?e:(e+t)**2/(4*t),zl=(e,t=Do)=>t.on?Math.min(t.most,Math.max(t.least,t.day+t.share*(bi(t.dim-t.day/t.share-e,t.bend)-bi(e-t.bright,t.bend)))):0,Al=(e,t,o,a=Do)=>t+(e-t)*Math.exp(-o/(t<e?a.toLight:a.toDark));var Ia=12,Ho=2**Ia-1,Na=.01,Ll=.1,lt=0,be=0,Ri=0,Re=!0,zi=null,qa=null,Pt=null,Oo=null,ct=!1,Co=!1,Ti=-1e9,Ai=new URLSearchParams(globalThis.location?.search||"").has("tool"),Li=`vec4 pack(float x){ float q=clamp((x-(${ut}.))/${_t}.,0.,1.)*65535.,hi=floor(q/256.); return vec4(hi/255.,floor(q-hi*256.)/255.,0.,1.); }`,Fi=`float open(vec4 c){ return float(${ut})+${_t}.*(floor(c.r*255.+.5)*256.+floor(c.g*255.+.5))/65535.; }`,_a=re({uShot:null,uE:1},`uniform sampler2D uShot; uniform float uE; ${Rt}${Li}
  void main(){ float s=0.; vec2 cell=1./vec2(${$t.map(e=>e+".").join(",")}); for(int j=0;j<6;j++) for(int i=0;i<6;i++){ vec3 c=texture(uShot,v+(vec2(i,j)-2.5)/6.*cell).rgb; s+=log2(max(dot(lightOf(decode(c)),vec3(.2126,.7152,.0722))/uE,exp2(${ut}.))); } o=pack(s/36.); }`),Si=re({uGrid:null},`uniform sampler2D uGrid; ${Li}${Fi} void main(){ float s=0.,n=0.; for(int j=0;j<${$t[1]};j++) for(int i=0;i<${$t[0]};i++){ vec2 p=(vec2(i,j)+.5)/vec2(${$t.map(e=>e+".").join(",")})*2.-1.; float k=exp(-1.5*dot(p,p)); s+=k*open(texelFetch(uGrid,ivec2(i,j),0)); n+=k; } o=pack(s/n); }`),Ba=re({uOne:null,uBit:0},`uniform sampler2D uOne; uniform int uBit; ${Fi} void main(){ int q=int((open(texelFetch(uOne,ivec2(0),0))-(${ut}.))/${_t}.*${Ho}.+.5); if(((q>>uBit)&1)==0) discard; o=vec4(1.); }`),Fl=new Set,Mi=e=>{zi=e,be=Math.min(zl(e),...[...Fl].map(t=>t.most))},qt=e=>{lt=e},ki=()=>2**lt,_f=(e=null)=>{Re=!0,Co=ct,e!==null&&Do.on&&qt(e)};function Ml(e,t,o=!1){if(!o&&(ct||!Re&&!V.past(Ti,Ll)))return;Ti=V.picture;let a=e.getContext(),n=(i,r)=>new Ue(i,r,{depthBuffer:!1,minFilter:Ne,magFilter:Ne});if(qa||=n(...$t),Pt||=[n(1,1),n(1,1)],Oo||=Array.from({length:Ia},()=>a.createQuery()),_a.uniforms.uShot.value=t,_a.uniforms.uE.value=ge[4],ye(e,_a,qa),Si.uniforms.uGrid.value=qa.texture,ye(e,Si,Pt[0]),Ba.uniforms.uOne.value=Pt[0].texture,o||Do.exact){let i=new Uint8Array(4);e.readRenderTargetPixels(Pt[0],0,0,1,1,i),Mi(ut+_t*Math.round((i[0]*256+i[1])/65535*Ho)/Ho),!o&&(Re||Ai)&&(Re=!1,qt(be));return}ye(e,Ba,Pt[1],void 0,i=>{for(let r=0;r<Ia;r++)Ba.uniforms.uBit.value=r,a.beginQuery(a.ANY_SAMPLES_PASSED,Oo[r]),i(),a.endQuery(a.ANY_SAMPLES_PASSED)}),ct=!0}function Bf(e,t=V.picture*1e3){let o=e.getContext(),a=Math.min(.1,(t-Ri)/1e3);if(Ri=t,ct&&o.getQueryParameter(Oo.at(-1),o.QUERY_RESULT_AVAILABLE)){if(ct=!1,Co)return Co=!1,!0;if(Mi(ut+_t*Oo.reduce((n,i,r)=>n+(o.getQueryParameter(i,o.QUERY_RESULT)?2**r:0),0)/Ho),(Re||Ai)&&(Re=!1,Math.abs(be-lt)>Na))return qt(be),!0}return Re||zi===null||Math.abs(be-lt)<=Na?!1:(qt(Al(lt,be,a)),!0)}function If(e,t){Ml(e,t,!0),Re=!1,Co=ct;let o=Math.abs(be-lt)>Na;return o&&qt(be),o}var kl=.0142,Hl=34,Ol=14e3,qe=.225,Cl=2.6,Bt=1.44/2**3.5,Dl=Ol/Hl**2,$e=7,Pe=.75,ft=12.8,Pl=e=>{let t=Math.max(0,1-(e/$e)**2);return ft/(1+ft*e**(1/qe))*t*t},$l=Array.from({length:400},(e,t)=>(t+.5)/400*$e).reduce((e,t)=>e+Pl(t)*2*Math.PI*t*$e/400,0).toFixed(2),Ua={veil:.085,streak:3e-4,needles:.065},Ci=Math.PI/180,ql=12,Hi=.012,_l=2.5;var Po={part:.78,face:[.6,1.8],hot:.9,half:400};var G=8,Bl=.1;var It=new Set,Wa=new L(new Float32Array(8*G),2*G,1,M,B);Wa.needsUpdate=!0;var Di=new X(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),Pi=new X(new Uint16Array([0,1,2,0,2,3]),1),Il=(e,t)=>`uniform sampler2D uDots; uniform vec4 uRun,uCd,uRed; /* uRun: s, m the drawn decks lie over the lanes, x and z of what the live traffic is made round; uCd: beside the beam, in the beam, tail, brake; uRed: the red, and how steeply the beam ends upwards */
  vec4 dotAt(float i){ int n=int(i); return texelFetch(uDots,ivec2(n&${dt-1},n>>${Math.log2(dt)}),0); }
  bool flows(out vec4 at,out vec4 way,out vec4 tone){ float p=sin(aAt.z*${e.toFixed(7)}+uRun.x*${t.toFixed(7)}),s=mod(aAt.z+aWay.x*uRun.x+aWay.y*p,aAt.y),h=dotAt(aAt.x).w,i=floor(s/h); vec3 a=dotAt(aAt.x+i).xyz,b=dotAt(aAt.x+i+1.).xyz; at=vec4(mix(a,b,s/h-i)+vec3(0.,uRun.y+.7,0.),0.);
    vec3 to=uEye-at.xyz; float d=length(to),c=dot(to,normalize(b-a))/d,there=smoothstep(aWay.w-60.,aWay.w-10.,distance(at.xz,uRun.zw))*min(1.,min(s,aAt.y-s)/30.); if(there<=0.) return false;
    bool comes=c>0.; float cd=comes?(uCd.x+uCd.y*pow(c,12.)/(1.+pow(max(0.,to.y/d)/uRed.w,2.)))*min(1.,4.*c):(uCd.z+uCd.w*smoothstep(-.15,.15,p+aWay.z))*min(1.,-2.*c); way=vec4(to/d,0.); tone=vec4(comes?aTone.rgb:uRed.rgb,cd*there*aTone.w); return true; }`,dt=1024,Kf=2**(.5/qe),Oi=1/qe-1,Nl=e=>`sqrt(1.8+2.13*${e}*${e})`,Ga=1.35;var Ul=(e,t="")=>`precision highp float; precision highp sampler2D; in vec3 position; in vec4 aAt,aWay,aTone; ${t?"const vec2 aFace=vec2(0.);":"in vec4 aLong; in vec2 aFace; uniform sampler2D uBends;"} ${e}
  uniform mat4 uSees,uMove; uniform vec3 uEye; uniform vec2 uBlur,uKm; uniform float uOpen,uUnit,uFocus; uniform vec3 uLook;
  out vec2 v,vAt; flat out vec2 vGo; flat out vec4 vTone; flat out vec4 vSize; flat out vec4 vGlow; flat out vec3 vFlaw; flat out vec3 vLine; flat out vec4 vSee; flat out vec3 vFace; flat out vec4 vBend0,vBend1,vBend2,vBend3;
  float dice(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float slow(vec2 p){ vec2 i=floor(p),f=p-i; f*=f*(3.-2.*f); return mix(mix(dice(i),dice(i+vec2(1.,0.)),f.x),mix(dice(i+vec2(0.,1.)),dice(i+vec2(1.)),f.x),f.y); }
  ${t}
  void main(){ v=vec2(0.); vLine=vec3(0.); vSee=vec4(1.); vFace=vec3(1.,0.,1.); vBend0=vBend1=vBend2=vBend3=vec4(0.); gl_Position=vec4(2.,2.,2.,1.); vec4 At=aAt,Way=aWay,Tone=vec4(aTone.rgb,max(aTone.w,1e-4)); ${t&&"if(!flows(At,Way,Tone)) return;"} vec4 p=uSees*vec4(At.xyz,1.); float z=-p.z; if(z<uLens.z||At.w<uKm.x||At.w>uKm.y) return; ${t&&"if(abs(p.x)>.55*uLens.x*z||abs(p.y)>.55*uLens.y*z) return; /* so far off it is a small thing: beside the picture it is out of it */"}
    vec2 at=(p.xy/z/uLens.xy+.5)*uPx.xy; float lie=0.,part=1.; /* how much of it looks this way */ ${t?"":`vec3 Q[${G}]; vec2 S[${G}],runs=vec2(1.,0.),half2=vec2(0.); int m=0; bool ring=false; /* its points, before the eye and on the picture; the way it runs, and half of what it takes up along that and across */
    if(aLong.w>0.){ int row=int(aLong.w)-1; vec4 a=texelFetch(uBends,ivec2(0,row),0); m=int(a.w); for(int i=0;i<m;i++) Q[i]=(uSees*vec4(texelFetch(uBends,ivec2(i,row),0).xyz,1.)).xyz; ring=a.xyz==texelFetch(uBends,ivec2(m-1,row),0).xyz;
      if(texelFetch(uBends,ivec2(${G},row),0).w>0.){ /* which way it looks at each of them: shown() */ float T[${G}],all=0.,left=0.; for(int i=0;i<m;i++){ T[i]=dot(texelFetch(uBends,ivec2(${G}+i,row),0).xyz,normalize(uEye-texelFetch(uBends,ivec2(i,row),0).xyz))-${Bl.toFixed(3)}; if(i>0) all+=distance(Q[i],Q[i-1]); }
        if(ring){ int s=-1; for(int i=0;i<m-1;i++) if(T[i]<=0.&&T[(i+1)%(m-1)]>0.) s=i; if(s>=0){ vec3 R[${G}]; float U[${G}]; for(int i=0;i<m;i++){ int j=(s+i)%(m-1); R[i]=Q[j]; U[i]=T[j]; } for(int i=0;i<m;i++){ Q[i]=R[i]; T[i]=U[i]; } ring=false; } }
        int a=-1,b=-1; for(int i=0;i<m;i++) if(T[i]>0.){ if(a<0) a=i; b=i; } if(a<0) return;
        if(a>0||b<m-1){ if(a>0){ Q[a-1]=mix(Q[a-1],Q[a],T[a-1]/(T[a-1]-T[a])); a--; } if(b<m-1){ Q[b+1]=mix(Q[b],Q[b+1],T[b]/(T[b]-T[b+1])); b++; } m=b-a+1; for(int i=0;i<m;i++){ Q[i]=Q[i+a]; if(i>0) left+=distance(Q[i],Q[i-1]); } part=left/max(all,1e-4); p.xyz=.5*(Q[(m-1)/2]+Q[m/2]); z=-p.z; if(z<uLens.z) return; at=(p.xy/z/uLens.xy+.5)*uPx.xy; } }
    } else if(dot(aLong.xyz,aLong.xyz)>0.){ vec3 h=mat3(uSees)*aLong.xyz; m=2; Q[0]=p.xyz-h; Q[1]=p.xyz+h; }
    if(m>0){ for(int i=0;i<m;i++){ Q[i].z=min(Q[i].z,-uLens.z); S[i]=(Q[i].xy/-Q[i].z/uLens.xy+.5)*uPx.xy; if(i>0) lie+=distance(S[i],S[i-1]); } for(int i=m;i<${G};i++) S[i]=S[m-1];
      if(lie>.25){ vec2 c=S[m-1]-S[0],lo=vec2(1e9),hi=vec2(-1e9); float n=length(c); if(n>.01) runs=c/n; for(int i=0;i<m;i++){ vec2 o=vec2(dot(S[i],runs),dot(S[i],vec2(-runs.y,runs.x))); lo=min(lo,o); hi=max(hi,o); } half2=.5*(hi-lo); vec2 o=.5*(lo+hi); at=runs*o.x+vec2(-runs.y,runs.x)*o.y; vBend0=vec4(S[0]-at,S[1]-at); vBend1=vec4(S[2]-at,S[3]-at); vBend2=vec4(S[4]-at,S[5]-at); vBend3=vec4(S[6]-at,S[7]-at); } else lie=0.; }`}
    vec3 to=uEye-At.xyz; float d=length(to),c=dot(to/d,Way.xyz); bool wall=Way.w>0.; vec3 along=wall?normalize(vec3(Way.z,1e-6,-Way.x)):vec3(0.); float ca=dot(to/d,along),sine=sqrt(max(0.,1.-ca*ca)),share=wall?(${.25}+${.75}*max(0.,c))*(${.1.toFixed(4)}+${Tt.toFixed(4)}*sine):smoothstep(.05,.6,c); /* from the side a lens shows nothing */ share*=part; if(share<=0.) return; if(!wall) share*=exp(-d*${(3.912/Vo).toExponential(4)}); /* the air on the way */
    float open=uOpen*uUnit/${Bt.toFixed(6)},core=.5*${kl}*pow(Tone.w*share/(d*d)*open/${Dl.toFixed(4)},${qe})*uFocus,parts=1.,all=core; if(lie>0.) for(int i=0;i<3;i++){ parts=1.+lie/(${Ga}*max(core,${Pe})); core=all*pow(parts,-${qe}); } float k=min(1.,core*core/${(Pe*Pe).toFixed(4)}),wide=wall?.5*${Cl.toFixed(1)}/z*uFocus:0.; core=max(core,${Pe}); float lit=Tone.w*share/(d*d)*uOpen*uUnit; k*=min(1.,lit/parts*uFocus*uFocus/(${$l}*core*core*k)); /* no more than came in */
    float own=wall?0.:.5*max(0.,-Way.w)/z*uFocus,far1=max(1.,.7*own),whole=!wall&&aFace.x<0.?smoothstep(${Po.face.map(o=>o.toFixed(2)).join(",")},own):0.,half1=own; { float a=core*core/(core*core+own*own); k*=lie>0.?a:a*a; core/=sqrt(a); own=sqrt(a); } /* a lamp larger than its disc; own from here on: how much of a point it is */
    if(whole>0.){ /* its face is seen: WITHIN, heat() */ float high=max(1e-3,-Way.w),glow=Tone.w*share*min(uOpen*uUnit,${Bt.toFixed(5)}) /* an eye wide open in the dark makes a tail lamp no brake lamp */ /max(1e-4,lie>0.?high*max(high,lie*z/uFocus):.785*high*high); core=mix(core,max(${Pe},${Po.part.toFixed(2)}*half1),whole); k=mix(k,${Po.hot.toFixed(2)}*glow*glow/(glow*glow+${(Po.half**2).toFixed(1)}),whole); all=mix(all,core,whole); parts=lie>0.?1.+lie/(${Ga}*core):1.; own*=1.-whole; }
    lit/=1.+lit/${_l.toFixed(1)}; float deg=uFocus*${Ci.toFixed(6)},most=uLook.x*5.*lit,R=wall?0.:deg*min(${ql.toFixed(1)},sqrt(most/${Hi})); /* px: how far the veil goes */
    { float f=.5*abs(aFace.x)/z*uFocus,r2=f*f+${(Pe*Pe).toFixed(4)}; vFace=vec3(sqrt(r2),aFace.y*share*uOpen*(lie>0.?f/sqrt(r2):f*f/r2),1.+1.5*f*f/r2); } /* its face: as large as it is, never less than a dot, and what it has of light spread over that (a strip loses in its height alone); the rim is that of a dot, or sharp */
    float kw=min(1.,wide*wide/4.)*open; if(k<.004&&kw<.004&&R<1.&&vFace.y<.004) return;
    // seen: five places along the fitting, spread by a pixel, or over the face of a lamp near by, that somebody walks past. A wall that runs along with the look is one pixel further in nearer by as much as that pixel covers of it
    float slack=wall?.4+z*min(.5,1.5/(uFocus*max(sine,1e-3))):.4+z*.004,seen=0.; vec3 l=mat3(uSees)*along*Way.w;
    ${t?"":`if(lie>0.){ seen=1.; vec4 four; for(int i=0;i<4;i++){ float f=(.05+.3*float(i))*lie,run=0.; vec3 q=Q[0]; vec2 way=runs; for(int j=1;j<m;j++){ float l=distance(S[j],S[j-1]); if(f>=run&&l>0.){ q=mix(Q[j-1],Q[j],min(1.,(f-run)/l)); way=(S[j]-S[j-1])/l; } run+=l; } vec2 side=far1*vec2(-way.y,way.x),u=(q.xy/-q.z/uLens.xy+.5)*uPx.xy; float s=0.; for(int j=-1;j<2;j+=2) if(far(texelFetch(uDepth,clamp(ivec2(u+side*float(j)),ivec2(0),ivec2(uPx.xy)-1),0).r)>-q.z-slack) s+=.5; four[i]=s; } if(four==vec4(0.)) return; vSee=four; /* written once: an output picked by a counter is treated differently by some drivers */ } /* four places along it: what stands before a part of it hides that part */
    else`} for(int i=0;i<5;i++){ vec3 q=p.xyz+l*float(i-2)*.45; vec2 u=(q.xy/max(-q.z,uLens.z)/uLens.xy+.5)*uPx.xy+far1*(i==0?vec2(1.,0.):i==1?vec2(0.,1.):i==3?vec2(0.,-1.):i==4?vec2(-1.,0.):vec2(0.)); if(far(texelFetch(uDepth,clamp(ivec2(u),ivec2(0),ivec2(uPx.xy)-1),0).r)>-q.z-slack) seen+=.2; }
    if(seen<=0.) return;
    vec2 go=vec2(0.); if(wall&&uBlur.x>0.){ vec4 was=uMove*vec4(p.xyz,1.); if(was.w>0.){ go=(at-(was.xy/was.w*.5+.5)*uPx.xy)*uBlur.x; float n=length(go); go*=min(1.,uBlur.y/max(n,1e-3)); } } ${t?"":`if(lie>0.){ go=vec2(lie,ring?-float(m):float(m)); all=max(all,core); R=max(R,all*${$e.toFixed(1)}); vLine=vec3(parts*core/lie,parts/(1.+lie/(${Ga}*core)),smoothstep(.5,2.,lie/core)); }`} // drawn out like all that goes by (post.js); a lamp on another train goes its own way and stays round
    R=max(R,max(core*${$e.toFixed(1)},wide)); if(vFace.y>0.) R=max(R,2.6*vFace.x); float n=lie>0.?0.:length(go); vec2 e=n>.01?go/n:vec2(1.,0.),s=position.xy*vec2((wall?1.:1.5)*R+.5*n,R); ${t?"":"if(lie>0.){ e=runs; s=position.xy*(vec2(1.5*R,R)+half2); }"} vec2 on=at/(uPx.y*.11); vFlaw=vec3(slow(on),slow(on+19.7),slow(on+47.3)); float few=smoothstep(.25,1.,most/${Hi}); /* a weak or a far lamp has its rim and nothing else */ vGlow=wall||few<=0.?vec4(0.,1.,0.,0.):few*vec4(most,R/few,uLook.y*lit*uFocus*uFocus*own/parts,uLook.z*lit*5.*own/parts); vAt=e*s.x+vec2(-e.y,e.x)*s.y; vGo=go; vSize=vec4(core,lie>0.?-${$e.toFixed(1)}*all:wide,lie>0.?k:k/(1.+.64*n/core),kw/(1.+.64*n/max(wide,.01))); vTone=vec4(Tone.rgb,seen);
    gl_Position=vec4((at+vAt)*uPx.zw*2.-1.,0.,1.); }`,Gl=`${Rt} in vec2 vAt; /* v of the passes is not used */ flat in vec2 vGo; flat in vec4 vTone; flat in vec4 vSize; flat in vec4 vGlow; flat in vec3 vFlaw; flat in vec3 vLine; flat in vec4 vSee; flat in vec3 vFace; flat in vec4 vBend0,vBend1,vBend2,vBend3; uniform float uFocus;
  float upto(float t){ return t*pow(1.+pow(abs(t),${Oi.toFixed(3)}),-${(1/Oi).toFixed(4)}); } /* LINE: how much of an endless one lies on this side of here, -1 to 1 */
  float dice1(float n){ return fract(sin(n*12.9898)*43758.5453); }
  /* BENDS: the nearest place of a line: q: from there to here, u: how far along it that is, w: how far off it is, beside it. Before its first point and beyond its last one it goes on straight */
  void piece(vec2 a,vec2 b,bool first,bool last,inout float run,inout float best,inout vec2 q,inout float u,inout float w){ vec2 e=b-a,o=vAt-a; float l=length(e); if(l<=0.) return; e/=l; float t=dot(o,e),c=clamp(t,0.,l); vec2 n=o-e*c; float d=dot(n,n); if(d<best){ best=d; q=n; bool on=t<0.?first:t>l?last:true; u=run+(on?t:c); w=on?abs(dot(o,vec2(-e.y,e.x))):sqrt(d); } run+=l; }
  void main(){ float n=dot(vGo,vGo),lie=0.,u0=0.,u1=0.,w1=0.; vec2 q; bool bent=vLine.x>0.; if(bent){ lie=vGo.x; int m=int(abs(vGo.y)); bool ring=vGo.y<0.; float run=0.,best=1e12; piece(vBend0.xy,vBend0.zw,!ring,m==2&&!ring,run,best,q,u0,w1); if(m>2){ piece(vBend0.zw,vBend1.xy,false,m==3&&!ring,run,best,q,u0,w1); piece(vBend1.xy,vBend1.zw,false,m==4&&!ring,run,best,q,u0,w1); piece(vBend1.zw,vBend2.xy,false,m==5&&!ring,run,best,q,u0,w1); piece(vBend2.xy,vBend2.zw,false,m==6&&!ring,run,best,q,u0,w1); piece(vBend2.zw,vBend3.xy,false,m==7&&!ring,run,best,q,u0,w1); piece(vBend3.xy,vBend3.zw,false,!ring,run,best,q,u0,w1); } u0-=.5*lie; u1=ring?0.:u0; /* a ring has no ends */ }
    else q=vAt-(n>1e-4?vGo*clamp(dot(vAt,vGo)/n,-.5,.5):vec2(0.)); float r=length(q),a=r/vSize.x,b=a/${$e.toFixed(1)},w=vSize.y>0.?r/vSize.y:1.,rim=max(0.,1.-b*b),edge=max(0.,1.-w);
    float light=vSize.z*${ft.toFixed(1)}/(1.+${ft.toFixed(1)}*pow(a,${(1/qe).toFixed(3)}))*rim*rim+vSize.w*(.75*exp(-40.*w*w)+.3*exp(-7.*w*w))*edge*edge;
    float see=1.; if(bent){ float out1=max(0.,1.-r*r/(vSize.y*vSize.y)) /* its rim goes as far as that of one lamp with all its light */,g=w1/vSize.x,broad=${Nl("g")},B=.5*broad*vSize.x; /* over the whole of it */ light=mix(light*vLine.y,vSize.z*vLine.x*${ft.toFixed(1)}/(1.+${ft.toFixed(1)}*pow(g,${(1/qe).toFixed(3)}))*out1*out1*broad*.5*(upto((u1+.5*lie)/B)-upto((u1-.5*lie)/B)),vLine.z);
      vec4 on=max(vec4(0.),1.-abs(clamp((u0/lie+.45)/.3,0.,3.)-vec4(0.,1.,2.,3.))); see=dot(on,vSee); }
    if(vGlow.x>0.){ float deg=uFocus*${Ci.toFixed(6)},t=r/deg,R=vGlow.y,win=max(0.,1.-r*r/(R*R)),o1=vSize.x/deg; light+=vGlow.x*win*win*(lie>0.?(atan((.5*lie-u1)/(deg*sqrt(w1*w1/(deg*deg)+1.+o1*o1)))+atan((.5*lie+u1)/(deg*sqrt(w1*w1/(deg*deg)+1.+o1*o1))))*deg/(lie*sqrt(w1*w1/(deg*deg)+1.+o1*o1)):1./(t*t+1.+o1*o1));
      float x=abs(q.x)/deg,broad=max(.8,.45*vSize.x),y=q.y/max(.8,.45*vSize.x/(1.+1.2*x)),end=max(0.,1.-abs(q.x)/(1.5*R)); light+=vGlow.z*(.5+vFlaw.x)/(broad*deg*3.)*exp(-y*y)/(1.+2.2*x*x)*end*end; /* left and right, tapering */
      float u=(atan(q.y,q.x)/6.2831853+.5+.03*vFlaw.y)*17.,i=floor(u),off=(u-i-.3-.4*dice1(i+3.))*6.2831853/17.*r,h=mix(dice1(i),dice1(i+41.),vFlaw.z),fine=max(.8,.1*vSize.x); /* a needle in each of 17 sectors, most of them faint */
      light+=vGlow.w*h*h*h*exp(-off*off/(fine*fine))*.8/fine/(.25+t*t)*max(0.,1.-r/(.9*(.35+.65*h)*R)); }
    if(vFace.y>0.) light+=vFace.y*exp(-pow(r*r/(vFace.x*vFace.x),vFace.z)); light*=see; if(light<=.0008) discard; vec3 c=encode(filmOf(vTone.rgb*light*vTone.a)); /* channel by channel: the middle of a red lamp burns out towards orange, as on film */
    o=vec4(max(vec3(0.),c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.),1.); }`,$i=e=>{e.setIndex(null),e.deleteAttribute("position"),e.dispose()};function Xf(e=[],{most:t=e.length}={}){let o=()=>new Vt(new Float32Array(4*Math.max(1,t)),4),a=o(),n=o(),i=o(),r=o(),l=new Vt(new Float32Array(2*Math.max(1,t)),2),s=new Yt;s.setIndex(Pi),s.setAttribute("position",Di),s.setAttribute("aAt",a),s.setAttribute("aWay",n),s.setAttribute("aTone",i),s.setAttribute("aLong",r),s.setAttribute("aFace",l);let c=0,u=0,f=null,m=(h,p)=>{let v=f?.image,T=2*G;if(!v||h>=v.height){let w=new L(new Float32Array(4*T*(v?2*v.height:16)),T,v?2*v.height:16,M,B);v&&(w.image.data.set(v.data),f.dispose()),f=w}let E=f.image.data;p.forEach((w,S)=>{let g=4*(h*T+S),D=g+4*G,P=w.length>5;for(let z=0;z<3;z++)E[g+z]=w[z],E[D+z]=P?w[z+3]:0;E[g+3]=p.length,E[D+3]=+P}),f.needsUpdate=!0},d={geometry:s,visible:!0,unit:Bt,km:new I(-1e9,1e9),get bends(){return f},range(h,p){d.km.set(h,p)},put(h){let p=Math.min(h.length,t),v=0,T=0,E=0;for(let g=0;g<p;g++){let{at:D,to:P,cd:z,colour:_e,spread:$o,half:he=0,size:$=0,km:Be=0,long:y,line:me,face:ht=0,wide:mt=0,lit:b=!1}=h[g];ht>0||b?(l.setXY(g,b?-Math.max(mt,1e-4):mt,ht),T=g+1):g<u&&l.setXY(g,0,0),me?(m(E++,me),r.setXYZW(g,0,0,0,E),v=g+1):y?(r.setXYZW(g,y[0],y[1],y[2],0),v=g+1):g<c&&r.setXYZW(g,0,0,0,0),a.setXYZW(g,D[0],D[1],D[2],Be),n.setXYZW(g,P[0],P[1],P[2],$o==="tube"?Math.max(he,.01):-$),i.setXYZW(g,_e[0],_e[1],_e[2],z)}s.instanceCount=p;for(let g of[a,n,i])g.clearUpdateRanges(),g.addUpdateRange(0,4*p),g.needsUpdate=p>0;let w=Math.min(p,Math.max(v,c));w&&(r.clearUpdateRanges(),r.addUpdateRange(0,4*w),r.needsUpdate=!0),c=p<c?Math.max(v,c):v;let S=Math.min(p,Math.max(T,u));S&&(l.clearUpdateRanges(),l.addUpdateRange(0,2*S),l.needsUpdate=!0),u=p<u?Math.max(T,u):T},dispose(){It.delete(d),$i(s),f?.dispose()}};if(!e.length)for(let h of[a,n,i,r,l])h.setUsage(Io);return d.put(e),It.add(d),d}function Yf({dots:e,cars:t,waves:o,beats:a,cd:n,red:i}){let r=t.length,l=new Float32Array(4*r),s=new Float32Array(4*r),c=new Float32Array(4*r),u=new Yt,f=new Float32Array(4*dt*Math.max(1,Math.ceil(e.length/4/dt)));f.set(e),t.forEach((h,p)=>{l.set([h.first,h.len,h.at,0],4*p),s.set([h.v,h.wave,h.brakes,h.from],4*p),c.set([...h.colour,h.lamps],4*p)}),u.setIndex(Pi),u.setAttribute("position",Di);for(let[h,p]of[["aAt",l],["aWay",s],["aTone",c]])u.setAttribute(h,new Vt(p,4));u.instanceCount=r;let m=new L(f,dt,f.length/4/dt,M,B);m.needsUpdate=!0;let d={geometry:u,visible:!0,unit:Bt,km:new I(-1e9,1e9),flow:{uDots:m,uRun:new x(0,0,0,0),uCd:new x(n.side,n.beam,n.tail,n.brake),uRed:new x(...i,n.rise),waves:o,beats:a},run(h,p,v,T){d.flow.uRun.set(h,p,v,T)},dispose(){It.delete(d),$i(u),m.dispose()}};return It.add(d),d}function Qf(e,t,o){let a={uDepth:null,uLens:t,uPx:o,uSees:new pe,uMove:new pe,uEye:new R,uBlur:new I,uKm:new I,uOpen:1,uUnit:Bt,uFocus:1,uLook:new R,uBends:Wa},n=(f,m)=>re({...a,...f},Gl,{transparent:!0,blending:Ie,blendEquation:Nt,blendSrc:Te,blendDst:Qa,vertexShader:Ul(e,m)}),i=n(),r=i.uniforms,l=new ze(new Yt,i),s=new Ge,c=null,u=f=>{if(!c){c=n({uDots:null,uRun:null,uCd:null,uRed:null},Il(f.waves,f.beats));for(let m in a)c.uniforms[m]=r[m]}for(let m of["uDots","uRun","uCd","uRed"])c.uniforms[m].value=f[m];return c.defines!==i.defines&&(c.defines=i.defines,c.needsUpdate=!0),c};return l.frustumCulled=!1,s.add(l),s.matrixWorldAutoUpdate=!1,{material:i,flows:u,draw(f,m,d,h){let p=0;for(let v of It)!v.visible||!v.geometry.instanceCount||(p++||(r.uSees.value.copy(m.matrixWorldInverse),r.uEye.value.setFromMatrixPosition(m.matrixWorld),r.uMove.value.copy(d),r.uBlur.value.copy(h),r.uOpen.value=ki(),r.uLook.value.set(Ua.veil,Ua.streak,Ua.needles),r.uFocus.value=o.y*m.projectionMatrix.elements[5]/2),l.geometry=v.geometry,r.uUnit.value=v.unit,r.uBends.value=v.bends??Wa,r.uKm.value.copy(v.km),l.material=v.flow?u(v.flow):i,l.material.uniformsNeedUpdate=!0,f.render(s,ko));return p}}}export{Rr as a,H as b,Zl as c,F as d,Vo as e,jo as f,se as g,J as h,ge as i,Rt as j,Jl as k,ao as l,ec as m,ro as n,Wu as o,ju as p,bo as q,df as r,Tf as s,li as t,Sf as u,al as v,zf as w,Af as x,fe as y,vi as z,ul as A,Kn as B,Xn as C,ml as D,Lf as E,ce as F,Ff as G,ko as H,ye as I,ei as J,re as K,bl as L,Mf as M,kf as N,Hf as O,Of as P,Cf as Q,Do as R,Ai as S,ki as T,_f as U,Ml as V,Bf as W,If as X,Kf as Y,Xf as Z,Yf as _,Qf as $};
