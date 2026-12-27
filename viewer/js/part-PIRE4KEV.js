import{h as jt,j as Io,s as pr,t as vr,u as xr,z as gr}from"./part-2PL6EQPX.js";import{a as I}from"./part-LJP432LP.js";import{a as ht,b as Vt,d as Bo,e as fr,f as dr,g as ue,h as hr,p as mr}from"./part-EY4H6OBZ.js";import{$d as G,$f as lr,A as Wa,Aa as st,Ac as It,Ad as ye,B as ge,C as Va,D as ja,Dc as Po,Dd as Oe,Fa as Ka,Fd as _o,Ga as ee,Gc as Oo,Ha as we,Hd as U,Pa as B,Pc as Ya,Qa as Xa,Sa as Co,Sd as qe,Ua as lt,Xd as Ja,ac as Do,ae as Ee,ag as cr,de as P,ed as D,eg as $o,eh as dt,fe as ut,gd as y,gh as _e,he as er,hg as ft,ig as ur,ke as tr,lg as Wt,md as Za,mf as Nt,n as Ua,na as J,nd as g,nf as nr,oa as $t,oe as or,of as Ut,pd as Pe,pe as ar,pf as Gt,q as Ga,qa as De,qd as qo,sd as te,t as Ce,td as Qa,tf as ir,ud as ce,uf as sr,v as _t,va as F,xd as ct,ya as Bt,ze as rr}from"./part-LBC2TK5V.js";import{a as Ai}from"./part-AJJ3ULMT.js";var wr={unit:.00017578125};var yr=`vec3 ownLight=vec3(0.); vec3 rods(vec3 x){ const vec3 W=vec3(.2126,.7152,.0722); float cd=coneLight(),y=dot(x,W),m=clamp(.767+.1448*log(max(y*cd,1e-6)),0.,1.); vec3 own=min(ownLight,x); return cd>0.?own+mix(vec3(y-dot(own,W)),x-own,m*m):x; }
`;var Kt="float rowOf(float p,float d,float w){ w=max(w,1e-4); float a=p+.5*(d+w),b=p+.5*(d-w); return clamp((floor(a)*d+min(fract(a),d)-floor(b)*d-min(fract(b),d))/w,0.,1.); }";var Yt=["paint","cloth","velvet","marble","vinyl","carpet","frp","steel","plate","grille","lens"],Er=e=>Yt.includes(e)?"solid":e,No=()=>({uProbe:{value:null},uProbeAt:{value:new g},uProbeLo:{value:new g(0,0,0,6)},uProbeHi:{value:new g},uPrint:{value:null}}),Xt=e=>new ye(e);function br(e,t){let o=t.fin,a=e.userData.fin={uFA:{value:new g(...o.a||[0,0,0,0])},uFB:{value:new g(...o.b||[0,0,0,0])},uFC:{value:Xt(o.ink||"#ffffff")},uFD:{value:Xt(o.ink2||"#000000")},uCell:{value:new g(...o.cell||[0,0,1,1])},uFW:{value:new g(...o.w||[0,0,1,0])},uKind:{value:Yt.indexOf(o.k)},uSheen:{value:Xt(o.sheen||"#000000")}};if(o.scatter!==void 0){if(o.k!=="velvet")throw Error("scatter is of velvet, not of "+o.k);a.uFA.value.z=o.scatter}if(o.etched!==void 0){let n=["flower","ring"].indexOf(o.etched)+1;if(o.k!=="steel"||!n)throw Error("Unknown etching "+o.etched+" on "+o.k);a.uFA.value.set(a.uFA.value.x,o.pitch??.04,n,o.rough??2.2),a.uFB.value.x=o.matte??.6}if(o.lines){let n=o.lines;if(o.k!=="glass")throw Error("lines are printed on glass, not on "+o.k);a.uFA.value.set(a.uFA.value.x,n.every,n.share,n.thick??n.share),a.uFB.value.set(...n.plane??[0,0,.001],0),a.uFW.value.set(n.first??0,n.top,n.fade??.1,0)}return o.sheen&&(e.sheen=1,e.sheenColor=Xt(o.sheen),e.sheenRoughness=o.sheenR??.5),o.k==="print"&&(e.flatShading=!0,e.alphaToCoverage=!0),o.k==="shade"&&(Object.assign(e,{transparent:!0,depthWrite:!1,blending:Ce,blendEquation:_t,blendSrc:Wa,blendDst:Va,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),e.userData.glass=1,e.userData.order=1),a}var Fi=Kt+`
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
`;function Rr(e,t,o,a,n=!1){Object.assign(e.uniforms,a,o.userData.fin);let s=e.vertexShader,r=e.fragmentShader;s=s.replace("#include <common>",`#include <common>
varying vec3 vVl,vRw0,vRw1,vRw2;`).replace("vW=(modelMatrix*wq).xyz;",`vW=(modelMatrix*wq).xyz; { mat3 R=mat3(modelMatrix);
      #ifdef USE_BATCHING
      R=R*mat3(batchingMatrix);
      #endif
      vRw0=R[0]; vRw1=R[1]; vRw2=R[2]; vVl=transpose(R)*(vW-cameraPosition); }`),r=r.replace("//finish",`#define PROBE_LEVEL ${n?"ROOM_LEVEL":"1."}
#define PROBE_GAIN ${n?"roomGain()":"1."}
#define PROBE_LAMPS ${n?"lampGloss(p,r,fNl,a,fTurn)":"0."}
`+Fi);let l={cloth:`{ vec3 w=fw3(n); float d=uFA.w<.5?w.x*fDots(q.zy,uFA.x,uFA.y,uFA.z)+w.y*fDots(q.xz,uFA.x,uFA.y,uFA.z)+w.z*fDots(q.xy,uFA.x,uFA.y,uFA.z):w.x*fPlanes(q.zy,uFA.x,uFA.w>1.5?1.45:1.)+w.y*fPlanes(q.xz,uFA.x,uFA.w>1.5?1.45:1.)+w.z*fPlanes(q.xy,uFA.x,uFA.w>1.5?1.45:1.);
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
      fInk=rowOf((z-uFW.x)/uFA.y,mix(uFA.z,uFA.w,1.-smoothstep(-e,e,d)),w/uFA.y)*smoothstep(uFW.y,uFW.y-uFW.z,q.y); float k=mix(diffuseColor.a*GLASS_HAZE,1.,fInk); diffuseColor.rgb=mix(diffuseColor.rgb,uFC,fInk/max(k,1e-5)); /* its share of what the pane scatters, k below */ }`,pane:""},i=t==="solid"?Yt.map((c,u)=>l[c]&&`if(uKind==${u}) ${l[c]}`).filter(Boolean).join(`
    else `):l[t];if(typeof i!="string")throw Error("Unknown inlay "+t);r=r.replace("#include <color_fragment>",`#include <color_fragment>
      fpx=max(length(dFdx(vL)),length(dFdy(vL))); { vec3 q=vL,n=normalize(vO); ${i} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor*fRough,.03,1.);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor*=fMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { mat3 R=mat3(vRw0,vRw1,vRw2); if(dot(fBump,fBump)>0.) normal=normalize(normal+(viewMatrix*vec4(R*fBump,0.)).xyz); fNl=normalize(transpose(R)*inverseTransformDirection(normal,viewMatrix)); }`).replace("#include <lights_fragment_end>",`#if defined( RE_IndirectSpecular )
      if(uProbeAt.w>0.){ radiance=fProbeAt(vL,reflect(normalize(vVl),fNl),material.roughness*material.roughness); fProbe=1.; ${n?"roomLit(vL,fNl); radiance*=min(1.,fRoomMean*2.2);":""} }
      #endif
      #include <lights_fragment_end>`).replaceAll("roomLight(vL,normalize(vO)*faceDirection)","roomLight(vL,fNl)"),t==="solid"&&(r=r.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 if(uKind==${Yt.indexOf("lens")}) totalEmissiveRadiance*=uFA.y*mix(uFA.x,1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),.7))*(.93+.07*fn2(vL.xz*vec2(1.3,9.)))`+(n?"*mix(1.,lampEnds(vL.x,0.),.55)*lampAcross(abs(vL.z))*mix(vec3(1.02,1.,.93),vec3(.95,.99,1.05),fh2(vec2(floor((vL.x-uLampX.x)/uLampX.z),sign(vL.z))))":"")+";")),t==="pane"&&(r=r.replace("#include <opaque_fragment>","{ vec3 V=normalize(vVl); float c=clamp(-dot(V,fNl),0.,1.),F=uFA.x+(1.-uFA.x)*pow(1.-c,5.); gl_FragColor=uProbeAt.w>0.?vec4(F*fProbeAt(vL,reflect(V,fNl),0.),F):vec4(0.); }")),t==="glass"&&(r=r.replace("#include <opaque_fragment>",`if(uProbeAt.w>0.){ vec3 V=normalize(vVl); float c=clamp(-dot(V,fNl),0.,1.),F=uFA.x+(1.-uFA.x)*pow(1.-c,5.),a=mix(diffuseColor.a,1.,fInk); vec3 body=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
      gl_FragColor=vec4(F*fProbeAt(vL,reflect(V,fNl),material.roughness*material.roughness)+(1.-F)*mix(diffuseColor.a*GLASS_HAZE,1.,fInk)*body,F+(1.-F)*a); } else {
      outgoingLight-=totalDiffuse*(1.-mix(diffuseColor.a*GLASS_HAZE,1.,fInk)); diffuseColor.a=mix(diffuseColor.a,1.,fInk);
      #include <opaque_fragment>
      }`)),(t==="pane"||t==="glass")&&(r=r.replace("#include <tonemapping_fragment>",`if(uProbeAt.w>0.&&abs(vL.z-vVl.z)>max(abs(uProbeLo.z),abs(uProbeHi.z))+.1) gl_FragColor.rgb*=.3; /* what a train's tinted window lets through */
#include <tonemapping_fragment>`)),t==="shade"&&(r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor=vec4(vec3(fShadeV),1.);`)),e.vertexShader=s,e.fragmentShader=r}var Uo="float placeFall(vec3 to,vec3 n){ float l=length(to),r=min(1.,l),q=.5+.5*dot(to,n)/max(l,1e-4),e=1.+2.*r,a=(1.-r)/(1.+r); return a+(1.-a)*(e+1.)*pow(max(q,0.),e); }";var Al=Object.freeze({tone:[0,0,0],to:[0,0,0],share:0});var Fl=`
${Uo}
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
`;var Lr=1e5,zr=new g(0,0,-Lr,3),Mi=new g(0,0,Lr,3),ki=6,Go=[1.1,-.32,.316],Wo=30;var Vo=`
float mouthOut(vec4 v,vec3 p) { return dot(v.xyz,vec3(p.xz,1.)); }
float mouthLeft(float u) { return u>${Wo}.?0.:1./(1.+u*(${Go[0]}+u*(${Go[1]}+u*${Go[2]}))); }
float roomDay(vec4 a,vec4 b,vec3 p) { vec2 u=max(-vec2(mouthOut(a,p)/a.w,mouthOut(b,p)/b.w),0.),k=.25+.75*exp(-1.5*u); return max(mouthLeft(u.x)*k.x,mouthLeft(u.y)*k.y); }`,Tr=`
uniform vec3 uOpenSky;
${Vo}
float fieldDay(vec3 p) { return clamp(.5+max(mouthOut(uDay[0],p),mouthOut(uDay[1],p))/${ki}.,0.,1.); } // 0 under ground .. 1 under the sky
// what comes in at a mouth: on a white surface at p facing n, and what a smooth one (roughness squared a; 0: none) mirrors of the bright opening along r
void mouthLight(vec4 v,vec3 p,vec3 n,vec3 r,float a,inout float white,inout float shine) {
  float u=-mouthOut(v,p)/v.w; if (u>${Wo}.||u<-${Wo}.) return; u=max(u,0.);
  float c=dot(n.xz,v.xy),left=mouthLeft(u),straight=.54+.38/(1.+.9*u*u); // the rest has been thrown on by the walls and comes from all sides
  // a floor and a wall see the opening from its rim, a face turned to it sees all of it, one turned away nothing. Its upper half is sky, the lower one ground
  white+=.5*left*(straight*((1.-abs(c))*(.72+.38*n.y)+max(c,0.)*(1.44+.54*u))+1.-straight);
  float to=dot(r.xz,v.xy); if (a<=0.||to<=0.) return;
  float aside=u*sqrt(max(1.-to*to,0.))/to; shine+=.6*(1.-a)*step(.001,u)*(1.-smoothstep(.45,.45+1.1*a+.35,aside));
}
void fieldSky(vec3 p,vec3 n,vec3 r,float a,out vec3 white,out vec3 shine) { float w=0.,s=0.; mouthLight(uDay[0],p,n,r,a,w,s); mouthLight(uDay[1],p,n,r,a,w,s); white=w*uOpenSky; shine=s*uOpenSky; }
`;var Sr=`${Uo}
uniform highp sampler3D uRoom; uniform float uRoomLevel; uniform vec4 uRoomLo; uniform vec3 uRoomSpan,uRoomN; float fRoomMean=1.; vec3 fRoomTint=vec3(1.);
#ifdef ROOM_TWO
uniform highp sampler3D uRoomBright; uniform vec4 uRoomBrightN; uniform vec4 uRoomSun; uniform vec4 uRoomDay[2];
#ifndef FIELD_SKY
${Vo}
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
`;var mt=3.6/Math.PI;var Ar=`
const float TUBE_REACH=${60 .toFixed(1)};
void tubeLight(vec4 P,vec4 A,vec4 F,vec3 p,vec3 n,inout float e) {
  vec3 L=P.xyz-p; float t=dot(L,A.xyz),off=max(0.,abs(t)-A.w); vec3 Q=L-t*A.xyz;
  float q2=dot(Q,Q),near=sqrt(q2+off*off);
  if (near>TUBE_REACH) return;
  float fade=smoothstep(TUBE_REACH,TUBE_REACH*.75,near),r2=max(q2,.0025),a=t-A.w,b=t+A.w,c=dot(n,A.xyz),d=dot(n,Q);
  if (c>1e-4) a=max(a,-d/c); else if (c<-1e-4) b=min(b,-d/c); // only the part in front of the surface
  float qa=inversesqrt(r2+a*a),qb=inversesqrt(r2+b*b),r=sqrt(r2),g=a<b?${.1.toFixed(4)}*(d/r2*(b*qb-a*qa)+c*(qa-qb))+${mt.toFixed(4)}*(d/(2.*r2)*(r*(b*qb*qb-a*qa*qa)+atan(r*(b-a),r2+a*b))+c*r*.5*(qa*qa-qb*qb)):0.;
  e+=fade*(F.w*exp(-near/${10 .toFixed(1)})+P.w*(${.25}+${.75}*max(0.,-dot(Q,F.xyz)*inversesqrt(r2)))*max(0.,g));
}`;var Zt=[1.4,2.8],Ko=[3,6],Fr=1.5,Mr=12,kr=60;var Il=128;var Dr=`
uniform mediump sampler3D uBaked;
vec3 bakedLight(vec4 B,vec4 D,vec4 H,vec3 p,vec3 n) {
  vec3 q=p-B.xyz,size=vec3(textureSize(uBaked,0)); q=vec3(dot(q.xz,D.xy),q.y,q.z*D.x-q.x*D.y); n=vec3(dot(n.xz,D.xy),n.y,n.z*D.x-n.x*D.y);
  vec3 at=vec3(clamp(q.xz/${Fr.toFixed(2)},vec2(0.),D.zw-1.),B.w+clamp(q.y/${Fr.toFixed(2)},0.,H.x-1.))+.5;
  vec4 a=texture(uBaked,at/size); at.z+=H.x; vec4 b=texture(uBaked,at/size);
  return vec3(dot(n*n,mix(b.xyz,a.xyz,step(0.,n))),b.w,
    smoothstep(${(kr-Mr).toFixed(1)},${kr.toFixed(1)},q.x)*(1.-smoothstep(H.y,H.y+${Mr.toFixed(1)},q.x)));
}`;var $e=64,Qt;function Hi(){if(Qt)return Qt;let e=new Uint8Array($e**3*4),t=625341585;for(let o=0;o<e.length;o++)t^=t<<13,t^=t>>>17,t^=t<<5,e[o]=t>>>24;return Qt=Object.assign(new te(e,$e,$e,$e),{format:B,type:st,minFilter:Bt,magFilter:F,generateMipmaps:!0,wrapS:J,wrapT:J,wrapR:J,needsUpdate:!0}),Qt}var Jt=e=>e?(e.grain?1:0)+(e.stain?2:0)+(e.dust?4:0)+(e.rib?8:0):0,oe=e=>({uWear:{value:Hi()},uWorn:{value:new g(e.grain??0,1/($e*(e.size??.003)),e.stain??0,e.dust??0)},...e.rib&&{uRib:{value:e.rib}}}),pt=(e=null)=>{let t=(o,a,n)=>e===null?`if (${a}>0.) {${n}}`:e&o?`{${n}}`:"";return`
uniform highp sampler3D uWear; uniform vec4 uWorn;${e&8?" uniform float uRib;":""}
float wearLevel(vec3 x,vec3 y) { return .5*log2(max(max(dot(x,x),dot(y,y)),1e-12))+${Math.log2($e).toFixed(1)}; }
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
`};var Ci=(e,t,o)=>`vec2 one = fwidth( ${t} ) * vec2( textureSize( ${e}, 0 ) ); float soft = min( .5, .5 * max( one.x, one.y ) / ( 2. * ${o} ) ), ink = smoothstep( .5 - soft, .5 + soft, texture2D( ${e}, ${t} ).r );`,Xo={declare:`attribute vec2 word; varying vec2 vWord;
`,place:`
 vWord=word;`},Pr=`
varying vec2 vWord; uniform sampler2D uWords; uniform float uWordSpread; float inked() { ${Ci("uWords","vWord","uWordSpread")} return ink; }
`,Or=({sheet:e,spread:t})=>({uWords:{value:e},uWordSpread:{value:t}});var eo=e=>({uDots:{value:new y(...e)}}),Be={declare:`attribute vec2 cells; varying vec2 vCells;
`,place:`
 vCells=cells;`},to=`
varying vec2 vCells; uniform vec3 uDots;
float dotted() {
  vec2 fine=fwidth(vCells)*uDots.xy; float wide=max(max(fine.x,fine.y),1e-6),cell=min(uDots.x,uDots.y);
  float near=clamp(.5-(length((fract(vCells)-.5)*uDots.xy)-uDots.z)/wide,0.,1.);
  return mix(near,3.14159*uDots.z*uDots.z/(uDots.x*uDots.y),smoothstep(.35,.9,wide/cell));
}
`;var oo=10,qr=(e,t)=>({...oe({}),uSheetA:{value:t[0]},uSheetB:{value:t[1]},uFace:{value:new g(e.layer,1/e.width,e.bump??1,e.tone??1)},uSoil:{value:new y(e.low??0,e.leak??0,e.rust??0)}}),Yo={declare:`attribute vec4 lay; attribute vec2 way; varying vec4 vLay; varying vec2 vWay;
`,place:`
  vLay=lay; vWay=(mat3(modelMatrix)*vec3(way.x,0.,way.y)).xz; // what is baked in its own axes is laid along where it stands
  #ifdef USE_INSTANCING
  { vec3 d=mat3(instanceMatrix)*transformed; vLay.xyz+=vec3(dot(d.xz,way),d.y,dot(d.xz,vec2(-way.y,way.x))); }
  #endif`},_r=`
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
      float k=P.x/${oo.toFixed(1)},id=floor(k+.5),far=abs(k-id)*${oo.toFixed(1)},side=sign(P.z),px=fwidth(P.x);
      float wander=marks(vec3(id*7.,P.y*1.3,side*9.)),wide=.10+.5*wander*wander+px,wet=lot(id+side*3.7);
      float run=marks(vec3(P.x*2.6,P.y*.16,side*17.)),streak=smoothstep(.50,.74,run)*smoothstep(.40,.62,marks(vec3(P.x*.21,P.y*.12,side*5.)))*smoothstep(.75,.3,abs(N.y)); // on the crown water drips, it does not run
      col*=1.+.16*(lot(floor(k)+.5)-.5); // every pour has its own tone
      col*=1.-uSoil.y*wall*min(1.,.45*streak+(.12+.5*wet)*exp(-far/wide)*.10/wide*2.);
      col=mix(col,vec3(.36,.35,.32),uSoil.y*wall*step(.72,wet)*.45*exp(-far/(wide*.6))*smoothstep(.42,.6,wander)); // lime where a seam has wept
    }
  }
  if (ground>.01) { // what a slab carries: soot drawn out along the line by the trains, a joint at every pour, now and then the edge of dried water
    float drawn=marks(vec3(P.x*.045,11.,P.z*1.9)),fine=marks(vec3(P.x*.16,23.,P.z*7.5)),k=P.x/${oo.toFixed(1)},far=abs(k-floor(k+.5))*${oo.toFixed(1)},px=fwidth(P.x);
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
`;var ao=8,Di=.18,Pi=4,$r=1,Br=.2;var Zo=12,Oi=({hole:e,foot:t,through:o=.8})=>{if(e.length!==4)throw Error(`a way down has a hole of four corners, not of ${e.length}`);let a=[0,1,2].map(f=>e.reduce((h,d)=>h+d[f],0)/4),n=(f,h)=>[(e[h][0]-e[f][0])/2,(e[h][2]-e[f][2])/2],s=[a[0]-t[0],a[2]-t[1]],[r,l]=[n(0,1),n(1,2)].sort((f,h)=>Math.abs(h[0]*s[0]+h[1]*s[1])/Math.hypot(...h)-Math.abs(f[0]*s[0]+f[1]*s[1])/Math.hypot(...f));r[0]*s[0]+r[1]*s[1]<0&&(r=r.map(f=>-f));let i=Math.hypot(...r),c=Math.hypot(...l),u=r.map(f=>f/i);return[...a,o,...u,i,c,-(s[0]*u[0]+s[1]*u[1]),0,0,0]};function Ir(e){if(e.length>ao)throw Error(`${e.length} ways down, and a field knows ${ao}`);let t=new Float32Array(Zo*ao);return e.forEach((o,a)=>t.set(Oi(o),Zo*a)),{list:t,n:e.length}}var Nr=`
uniform vec4 uWell[${Zo/4*ao}]; uniform int uWells;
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
    if (q.x<=foot||q.x>s.z+${$r.toFixed(1)}||abs(q.y)>s.w+${$r.toFixed(1)}) continue;
    float h=max(c.y-p.y,${Br}),k=c.w*smoothstep(foot,foot+${Pi.toFixed(1)},q.x); if (c.y-p.y<${Br}) q=clamp(q,-.9*s.zw,.9*s.zw);
    vec2 l=-s.zw-q,g=s.zw-q; vec3 P[4]=vec3[4](normalize(vec3(l.x,h,l.y)),normalize(vec3(g.x,h,l.y)),normalize(vec3(g.x,h,g.y)),normalize(vec3(l.x,h,g.y))),E=wellEdge(P[0],P[1])+wellEdge(P[1],P[2])+wellEdge(P[2],P[3])+wellEdge(P[3],P[0]);
    vec3 m=vec3(dot(n.xz,s.xy),n.y,n.z*s.x-n.x*s.y); float e=length(E),f=wellBefore(P,m); white+=k*(f+${Di}*e*(1.-f));
    if (a>0.&&r.y>.01) { float t=h/r.y; vec2 at=abs(q+t*vec2(dot(r.xz,s.xy),r.z*s.x-r.x*s.y)),w=vec2(.1+(a+.1)*t),in_=1.-smoothstep(s.zw-w,s.zw+w,at); shine+=k*(1.-a)*in_.x*in_.y*mix(.35,1.,smoothstep(0.,.7,r.y)); } // low over the pavement stand walls and houses, the sky lies over them
  }
}
`;var qi=e=>[1,3,5].reduce((t,o)=>{let a=parseInt(e.slice(o,o+2),16)/255;return t*256+Math.round(255*Math.sqrt(a<=.04045?a/12.92:((a+.055)/1.055)**2.4))},0),_i=({up:e=!1,at:t,every:o=20,gap:a=0,w:n=.017,color:s})=>{if(o>20||n>=1)throw Error("rules: every up to 20 m, w under 1 m");return[t,e?-o:o,Math.round(a*1e3)+n,qi(s)]},Ur=({w:e,h:t=1e4,gap:o=.003,bond:a=0,tone:n=.05,joint:s=.55,at:r=[0,t===1e4?-5e3:0],turned:l=!1,round:i=!1,rules:c=[]})=>{if(c.length>2)throw Error("a finish has two rules at most");return[[e,t,o,a+l+2*i+4*c.length],[n,s,...l?[r[1],r[0]]:r],...c.map(_i)]},Qo={declare:`attribute vec4 lay; attribute vec2 way; varying vec3 vLay; varying vec2 vWay;
`,place:`
 vLay=lay.xyz; vWay=(mat3(modelMatrix)*vec3(way.x,0.,way.y)).xz;`},Gr=`
varying vec3 vLay; varying vec2 vWay;
${Kt}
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
  }
  col*=mix(1.,B.y,joint); rough=mix(rough,max(rough,.8),joint);
  if (kind>3.5) { ruled(col,rough,p,pixel,ruleOf(0)); if (kind>7.5) ruled(col,rough,p,pixel,ruleOf(1)); }
}
`;var $i=4,Wr=1024;var Jo=[6,8];var yc=Ir([]);var vt=`
// a lamp too bright for the picture keeps its colour instead of turning white in every channel (the picture holds nothing above 1)
vec3 heldGlow(vec3 e) { return e*min(1.,1.5/max(max(e.r,max(e.g,e.b)),1e-4)); }
uniform highp sampler2D uLampCells,uLampList; uniform vec4 uLampGrid; uniform vec3 uLampTint; uniform float uExposure,uUsed;
uniform vec4 uHeadAt,uHeadTo,uTailAt,uComing,uComingTo,uParted; uniform vec3 uTailTo; uniform vec4 uDay[2];
#define FIELD_SKY
${Tr}
${Nr}
${Ar}
${Dr}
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
vec4 lampTexel(int k) { return texelFetch(uLampList,ivec2(k%${Wr},k/${Wr}),0); }
// the lamps alone
void fieldLamps(vec3 p,vec3 n,vec3 r,float a,float ac,out vec3 white,out vec3 shine,out vec3 coat) {
  vec2 lux=vec2(0.),s=vec2(0.),c=vec2(0.); ivec2 cell=ivec2(floor((p.xz-uLampGrid.xy)/${$i.toFixed(1)}));
  if (all(greaterThanEqual(cell,ivec2(0)))&&all(lessThan(cell,ivec2(uLampGrid.zw)))) {
    vec4 list=texelFetch(uLampCells,cell,0); int from=int(list.x),told=int(list.y),rows=told&255,sum=rows+(told>>8&255),count=a>0.||ac>0.?sum+(told>>16):sum,hall=int(list.w)&255,kept=rows+(int(list.w)>>8); float held=0.;
    if (hall>0) { int g=3*(hall-1); vec3 all=bakedLight(lampTexel(g),lampTexel(g+1),lampTexel(g+2),p,n); lux+=all.x*vec2(all.y,1.-all.y); held=all.z; }
    // first the tubes of rows that are near, none of them where the point lies lower than that; then the single lamps, those first (up to kept) whose light the hall holds; then the rows as they are mirrored
    for (int i=p.y<list.z?rows:0;i<count;i++) {
      vec4 P=lampTexel(from+3*i),A=lampTexel(from+3*i+1);
      int k=A.w<0.?1:0; A.w=abs(A.w); // neutral white is marked by a minus
      // of a row's tubes most are only near the cell, not near the point: they are left before anything is worked out
      vec3 L=P.xyz-p; float t=dot(L,A.xyz),near=length(L-A.xyz*(i<sum?clamp(t,-A.w,A.w):t)),beside;
      if (i<rows?near>${Zt[1].toFixed(1)}:i>=sum&&near>${Jo[1].toFixed(1)}) continue;
      vec4 F=lampTexel(from+3*i+2);
      if (i<sum) {
        float e=0.; tubeLight(P,A,vec4(F.xyz,max(F.w,0.)),p,n,e);
        beside=i<rows?1.-smoothstep(${Zt[0].toFixed(1)},${Zt[1].toFixed(1)},near):i>=kept?1.:1.-held*smoothstep(${Ko[0].toFixed(1)},${Ko[1].toFixed(1)},near); lux[k]+=e*beside;
        if (i<rows) continue; // a single lamp is mirrored as far as it is summed: the hall's things do not mirror the tunnel's
      } else beside=1.-smoothstep(${Jo[0].toFixed(1)},${Jo[1].toFixed(1)},near);
      if (a<=0.&&ac<=0.) continue;
      vec3 to,S=tubeSeen(P,A,p,n,r,F.w<0.?-F.w:A.w,to); // of a row, the length of one of its tubes
      if (S.x<0.) continue;
      float ax=dot(to,A.xyz); beside*=S.z*(.25+.75*max(0.,-dot(to,F.xyz)))*(${.1.toFixed(4)}+${mt.toFixed(4)}*sqrt(max(0.,1.-ax*ax)));
      if (a>0.) s[k]+=beside*tubeGloss(S,a);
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
// the lamps and the day. The light of the open is that of the scene already: what the callers multiply by is taken out of it, and the eye in the open does not see it darker
void fieldLight(vec3 p,vec3 n,vec3 r,float a,float ac,out vec3 white,out vec3 shine,out vec3 coat) {
  fieldLamps(p,n,r,a,ac,white,shine,coat);
  vec3 day,bright; fieldSky(p,n,r,max(a,ac),day,bright); if (uWells>0) { float w=0.,s=0.; wellLight(p,n,r,max(a,ac),w,s); day+=w*uOpenSky; bright+=s*uOpenSky; } white+=day/uExposure; bright/=uExposure; if (a>0.) shine+=bright; if (ac>0.) coat+=bright;
}
// what a surface mirrors, f0 straight on: the tubes, and its surroundings, a third as bright as a white surface there (추정)
vec3 fieldMirror(vec3 white,vec3 shine,vec3 f0,float a,float facing) {
  return (f0+(max(vec3(1.-sqrt(a)),f0)-f0)*pow(1.-facing,5.))*(white*.33+shine);
}
`,Bi=`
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
`,no=[.62,.3],Ii=(e,t)=>t<no[0]||e>no[1],Vr=({opacity:e=1})=>e<1;var ea=8,Ni=e=>{if(e.some(o=>o.detail?.rib||Vr(o)!==Vr(e[0])))throw Error("A table holds either what one sees through or what one does not, and nothing with ribs");let t=new Float32Array(4*ea*e.length);return e.forEach(({color:o,opacity:a=1,metalness:n=0,roughness:s=.8,detail:r,glow:l,tile:i},c)=>[[o.r,o.g,o.b,a],[n,s],r?oe(r).uWorn.value.toArray():[],l??[],...i?Ur(i):[]].forEach((u,f)=>t.set(u,4*(ea*c+f)))),Object.assign(new P(t,ea,e.length,B,ee),{needsUpdate:!0})},ro={vertex:`attribute float row; flat varying float vRow;
`,place:`
 vRow=row;`,fragment:`flat varying float vRow; uniform highp sampler2D uRows; vec4 vTone,vWorn,vTile,vTiled; vec2 vSurface; vec3 vGlow;
vec4 ofRow(int k) { return texelFetch(uRows,ivec2(k,int(vRow+.5)),0); }
`,take:"vTone=ofRow(0); vSurface=ofRow(1).xy; vWorn=ofRow(2); vGlow=ofRow(3).rgb; vTile=ofRow(4); vTiled=vTile.x>0. ? ofRow(5) : vec4(0.);"},Ui={fragment:`vec4 ruleOf(int k) { return ofRow(6+k); }
`+Gr};function jr({values:e,field:t,metalness:o=0,roughness:a=.8,glow:n=null,detail:s,section:r,sheets:l,dots:i,pane:c,rows:u,words:f,on:h=!1,lit:d=!1}){if(f&&!u)throw Error("Words have their ink in a table (rows)");(r||c||u)&&(s=null);let m=new G({...e,fog:!1}),p=Ii(o,a),v=Jt(s),L=u&&Ni(u);L&&m.addEventListener("dispose",()=>L.dispose());let x=!i&&(!!c||(u?u[0].opacity:m.opacity)<1),w=x||!!i;x&&ue(m,{through:1-m.opacity,own:!0,on:h,behind:d?"behindPane":"0.",haze:"hazeOf(uSurface.y)",...u&&{clear:u.every(z=>(z.opacity??1)<=1-Vt[1])}}),i&&(Object.assign(m,{transparent:!0,depthWrite:!1,forceSinglePass:!0}).userData.layer=ht.onGlass),f&&(Object.assign(m,{transparent:!0,depthWrite:!1,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h&&(m.userData.layer=ht.onGlass));let S=v||u&&!f;return m.customProgramCacheKey=()=>"lamp-field:"+(u?["rows",+x,+d,...f?["words"]:[]]:[+w,+!!n,+p,v,+!!r,+!!i,+!!c,+x,+d]).join("."),m.onBeforeCompile=z=>{Object.assign(z.uniforms,t.uniforms,{uSurface:{value:new D(o,a)}},S&&oe(s??{}),r&&qr(r,l),i&&eo(i),c&&{uHall:{value:new y(c.floor,c.ceiling,c.deep)},uHallTones:{value:new y(...c.tones)}},n&&{uGlow:{value:new y(...n)}},u&&{uRows:{value:L}},f&&Or(f)),z.vertexShader=(u?ro.vertex+(f?Xo:Qo).declare:"")+(c?`attribute float side; varying float vSide;
`:"")+(r?Yo.declare:"")+(i?Be.declare:"")+`varying vec3 vFieldAt,vFieldNormal;
`+z.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 fieldAt=vec4(transformed,1.); vec3 fieldNormal=normal;
      #ifdef USE_SKINNING
        fieldAt=skinMatrix*fieldAt; fieldNormal=objectNormal; // parts that move as one mesh (a lift)
      #endif
      #ifdef USE_INSTANCING
        fieldAt=instanceMatrix*fieldAt; fieldNormal=mat3(instanceMatrix)*fieldNormal;
      #endif
      vFieldAt=(modelMatrix*fieldAt).xyz; vFieldNormal=mat3(modelMatrix)*fieldNormal;${r?Yo.place:""}${i?Be.place:""}${c?`
 vSide=side;`:""}${u?ro.place+(f?Xo:Qo).place:""}`),z.fragmentShader="varying vec3 vFieldAt,vFieldNormal;"+(x?fr:"")+(d?`float behindPane=0.;
`:"")+vt+(u?ro.fragment+`#define uSurface vSurface
#define uGlow vGlow
`:"uniform vec2 uSurface;"+(n?"uniform vec3 uGlow;":""))+(f?Pr:u?pt().replace("uniform vec4 uWorn;",`
#define uWorn vWorn
`)+Ui.fragment:v?pt(v):"")+(r?_r:"")+(i?to:"")+(c?Bi:"")+`
`+z.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>${f?`
      float ink=inked(); if (ink<.004) discard; diffuseColor.a*=ink;`:""}${u?`
      `+ro.take+" diffuseColor*=vTone;":""}
      {
        vec3 n=normalize(vFieldNormal)${w?"":"*(gl_FrontFacing?1.:-1.)"},eye=normalize(vFieldAt-cameraPosition),white,shine,coat; float rough=uSurface.y;
        ${S?"worn(diffuseColor.rgb,rough,vFieldAt,n);":r?"section(diffuseColor.rgb,rough,n);":""}${u&&!f?" { vec3 wide=fwidth(vLay); if (vTile.x>0.) tiled(diffuseColor.rgb,rough,n,vTile,vTiled,wide); }":""}
        float a=${c?".02":"max(.04,rough*rough)"};
        fieldLight(vFieldAt,n,reflect(eye,n),${u?`uSurface.y<${no[0]}||uSurface.x>${no[1]}?a:0.`:p?"a":"0."},0.,white,shine,coat);
        ${c?`vec3 mirror=paneMirror(vFieldAt,n,eye,white,shine)*uExposure;
        diffuseColor.rgb=diffuseColor.rgb*white*uExposure*diffuseColor.a*GLASS_HAZE+mirror;`:`
        vec3 seen=diffuseColor.rgb*(1.-uSurface.x)*white${x?"*diffuseColor.a*GLASS_HAZE":""}
          +fieldMirror(white,shine,mix(vec3(.04),diffuseColor.rgb,uSurface.x),a,${w?"abs(dot(n,eye))":"max(0.,-dot(n,eye))"}); // a sheet seen from behind mirrors as from before, not in full
        ${n||u?"seen+=uGlow*uUsed; ownLight=uGlow*uUsed*uExposure;":""}${d?"behindPane=.18*white.g*uExposure;":""}
        diffuseColor.rgb=seen*uExposure;${i?" diffuseColor.a*=dotted();":""}`}
      }`)},m}var Ie={int:1,float:1,vec2:2,vec3:3,vec4:4},Gi="xyzw";function Wi(e){let t=[],o=[];for(let[a,[n,,s,r]]of Object.entries(e).sort((l,i)=>Ie[i[1][0]]-Ie[l[1][0]])){let l=Ie[n];if(!l)throw Error(`${a}: a row holds ${Object.keys(Ie).join(", ")} and no ${n}`);let i=t.findIndex(c=>c>=l);i<0&&(i=t.push(4)-1),o.push({name:a,type:n,texel:i,from:4-t[i],when:s,times:r}),t[i]-=l}return{wide:t.length,places:o}}function Vi(e,{places:t,wide:o}){let a=new Map(t.map(c=>[c.name,c])),n=new Set,s=e.replace(/\buniform\s+((?:highp|mediump|lowp)\s+)?(\w+)\s+([^;]+);/g,(c,u="",f,h)=>{let d=h.split(",").map(v=>v.trim()),m=d.filter(v=>a.has(v)),p=d.filter(v=>!a.has(v));if(!m.length)return c;for(let v of m){if(a.get(v).type!==f)throw Error(`${v} is a ${f} in the program and a ${a.get(v).type} in the table`);n.add(v)}return`${p.length?`uniform ${u}${f} ${p.join(",")}; `:""}${f} ${m.join(",")};`}),r=t.filter(c=>!n.has(c.name)&&!c.when).map(c=>c.name);if(r.length)throw Error("The program has no uniform "+r.join(", "));let l=t.map(({name:c,texel:u,from:f,type:h,when:d,times:m})=>{let p=`row${u}.${Gi.slice(f,f+Ie[h])}${m?"*"+m:""}`,v=h==="int"?`${c}=int(floor(${p}+.5));`:`${c}=${p};`;return d?`
#ifdef ${d}
${v}
#endif
`:v}).join(" ");return"flat varying float vRow; uniform highp sampler2D uRows;"+[...new Set(t.flatMap(c=>c.times??[]))].map(c=>` uniform float ${c};`).join("")+`
`+s.replace(/void\s+main\s*\(\s*\)\s*\{/,`void readRow() { int k=int(vRow+.5); ${Array.from({length:o},(c,u)=>`vec4 row${u}=texelFetch(uRows,ivec2(${u},k),0);`).join(" ")} ${l} }
void main() { readRow();`)}function ji(e,t){let o=Wi(e),a=new Float32Array(4*o.wide*t.length);t.forEach((s,r)=>{for(let{name:l,texel:i,from:c,type:u}of o.places){let f=e[l][1](s),h=f==null?[]:typeof f=="number"?[f]:f.toArray?f.toArray():f;if(h.length>Ie[u]||h.some(d=>!Number.isFinite(d)))throw Error(`${l} of finish ${r}: ${h}`);a.set(h,4*(o.wide*r+i)+c)}});let n=Object.assign(new P(a,o.wide,t.length,B,ee),{needsUpdate:!0});return{picture:n,into(s){s.uniforms.uRows={value:n},s.vertexShader=`attribute float row; flat varying float vRow;
`+s.vertexShader.replace(/void\s+main\s*\(\s*\)\s*\{/,"$& vRow=row;"),s.fragmentShader=Vi(s.fragmentShader,o)},dispose(){n.dispose()}}}var Ki=["side","transparent","depthWrite","depthTest","blending","blendSrc","blendDst","blendSrcAlpha","blendDstAlpha","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","alphaToCoverage","flatShading","fog","map","alphaMap","emissiveMap","normalMap","roughnessMap","metalnessMap","envMapIntensity","ior","specularIntensity","vertexColors"];function io(e,t,o={}){let[a]=e,n=i=>JSON.stringify([i.customProgramCacheKey(),i.defines??null,i.clearcoat>0,i.sheen>0,i.userData.layer??null,i.userData.order??null]);e.forEach((i,c)=>{let u=n(i)!==n(a)?"program":Ki.find(f=>i[f]!==a[f]);if(u)throw Error(`Finish ${c} (${i.name||"without a name"}) cannot share a draw with the first: another ${u}`)});let s=ji(t,e),r=a.onBeforeCompile,l=a.customProgramCacheKey();return a.onBeforeCompile=(i,c)=>{r.call(a,i,c),s.into(i);for(let[u,f]of Object.entries(o))i.uniforms[u]={get value(){return f(a)}}},a.customProgramCacheKey=()=>l+":rows",a.addEventListener("dispose",()=>s.dispose()),a}var Xi=`varying vec3 vW; varying vec3 vL; varying vec3 vO;
uniform vec4 uStrip;
uniform vec4 uAged; /* wave, dust, grime, metres between ribs: 0 where there is none */
uniform vec4 uMore; /* sheet, stain, share of the light outside, 1: the corners say what is hidden */
float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float h2(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float roomLight(vec3 p,vec3 n){ float e=0.; for(int s=-1;s<=1;s+=2){ vec3 L=vec3(0.,max(uStrip.x-p.y,.03),float(s)*uStrip.y-p.z); float r=length(L); e+=(max(dot(n,L)/r,0.)+.5*abs(n.x))*(L.y/r)/max(r,.25); } return .34+.62*e; }
`,Yi=`{ vec3 n=inverseTransformDirection(normal,viewMatrix),eye=normalize(vW-cameraPosition),white,shine,coat; float a=max(.04,roughnessFactor*roughnessFactor),ac=0.;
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
      }`,Yr=`vec3 geometryPosition=-vViewPosition,geometryNormal=normal,geometryViewDir=normalize(vViewPosition),geometryClearcoatNormal=vec3(0.);
      #ifdef USE_CLEARCOAT
      geometryClearcoatNormal=clearcoatNormal;
      #endif`,Zi=Yr+`
      material.dfg=texture2D(dfgLUT,vec2(material.roughness,saturate(dot(geometryNormal,geometryViewDir)))).rg;
      vec3 irradiance=vec3(0.),iblIrradiance=vec3(0.),radiance=vec3(0.),clearcoatRadiance=vec3(0.);`,Zr=e=>`{ float in_=${e?"uStrip.w":"uMore.z"}; ${e?"reflectedLight.directDiffuse*=in_; reflectedLight.indirectDiffuse*=in_;":""} reflectedLight.directSpecular*=in_; reflectedLight.indirectSpecular*=in_;
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect*=in_; clearcoatSpecularIndirect*=in_;
      #endif
      }`,Qi=e=>dt.lights_fragment_end+` /* written out: inlay.js puts the mirror of a room before the #include */
      ${Zr(e)}
      ${e?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*(1.-metalnessFactor)*roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*uExposure*vec3(1.,.98,.93);":""}
      }
      if (day<1.) { ReflectedLight sunlit=reflectedLight;
      #ifdef USE_CLEARCOAT
      vec3 coatDirect=clearcoatSpecularDirect,coatIndirect=clearcoatSpecularIndirect;
      #endif
      ${Yi.replace("INSIDE",e?Ji:"")}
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
      totalEmissiveRadiance=heldGlow(totalEmissiveRadiance*uExposure);`,Ji="white*=uStrip.w; shine*=uStrip.w; coat*=uStrip.w; white+=roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*vec3(1.,.98,.93);",es=`if (uMore.w>0.) { float open=1.-vHidden,nv=saturate(dot(geometryNormal,geometryViewDir)),sun=min(1.,open*1.6);
    reflectedLight.indirectDiffuse*=openDiffuse(open,material.diffuseColor); reflectedLight.indirectSpecular*=openMirror(open,nv,material.roughness); reflectedLight.directDiffuse*=sun; reflectedLight.directSpecular*=sun;
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect*=openMirror(open,saturate(dot(geometryClearcoatNormal,geometryViewDir)),material.clearcoatRoughness); clearcoatSpecularDirect*=sun;
  #endif
  }`,Kr=new Map,ts=e=>({diffuse:["vec3",t=>t.color],opacity:["float",t=>t.opacity],emissive:["vec3",t=>t.emissive,void 0,"uShine"],roughness:["float",t=>t.roughness],metalness:["float",t=>t.metalness],...e.clearcoat>0&&{clearcoat:["float",t=>t.clearcoat],clearcoatRoughness:["float",t=>t.clearcoatRoughness]},...e.sheen>0&&{sheenColor:["vec3",t=>t.sheenColor.clone().multiplyScalar(t.sheen)],sheenRoughness:["float",t=>t.sheenRoughness]},uAged:["vec4",t=>t.userData.own.aged.value],uMore:["vec4",t=>t.userData.own.more.value],...e.defines?.GLASS&&{uHaze:["float",t=>Bo(t.roughness)]},...e.defines?.FALLEN==="uFallen"&&{uFallen:["float",t=>t.userData.own.fallen]},...e.userData.fin&&Object.fromEntries(["uFA","uFB","uCell","uFW","uFC","uFD","uSheen","uKind"].map(t=>[t,[t==="uKind"?"int":/^u(FC|FD|Sheen)$/.test(t)?"vec3":"vec4",o=>o.userData.fin[t].value]]))});function Qr({rows:e,...t}){if(!e)return Xr(t);let o={resources:No(),...t},a=e.map(c=>c.detail??o.detail),n=e.map(c=>Xr({...o,...c,among:a,values:{...o.values,...c.values}})),s=n.filter(c=>c.emissive.getHex()),r=s[0]?.emissiveIntensity??1,l=s.find(c=>c.emissiveIntensity!==r);if(l)throw Error(`What shines in one draw shines alike: ${r} and ${l.emissiveIntensity} (${l.name||"without a name"})`);let i=io(n,ts(n[0]),{uShine:c=>c.emissiveIntensity});return i.emissiveIntensity=r,i}function Xr({values:{through:e,...t},detail:o={},resources:a=No(),strip:n,finish:s,field:r,volume:l=!1,share:i=1,before:c,fallen:u=!1,hidden:f=!1,among:h=[o]}){l&&(r||(n=null),s??={k:"paint"});let d=!n&&!l,m=!!c||d&&e!==void 0,p=new Gt(t),v=s?.k==="pane";(e!==void 0||v)&&ue(p,{through:e??1,own:v||s?.k==="glass",on:v,...s?.lines&&{clear:!1},...v?{behind:"0."}:r&&{behind:"OUTDOORS*fieldDay(vW)"},...m&&{room:`vO.z*vL.z>0.?uBehind${r?"*uExposure":""}:0.`,...!c&&!s?.lines&&{clear:e>=Vt[1]}},haze:"uHaze"});let{wave:L=0,sheet:x=0,dust:w=0,grime:S=0,stain:z=0,rib:Q=0}=o,ke={value:new g(L,w,S,Q)},xe={value:new g(x,z,i,f?1:0)},qt=e!==void 0||v,Ho=t.clearcoat>0,$=E=>h.some(it=>it?.[E]>0),A={outside:d,wave:d||$("wave"),dust:d&&!qt&&!Ho||$("dust"),grime:d&&!qt||$("grime"),rib:$("rib"),sheet:$("sheet"),stain:$("stain"),fin:s&&Er(s.k),room:!!n,under:!!r,volume:l,two:l&&!!a.uRoomBright,behind:m};if(f&&(n||l||i<1))throw Error("A surface with a light of its own is not dimmed by what stands round it");p.userData.own={aged:ke,more:xe,fallen:u?1:0},s&&br(p,{fin:s}),l&&(p.sheen=0),p.onBeforeCompile=E=>{E.uniforms.uAged=ke,E.uniforms.uMore=xe,p.defines?.GLASS&&(E.uniforms.uHaze={value:Bo(p.roughness)}),d&&(E.uniforms.uFallen={value:u?1:0}),n&&(E.uniforms.uStrip=n),r&&Object.assign(E.uniforms,r.uniforms),m&&(E.uniforms.uBehind=c??{value:0}),s&&Object.assign(E.uniforms,a,p.userData.fin);let it=[E.vertexShader,E.fragmentShader],Ba=Kr.get(He)??Kr.set(He,[]).get(He),Ia=Ba.find(Na=>Na[0]===it[0]&&Na[1]===it[1]);if(Ia){[,,E.vertexShader,E.fragmentShader]=Ia;return}E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vL; varying vec3 vO;`).replace("#include <fog_vertex>",`#include <fog_vertex>
      vec4 wq=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;
      #endif
      vL=wq.xyz; vO=normal;
      #ifdef USE_BATCHING
      wq=batchingMatrix*wq;
      #endif
      vW=(modelMatrix*wq).xyz;`),d&&(E.vertexShader=E.vertexShader.replace("varying vec3 vW;","attribute vec4 hidden; varying float vHidden; varying vec3 vW;").replace("vL=wq.xyz;","vHidden=hidden.w; vL=wq.xyz;"));let b=E.fragmentShader.replace("#include <common>",`#include <common>
`+(p.defines?.GLASS?`uniform float uHaze;
`:"")+(m?`uniform float uBehind;
`:"")+(d?`uniform float uFallen;
varying float vHidden;
`+hr:"")+Xi+(r?vt:"")+(l?(A.two?`
#define ROOM_TWO
`:"")+Sr+`
#define ROOM_LEVEL `+(r?"(uRoomLevel*uExposure)":"uRoomLevel"):"")+`
//finish
`);A.wave&&(b=b.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if (uAged.x>0.) { float far=1./(1.+wide.x*30.); vec3 q=vec3(vL.x*.85,vL.y*1.9,sign(vL.z)*7.); float e=.06; vec2 g=vec2(n3(q+vec3(e,0,0))-n3(q-vec3(e,0,0)),n3(q+vec3(0,e,0))-n3(q-vec3(0,e,0)))/(2.*e); vec3 d=(viewMatrix*vec4(g.x,g.y,0.,0.)).xyz*uAged.x*far; normal=normalize(normal+d*smoothstep(.75,.95,abs(inverseTransformDirection(normal,viewMatrix).z))); }`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
 if (uAged.x>0.) clearcoatNormal=normal;
#endif`)),A.sheet&&(b=b.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float far=1./(1.+pow(wide.x*14.,2.)),side=smoothstep(.75,.95,abs(inverseTransformDirection(normal,viewMatrix).z)),e=.1; vec2 q=vec2(vL.x*1.7+sign(vL.z)*31.,vL.y*2.3); q.x+=.5*n2(q*1.9+7.); vec2 r=q*vec2(4.1,2.6)+19.; float a=n2(q),b=n2(r);
        vec2 g=(vec2(n2(q+vec2(e,0.)),n2(q+vec2(0.,e)))-a)/e*vec2(.055,.085)+(vec2(n2(r+vec2(e,0.)),n2(r+vec2(0.,e)))-b)/e*vec2(.030,.022)*far; normal=normalize(normal+(viewMatrix*vec4(g,0.,0.)).xyz*side*mix(.35,1.,far)*uMore.x); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor*=mix(1.,mix(.28,.80,uneven),min(1.,uMore.x));`).replace("#include <color_fragment>",`#include <color_fragment>
      float uneven=n2(vec2(vL.x*1.5,vL.y*.8+5.))*.45+n2(vec2(vL.x*8.,vL.y*.8+40.))*.55; if (uMore.x>0.) diffuseColor.rgb*=.86+.24*uneven;`)),A.rib&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 slope=vec2(0.,1.); if (uAged.w>0.) { float u=vL.x/uAged.w,f=wide.x/uAged.w,w=max(f,1e-4)*1.25,a=u-.5*w,b=u+.5*w; vec4 lo=vec4(0.,.62,.74,0.),hi=vec4(.12,.74,1.,0.);
        vec4 cover=(floor(vec4(b))*(hi-lo)+clamp(fract(vec4(b))-lo,vec4(0.),hi-lo)-floor(vec4(a))*(hi-lo)-clamp(fract(vec4(a))-lo,vec4(0.),hi-lo))/w; cover=mix(cover,vec4(.12,.12,.26,0.),smoothstep(.28,.62,f)); /* before a rib is as narrow as two pixels */
        slope=vec2(cover.y-cover.x,1.-.6*(cover.x+cover.y)); diffuseColor.rgb*=1.-.55*cover.z-.22*(cover.x+cover.y); }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if (uAged.w>0.) normal=normalize(normal*slope.y+normalize(cross((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal))*sign(vO.z)*slope.x*.9);`)),A.dust&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
      if (uAged.y>0.) { float u=clamp(normalize(vNormal).y*.5+.5,0.,1.); float k=n3(vL*9.)*.5+n3(vL*31.)*.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.20,.125),clamp(.18+.55*k*u,0.,1.)*uAged.y); }`)),A.grime&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
      if (uAged.z>0.) { float low=smoothstep(1.75,.95,vL.y)*(.45+.55*n3(vec3(vL.x*3.,vL.y*1.2,vL.z))); float run=smoothstep(.62,.95,n3(vec3(vL.x*9.,vL.y*.55,1.)))*.5; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.64,.55),clamp(low*.42+run*.07,0.,1.)*uAged.z); }`)),A.stain&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
      { float a=n3(vec3(vW.x*.16,vW.y*.5,vW.z*.5)),b=n3(vec3(vW.x*2.1,vW.y*.22,vW.z*2.1)),c=n3(vW*6.); diffuseColor.rgb*=mix(1.,.62+.46*a+.18*c-.26*smoothstep(.55,.95,b),uMore.y); }`)),(A.wave||A.rib||A.sheet)&&(b=b.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 wide=fwidth(vL);`)),r&&!l?b=b.replace("#include <lights_fragment_begin>",Yr+`
      float day=fieldDay(vW); if (day>0.) {
      #include <lights_fragment_begin>`).replace("#include <lights_fragment_end>",Qi(!!n)).replace("#include <fog_fragment>",dt.fog_fragment.replace("airDepth(","day*airDepth(")):l||(b=b.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      ${Zr(!!n)}${n?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*vec3(1.,.98,.93);":""}`)),l&&(b=b.replace("#include <lights_fragment_begin>",Zi).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float lit=roomLit(vL,fNl)*ROOM_LEVEL; reflectedLight.directDiffuse=vec3(0.); reflectedLight.directSpecular=vec3(0.);
        reflectedLight.indirectDiffuse=material.diffuseContribution*lit*fRoomTint+uSheen*lit*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
        ${r?`if (fieldDay(vW)<1.) { vec3 white,shine,coat,n=inverseTransformDirection(normal,viewMatrix); fieldLamps(vW,n,n,0.,0.,white,shine,coat); /* the day comes with the second set of the room */
        reflectedLight.indirectDiffuse+=material.diffuseContribution*white*uStrip.w*uExposure*(1.-fieldDay(vW)); } totalEmissiveRadiance=heldGlow(totalEmissiveRadiance*uExposure);`:""} }`)),d&&(b=b.replace("#include <aomap_fragment>",es)),E.fragmentShader=b,s&&Rr(E,A.fin,p,a,l),Ba.push([...it,E.vertexShader,E.fragmentShader])};let He="detailed:"+JSON.stringify(A);return(d||u)&&(p.defines={...p.defines,FALLEN:d?"uFallen":"1."}),p.customProgramCacheKey=()=>He,p}function Jr({values:e,level:t,gain:o}){let a=new G({...e,fog:!1});return o!=null?a.color.multiplyScalar(o):(a.customProgramCacheKey=()=>"local-light",a.onBeforeCompile=n=>{n.uniforms.localGain=t,n.vertexShader=`varying vec3 vTestNormal,vTestPosition;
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
      `)}),a}var en=-4,os=16;function tn({field:e,side:t=Ua,name:o=""}){let a=new G({side:t,fog:!1,name:o});return a.customProgramCacheKey=()=>"far-field",a.onBeforeCompile=n=>{Object.assign(n.uniforms,e.uniforms),n.vertexShader=`attribute vec4 tone; varying vec3 vFieldAt,vFieldNormal,vTone; varying float vLux;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vFieldAt=(modelMatrix*vec4(transformed,1.)).xyz; vFieldNormal=mat3(modelMatrix)*normal; vTone=tone.rgb*tone.rgb; vLux=exp2(tone.a*${os.toFixed(1)}+${en.toFixed(1)})-${(2**en).toFixed(4)};`),n.fragmentShader=`varying vec3 vFieldAt,vFieldNormal,vTone; varying float vLux;
`+vt+n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      {
        vec3 n=normalize(vFieldNormal)*(gl_FrontFacing?1.:-1.),white,shine,coat; fieldLight(vFieldAt,n,n,0.,0.,white,shine,coat);
        diffuseColor.rgb=vTone*(white+vLux*uUsed/3.14159)*uExposure;
      }`)},a}var as=`varying vec3 vHall;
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
}`;function on({values:{through:e,...t},lamps:o,detail:a,dots:n}){let s=new Ut(t),r=Jt(a);return e!==void 0&&ue(s,{through:e,own:!0,behind:"0."}),n&&(Object.assign(s,{transparent:!0,depthWrite:!1}).userData.layer=ht.onGlass),s.onBeforeCompile=l=>{Object.assign(l.uniforms,o,r&&oe(a),n&&eo(n)),l.vertexShader=(n?Be.declare:"")+`varying vec3 vHall;
`+l.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
 vHall=(modelMatrix*vec4(transformed,1.)).xyz;`+(n?Be.place:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+as+(r?pt(r):"")+(n?to:"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float hallE=hallLight(vHall,inverseTransformDirection(normal,viewMatrix))*uGain;
        reflectedLight.directDiffuse=vec3(0.); reflectedLight.directSpecular=vec3(0.);
        reflectedLight.indirectDiffuse=diffuseColor.rgb*(1.-.45*metalnessFactor)*hallE;
        reflectedLight.indirectSpecular*=mix(1.,min(hallE/max(uGain,.001)*2.2,1.),.8);`),r&&(l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      { vec3 wornN=inverseTransformDirection(normalize(vNormal),viewMatrix)*(gl_FrontFacing?1.:-1.); worn(diffuseColor.rgb,roughnessFactor,vHall,wornN); }`)),e!==void 0&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=reflectedLight.indirectDiffuse*diffuseColor.a*GLASS_HAZE+reflectedLight.indirectSpecular;
#include <opaque_fragment>`)),n&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=dotted();
#include <opaque_fragment>`))},s.customProgramCacheKey=()=>"hall:"+(e!==void 0)+r+!!n,s}var Wc=new y,Vc=new y;var rs=`attribute vec4 light,own; uniform mat4 uCab; uniform vec3 uLight[6]; uniform vec4 uRect[15]; uniform vec2 uShare;
varying vec3 vLit,vP,vN,vL; varying vec3 vMark;
`,ns=`#include <project_vertex>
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
  float whole=4.*abs(dot(face,to))*max(dot(vN,to),.12)/(3.1416*far)*uRect[0].w; vMark=vec3(own.zw,min(1.,(a.x*uShare.x+a.y*uShare.y)/max(whole,1e-3))); }`,is=`uniform mat4 uCab; uniform vec4 uRect[15]; uniform vec3 uFront[2],uAround; uniform float uScreen,uExposure; uniform vec2 uSurface; uniform vec4 uLook,uUnder; uniform vec3 uGlow;
uniform highp sampler3D uWear; varying vec3 vLit,vP,vN,vL; varying vec3 vMark;
float within(float x,float w) { return smoothstep(-1.-w,-1.+w,x)-smoothstep(1.-w,1.+w,x); }
// how much of a flat bright shape a surface mirrors along r: its edges are as soft as the lobe is wide there (a: GGX alpha)
float mirrored(int i,vec3 at,vec3 r,float a) { vec3 c=uRect[i].xyz,u=uRect[i+1].xyz,v=uRect[i+2].xyz,face=cross(u,v); float den=dot(r,face); if (abs(den)<1e-7) return 0.;
  float t=dot(c-at,face)/den; if (t<.004) return 0.; vec3 q=at+r*t-c; float y=dot(q,v)/dot(v,v),x=dot(q,u)/dot(u,u)/(1.+uRect[i+1].w*y),w=2.*a*t+.002; return within(x,w/length(u))*within(y,w/length(v)); }
`,ss=`#include <color_fragment>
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
    vec3 e=uGlow*uExposure; ownLight=e*min(1.,1.5/max(max(e.r,max(e.g,e.b)),1e-4)); diffuseColor.rgb=base*(1.-metal)*vLit+mirror*seen+ownLight; }`;function rn({rows:e,...t}){if(!e)return an(t);let o=a=>n=>n.userData.own[a].value;return io(e.map(a=>an({...t,...a,values:{...t.values,...a.values}})),{diffuse:["vec3",a=>a.color],opacity:["float",a=>a.opacity],uSurface:["vec2",o("uSurface")],uGlow:["vec3",o("uGlow")],uLook:["vec4",o("uLook")],uUnder:["vec4",o("uUnder")]})}function an({values:e,metalness:t=0,roughness:o=.5,look:a={},glow:n=null,cab:s,field:r}){let l=new G({...e,fog:!1}),i=new ye(a.under??"#8a8a88"),c=new ye(n??0),u=l.userData.own={uSurface:{value:new D(t,o)},uGlow:{value:new y(c.r,c.g,c.b)},uLook:{value:new g(a.grain??0,1/(64*(a.size??.002)),a.grease??0,a.dirt??0)},uUnder:{value:new g(i.r,i.g,i.b,a.worn??0)}};return l.customProgramCacheKey=()=>"cab",l.onBeforeCompile=f=>{Object.assign(f.uniforms,s.uniforms,oe({}),{uExposure:r.uniforms.uExposure,uShare:{value:new D(s.max[0],s.max[1])}},u),f.vertexShader=rs+f.vertexShader.replace("#include <project_vertex>",ns),f.fragmentShader=is+f.fragmentShader.replace("#include <color_fragment>",ss)},l.onBeforeRender=s.ask,l}var ls=new Map([["unlit",G],["diffuse",ir],["pbr",Ut],["physical",Gt],["line",tr],["depth",sr],["points",or],["sprite",Ja]]);function tu(e,t={}){let o=e==="detailed"?Qr:e==="local-light"?Jr:e==="lamp-field"?jr:e==="far-field"?tn:e==="hall"?on:e==="cab"?rn:null,a=o??ls.get(e);if(!a)throw new Error("Unknown material kind "+e);for(let c of["onBeforeCompile","customProgramCacheKey","fragmentShader","vertexShader"])if(Object.hasOwn(t,c)||Object.hasOwn(t.values??{},c))throw new Error("Program hooks belong to the renderer: "+c);if(o)return o(t);let{through:n,skyTold:s,skyNarrow:r,...l}=t,i=new a(l);return s&&(i.defines={...i.defines,SKY_TOLD:""}),r&&(i.defines={...i.defines,SKY_NARROW:""}),(e==="unlit"||e==="sprite")&&(i.defines={...i.defines,SHINES:""}),n===void 0?i:ue(i,{through:n})}var nn={sun:[-.4917,.743,.454],rot:.21388,gain:[.835187,.796111,.738311],skyCurve:[1,16,.3],sunE:[3.8205,3.6657,3.1102],skyUp:[.9941,1.1091,1.5218],sh:[[.5406,.6077,.8296],[.4857,.5419,.7436],[.1528,.1838,.2509],[-.1577,-.184,-.2413],[-.1671,-.1889,-.2495],[.1574,.1871,.2608],[-.0703,-.0604,-.0572],[-.0968,-.1129,-.1551],[-.0345,-.0284,-.0339]],hazeSun:[.5665,.6418,.7979],hazeAway:[.2347,.2547,.3261]},sn={sun:[-.3202,.9,.2957],rot:-.125964,gain:[2.031618,2.140138,2.135629],skyCurve:[1,4,.3],sunE:[0,0,0],skyUp:[3.5376,3.8327,4.3617],sh:[[1.7662,1.9019,2.1396],[1.7285,1.8727,2.1311],[-.0113,-.0122,-.0157],[-.1005,-.107,-.1243],[-.0695,-.0752,-.0989],[.0229,.0244,.0216],[-.1938,-.2212,-.2726],[-.0146,-.0136,-.0143],[-.3407,-.3856,-.4748]],hazeSun:[.7979,.8383,.9005],hazeAway:[.6834,.7249,.7924]};var cs=!globalThis.process?.versions?.node,Ne=nn,so=1.05,be={...Ne,skyUp:Ne.skyUp.map((e,t)=>t===1?e*so:e),sh:Ne.sh.map(e=>e.map((t,o)=>o===1?t*so:t)),sunE:Ne.sunE.map((e,t)=>t===1?e-Ne.skyUp[1]*(so-1)/Ne.sun[1]:e)},un=new URLSearchParams(globalThis.location?.search).get("weather")??(cs?"overcast":"clear"),Re=un==="overcast",Ge=un==="cloud",T=Re||Ge,cu=e=>e>0||T,fn=(e=>e?e==="live":!Re)(new URLSearchParams(globalThis.location?.search).get("mirror")),us=[.86,.9,.97],fs=e=>us.map(t=>e*t),dn=fs(0);function ds(){let e=[.4,.39,.36],t=[.84,.81,.75],o=[],a=[Math.sqrt(Math.PI),Math.sqrt(3*Math.PI)/2];ft.getBasisAt(new y(...be.sun).normalize(),o);let n=be.sh.map((l,i)=>l.map((c,u)=>{let f=i===0?1:i<4?.94:.83;return c*1.18+(a[i]||0)*e[u]+o[i]*f*t[u]})),r=new ft().fromArray(n.flat()).getIrradianceAt(new y(0,1,0),new y).toArray();return{...be,sunE:dn,skyUp:r,sh:n}}var O=Ge?ds():Re?{...sn,sun:be.sun,sunE:dn}:be,V=O,oa=2e4,gt=3.912/oa-135e-7,aa=new y(...V.sun),ae=e=>`vec3(${e.map(t=>t.toFixed(4)).join(",")})`,j=(...e)=>({...e,length:e.length}),xt=new P(new Uint8Array([120,150,190,255]),1,1);xt.colorSpace=Do;xt.needsUpdate=!0;var wt=Ge?j(xt,xt):j(xt),fe=new Float32Array(8);fe[4]=1;var lo={a:1.5,white:6,grey:.18,colour:1},hn=(e,t,o)=>{let a=t**e,n=.18**e,s=(a-n/o)/(a-n);return{a:e,b:s,c:a-s*a}},{a:co,b:hs,c:ms}=hn(lo.a,lo.white,lo.grey),ln=hn(...V.skyCurve),W=e=>e.toFixed(5),cn=.18**co*(1/lo.grey-1),yt=`
vec3 filmOf(vec3 x){ x=pow(max(x,vec3(0.)),vec3(${W(co)})); return min(x/(${W(hs)}*x+${W(ms)}),vec3(1.)); }
vec3 keepOf(vec3 x){ x=pow(max(x,vec3(0.)),vec3(${W(co)})); return x/(x+${W(cn)}); }
vec3 lightOf(vec3 y){ y=clamp(y,0.,.9993); return pow(${W(cn)}*y/(1.-y),vec3(${W(1/co)})); }
vec3 skyOf(vec3 y){ y=min(y,vec3(.992)); return ${W(ln.c)}*y/(1.-${W(ln.b)}*y); }
vec3 encode(vec3 x){ return mix(x*12.92,1.055*pow(max(x,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),x)); }
vec3 decode(vec3 x){ return mix(x/12.92,pow((max(x,vec3(0.))+.055)/1.055,vec3(2.4)),step(vec3(.04045),x)); }
`,ra=`uniform vec4 uView[2]; float exposed(){ return uView[1].x; } float coneLight(){ return uView[1].y; }
`,ps=[.2126,.7152,.0722].reduce((e,t,o)=>e+t*(V.skyUp[o]+V.sunE[o]*V.sun[1])/Math.PI,0),uo=`${yt}
#define OUTDOORS (${(.18*ps).toFixed(4)}*mix(1.,.026,NIGHT))
${yr}vec3 stored(vec3 x){ return encode(keepOf(x*exposed())); }
vec3 finish(vec3 x){ return stored(rods(x)); }
`,uu=`vec3 print(vec3 x){ vec3 y=min(x,vec3(12.)); float m=max(y.r,max(y.g,y.b)),own=1.-min(y.r,min(y.g,y.b))/max(m,1e-4); return encode(mix(filmOf(x),filmOf(vec3(m))*y/max(m,1e-4),smoothstep(1.,4.,m)*smoothstep(.75,.95,own))); }
`,vs=3.912/6e4-135e-7,xs=[58e-7,135e-7,331e-7],mn=.93*gt,Ue=Re?V:be,gs=Ue.sh[0].map((e,t)=>e/(2*Math.sqrt(Math.PI))+[.13,.14,.11][t]*(Ue.sunE[t]*Ue.sun[1]+Ue.skyUp[t])/(2*Math.PI)),na=e=>xs.map((t,o)=>e(t,o)/(t+gt)),ws=na((e,t)=>(e+mn)*gs[t]),ys=na((e,t)=>e*3/(16*Math.PI)*Ue.sunE[t]),Es=na((e,t)=>mn*Ue.sunE[t]/(4*Math.PI)),fo=`
${T?"#define DIFFUSE_ONLY":""}
vec3 airOf(vec3 d){ float c=dot(normalize(d),${ae(V.sun)}),f=1.4624-1.36*c; // the light a ray ends in. The haze scatters by Henyey and Greenstein with g .68, that of the air of cities (Dubovik 2002)
  return mix(${ae(ws)}+${ae(ys)}*(1.+c*c)+${ae(Es)}*.5376/(f*sqrt(f)),vec3(.025,.021,.023),NIGHT); }
vec3 airDepth(float d){ return 1.-exp(-d*(vec3(5.8e-6,13.5e-6,33.1e-6)+${gt.toExponential(4)})); } // a day with SIGHT of sight (KAIST: 20 km): 3.912 / SIGHT in all, of which the air itself takes more blue than red
float airFall(float a,float b,float H){ float x=max(a,0.)/H,y=max(b,0.)/H; return abs(x-y)<1e-3?exp(-.5*(x+y)):(exp(-x)-exp(-y))/(y-x); } // mean density of a layer that thins as exp(-height/H), between two heights above the ground (1 on the ground)
vec3 airDepth(float d,float y0,float y1){ float g=45.,r=airFall(y0-g,y1-g,8000.),m=airFall(y0-g,y1-g,1200.); return 1.-exp(-d*(vec3(5.8e-6,13.5e-6,33.1e-6)*r+${gt.toExponential(4)}*m)); } // the same two parts with height: the air itself thins over 8 km, the haze over 1.2 km (Bruneton and Neyret 2008). Seen from above, the haze is thin; along the ground nothing changes
`,ia=be.skyUp.map((e,t)=>e/V.skyUp[t]),sa=`uniform sampler2D uPicture[${Ge?2:1}];
/* The sky is the farthest thing there is, and the same air lies in front of it as in front of a mountain: along a ray that leaves upwards the haze thins as exp(-height / 1.2 km),
   so its whole depth is haze x 1.2 km / sin(elevation). But the photograph was taken through air of its own. Its lowest degrees are the ground haze of that place alone, dim and pink
   (green .62 towards the sun, .25 beside, .21 away, .35 at ten degrees; airOf has .57, .35, .34 at 40 km of sight): there our air takes its place, all of it at one degree, none from seven on. Above, only the haze this day has more than that one is laid over it (until 2026-12-23 all of it was, a second time:
   grey clouds and a pale zenith). PHOTO: the sight on the day of the photograph, 60 km, a dry clear afternoon; read off how fast its clear sky darkens upwards, to about a third */
float skyAir(float y){ return 1.-smoothstep(.018,.125,y)*exp(-${((Re?4e-6:Math.max(gt-vs,4e-6))*1200).toFixed(4)}*exp(-max(cameraPosition.y-45.,0.)/1200.)/max(y,.004)); }
vec3 skyAt(vec3 d,float level){ float e=asin(clamp(d.y,-1.,1.)); vec2 u=vec2(atan(d.z,d.x)/6.2831853+${W(V.rot)},1.-(.5-max(e,.012)/3.14159265)/.53125); vec3 s=skyOf(textureLod(uPicture[0],u,${Io?`max(level-${Io}.,0.)`:"level"}).rgb)${Re?"":`*vec3(1.,${so.toFixed(2)},1.)`}; // the light the photographed sky really had
  ${Ge?`
  vec3 sun=normalize(${ae(V.sun)}),east=normalize(cross(sun,vec3(0.,1.,0.)));
  float facing=dot(d,sun);
  if(facing>.86){
    vec2 p=vec2(dot(d,east),dot(d,cross(east,sun)))/(.54*facing);
    vec4 layer=textureLod(uPicture[1],clamp(p*.5+.5,0.,1.),max(0.,level-1.4));
    float halo=smoothstep(.86,.985,facing);
    s=mix(s,vec3(1.6,1.62,1.7),.24*halo);
    s=s*(1.-layer.a)+4.*layer.rgb;
  }`:""}
  s*=mix(vec3(1.),vec3(${[.02,.028,.052].map((e,t)=>(e*ia[t]).toFixed(4)).join()}),NIGHT); return mix(s,airOf(d),skyAir(d.y)); }
`;async function fu(e,t){let o=`/cars/_/world/light/${Re?"overcast":"sky"}.jpg`,a=await vr(o,"sky-up",{later:2,wrapT:$t}),n=a??new Za(await createImageBitmap(await(await fetch(pr(o))).blob(),{colorSpaceConversion:"none",imageOrientation:"flipY"}));a||xr(Object.assign(n,{flipY:!1,colorSpace:Do,wrapS:J,minFilter:Bt})),Ge&&(wt[1]=(await import("./part-LC4VXSUJ.js")).sunCloud(e)),n.source.dataReady&&(n.needsUpdate=!0,e.initTexture(n)),wt[0]=n,t()}var ho=new Ee(new qe().setAttribute("position",new U(new Float32Array([-1,-1,1,3,-1,1,-1,3,1]),3)),new Nt({uniforms:{uPicture:{value:wt},uView:{value:fe}},depthWrite:!1,fog:!1,vertexShader:`varying vec3 d; void main(){ vec4 v=inverse(projectionMatrix)*vec4(position.xy,.5,1.); d=(vec4(v.xyz/v.w,0.)*viewMatrix).xyz;
#ifdef USE_REVERSED_DEPTH_BUFFER
 gl_Position=vec4(position.xy,0.,1.);
#else
 gl_Position=vec4(position.xy,1.,1.);
#endif
 }`,fragmentShader:`varying vec3 d; ${ra}#define NIGHT uView[0].w
${uo}${fo}${sa} void main(){ vec3 n=normalize(d); gl_FragColor=vec4(finish(skyAt(n,max(0.,log2(length(fwidth(n))*1304.)))),uView[0].x); }`}));ho.frustumCulled=!1;ho.renderOrder=1e6;ho.raycast=()=>{};ho.name="sky";var Et=new Float32Array(16);function mu(e){if(!e){Et[3]=Et[7]=0;return}let{at:t,along:o,half:a=.65,low:n=1,high:s=0,edge:r=-.01,kerb:l=.268,wide:i=1,power:c=1}=e,u=Math.hypot(o[0],o[2])||1;if(![...t,...o,a,n,s,r,l,i,c].every(Number.isFinite)||!(i>0))throw Error("headlight: "+JSON.stringify(e));Et.set([...t,n,...o,s,-o[2]/u,0,o[0]/u,a,r,l,1/(i*i),c])}var pn=`
uniform vec4 uBeam[4];
#define beamOn() (NIGHT>0.&&uBeam[0].w+uBeam[1].w>0.)
vec3 headBeam(vec3 P,vec3 n){ vec3 d=P-uBeam[0].xyz; float f=dot(d,uBeam[1].xyz); if(f<.15||f>260.) return vec3(0.);
  vec3 up=cross(uBeam[2].xyz,uBeam[1].xyz); float s=dot(d,uBeam[2].xyz),v=dot(d,up)/f,x=sign(s)*max(0.,abs(s)-uBeam[2].w)/f,edge=uBeam[3].x+uBeam[3].y*clamp(x,0.,.14),xx=x*x*uBeam[3].z,w=v-edge,r2=dot(d,d),r=sqrt(r2);
  float low=1.4*(smoothstep(.012,-.03,w)*(exp(min(w,0.)*9.-xx*9.)+.35*exp(min(w,0.)*2.5-xx*2.2))+.03*exp(-xx*3.-v*v*30.))*smoothstep(180.,90.,f)/(r2*.06+6.*r+70.);
  float high=(3.2*exp(-(xx+v*v)*45.)+1.1*exp(-(xx*3.+v*v*14.)))*smoothstep(260.,140.,f)/(r2*.02+5.*r+70.);
  float facing=max(-dot(n,d)/r,0.),e=(uBeam[0].w*low+uBeam[1].w*high)*smoothstep(0.,7.,f)*(.35*facing+.65*sqrt(facing))*uBeam[3].w*480.;
  return vec3(1.,.95,.87)*e/(1.+.3*e); }
`;var po=4,bt=5,vn=7;var bs=new WeakMap;function Rs(e,t,o,a){return!e.isMesh||e.isSkinnedMesh||e.morphTargetInfluences||!t.attributes.position||Array.isArray(o)||o.displacementMap||o.alphaTest||o.alphaMap||o.alphaHash||o.clipShadows?!1:a?a.before===e.onBeforeShadow&&a.after===e.onAfterShadow&&a.depth===e.customDepthMaterial:!e.isBatchedMesh&&!t.isInstancedBufferGeometry&&!e.customDepthMaterial&&e.onBeforeShadow===ct.prototype.onBeforeShadow&&e.onAfterShadow===ct.prototype.onAfterShadow}var la=[];function xn(e){let t=0,o=!1;for(let a of la){let n=a.deref();if(!n||(la[t++]=a,o||!n.visible||n.count===0))continue;let s=n.parent;for(;s&&s!==e&&s.visible;)s=s.parent;o=s===e}return la.length=t,o}var mo=class{constructor(){this.last=[],this.record=t=>{if(!this.valid||!t.castShadow||!(t.layers.mask&this.mask))return;let o=t.geometry,a=t.material,n=bs.get(t);if(!Rs(t,o,a,n)){this.valid=!1;return}n?.changes?.(this.frustum)&&(this.same=!1);let s=o.attributes.position,r=o.index,l=t.instanceMatrix??t._matricesTexture,i=this.last[this.n++]??={world:new ce};(i.mesh!==t||i.g!==o||i.p!==s||i.v!==s.version||i.ix!==r||i.iv!==r?.version||i.instances!==l||i.rev!==l?.version||i.count!==(t.count??o.instanceCount)||i.begin!==o.drawRange.start||i.length!==o.drawRange.count||i.visible!==a.visible||i.side!==(a.shadowSide??a.side)||i.wireframe!==a.wireframe||i.cull!==t.frustumCulled||!i.world.equals(t.matrixWorld))&&(this.same=!1,i.mesh=t,i.g=o,i.p=s,i.v=s.version,i.ix=r,i.iv=r?.version,i.instances=l,i.rev=l?.version,i.count=t.count??o.instanceCount,i.begin=o.drawRange.start,i.length=o.drawRange.count,i.visible=a.visible,i.side=a.shadowSide??a.side,i.wireframe=a.wireframe,i.cull=t.frustumCulled,i.world.copy(t.matrixWorld))}}reset(){this.last.length=0,this.valid=!1}unchanged(t,o,a=null){let n=1<<o;return this.same=this.valid&&n===this.mask,this.mask=n,this.frustum=a,this.valid=!0,this.n=0,t.traverseVisible(this.record),this.valid?(this.last.length!==this.n&&(this.same=!1),this.last.length=this.n,!!this.same):(this.reset(),!1)}};var pa={};Ai(pa,{DEEP:()=>zs,PATIENCE:()=>gn,View:()=>go,WIDE:()=>wn,WIDER:()=>yn,ask:()=>ma,casting:()=>Ls,due:()=>ha,since:()=>We,sizes:()=>da,stir:()=>Lt,throws:()=>Ss});var xo={on:!1},Rt=16,N=192,vo={sky:24,far:6},ca={sky:N/vo.sky,far:N/vo.far},ua={sky:[220,320],far:[900,1300]};var Ls=xo.on&&!T,gn=[0,.5,2],zs=4096,wn=1e3,yn=2.5,da=(e,t=[])=>(t[0]=e,t[1]=Math.min(5*e,700),t[2]=Math.max(wn,yn*t[1]),t),Ts=0,go=class{constructor(){this.place=0,this.R=0,this.cell=0,this.small=!1}set(t,o,a,n,s,r){return this.R===n&&this.x===o&&this.y===a&&this.cell===s&&this.small===r?this:(Object.assign(this,{axes:t,x:o,y:a,R:n,cell:s,small:r,place:++Ts}),this)}holds(t,o,a,n){let{axes:{r:s,u:r},R:l}=this;return Math.abs(s.x*t+s.y*o+s.z*a-this.x)<l+n&&Math.abs(r.x*t+r.y*o+r.z*a-this.y)<l+n}sees({min:t,max:o}){if(!(o.x>=t.x))return!1;let{axes:{r:a,u:n},R:s}=this,r=(t.x+o.x)/2,l=(t.y+o.y)/2,i=(t.z+o.z)/2,c=(o.x-t.x)/2,u=(o.y-t.y)/2,f=(o.z-t.z)/2;return Math.abs(a.x*r+a.y*l+a.z*i-this.x)<s+Math.abs(a.x)*c+Math.abs(a.y)*u+Math.abs(a.z)*f&&Math.abs(n.x*r+n.y*l+n.z*i-this.y)<s+Math.abs(n.x)*c+Math.abs(n.y)*u+Math.abs(n.z)*f}};function ha(e,t,o,a,n,s=[]){s.length=0,s.late=!1;let r=-1,l=i=>{let c=e[i],u=t[i];return c.x!==u.x||c.y!==u.y||c.ex!==u.ex||c.ez!==u.ez};for(let i=0;i<3;i++){let c=e[i],u=t[i];(!c||c.z!==u.z||c.R!==u.R||Math.abs(c.x-u.x)>=u.R||Math.abs(c.y-u.y)>=u.R)&&s.push(i)}if(!s.length&&!n){for(let i=0;i<3&&r<0;i++)l(i)&&(r=i);for(let i=0;i<3&&r<0;i++)a-o[i]>=gn[i]&&(r=i);r>=0&&s.push(r)}for(let i=0;i<3;i++)!s.includes(i)&&(l(i)||o[i]<1/0)&&(s.late=!0);return s}var En=[0,1,2].map(()=>new go),fa=new Set,We=[1/0,1/0,1/0],Ss=e=>(fa.add(e),Lt(),()=>{fa.delete(e),Lt()});function Lt(e=null,t=1/0){for(let o=0;o<3;o++){let a=En[o];a.place&&We[o]===1/0&&t>a.cell/2&&(!e||a.sees(e))&&(We[o]=I.picture)}}function ma(e,t,o,a,n,s,r){let l=En[e].set(t,o,a,n,s,r);We[e]=1/0;for(let i of fa)i.cast(l)}function bn(e){let t=e.whole??e,o=Math.ceil(Math.max(t.nx,t.nz)/1100);if(o<=1)return e;let a=c=>(o-Math.round(c/e.c)%o)%o,n=a(e.x0-t.x0),s=a(e.z0-t.z0),r=Math.ceil((e.nx-n)/o),l=Math.ceil((e.nz-s)/o),i=new Float32Array(r*l);for(let c=0;c<l;c++)for(let u=0;u<r;u++)i[c*r+u]=e.h[(s+c*o)*e.nx+n+u*o];return{...e,x0:e.x0+n*e.c,z0:e.z0+s*e.c,nx:r,nz:l,c:e.c*o,h:i}}var wo="vec3 lampLight(vec3 P,vec3 n,float h){ vec3 t=lampsOver(P.xz+n.xz*1.4); return t*t*4.*(n.y>0.?mix(.5,1.,n.y):mix(.5,.1,-n.y))*smoothstep(12.,4.,h); }";function As([e,t,o,,,,a],{x0:n,z0:s,nx:r,nz:l,c:i},c,u){let f=Math.max(2,t-c(e,o)),h=4.2*f,d=Math.max(0,Math.floor((e-h-n)/i)),m=Math.min(r-1,Math.ceil((e+h-n)/i)),p=Math.max(0,Math.floor((o-h-s)/i)),v=Math.min(l-1,Math.ceil((o+h-s)/i)),L=2.6*a*Math.min(1,60/(f*f)+.35);for(let x=p;x<=v;x++)for(let w=d;w<=m;w++){let S=n+(w+.5)*i,z=s+(x+.5)*i,Q=Math.hypot(S-e,z-o);if(Q>=h)continue;let ke=Math.max(1.5,t-c(S,z)),xe=Q/(1.15*ke);u(x*r+w,L/(1+xe*xe)**1.5*(1-(Q/h)**4))}}var Fs=e=>(t,o)=>e.h[Math.max(0,Math.min(e.nz-1,Math.round((o-e.z0)/e.c)))*e.nx+Math.max(0,Math.min(e.nx-1,Math.round((t-e.x0)/e.c)))],Ms=e=>({x0:e.x0-e.c/2,z0:e.z0-e.c/2,nx:2*e.nx,nz:2*e.nz,c:e.c/2}),ks=e=>Math.min(255,Math.sqrt(Math.max(0,e)/4)*255+.5);function Rn(e,t){let o=Ms(e),a=o.nx*o.nz,n=new Float32Array(3*a),s=Fs(e);for(let l of t)As(l,o,s,(i,c)=>{for(let u=0;u<3;u++)n[3*i+u]+=c*l[3+u]});let r=new Uint8Array(4*a);for(let l=0;l<a;l++)for(let i=0;i<3;i++)r[4*l+i]=ks(n[3*l+i]);return{nx:o.nx,nz:o.nz,px:r}}var va=128,xa=(e,t,o)=>(e.source.dataReady=!1,Object.assign(e,{format:t,type:o,minFilter:F,magFilter:F,wrapS:J,wrapT:J,generateMipmaps:!1,unpackAlignment:1,needsUpdate:!0})),Tn=xa(new te(null,N,N,2*Rt),B,st),ga=xa(new qo(null,N,N,2),lt,we),wa=xa(new qo(null,2*N,2*N,2),B,st),Fu=N*N*(2*Rt*4+8+32),ya=new Float32Array([0,0,1/(va*ca.sky),1/(va*ca.far),0,0,0,0]);var Mu=new te(null,1,1,1),ku=new y;var Hs=new Map;function Sn(e,t){let o=null,a=1/0;for(let n of Hs.values()){if(n.c>=a)continue;let s=Math.round((e-n.x0)/n.c),r=Math.round((t-n.z0)/n.c);s>=0&&r>=0&&s<n.nx&&r<n.nz&&(o=n.h[r*n.nx+s],a=n.c)}return o}var de=e=>e.toFixed(5),Ln=Object.fromEntries(Object.entries(vo).map(([e,t])=>[e,va/t])),Ve=e=>`1.-smoothstep(${de(ua[e][0])},${de(ua[e][1])},away)`,Cs=e=>`(clamp(layerOf(h),${de(.5/Rt)},${de(1-.5/Rt)})+${de(e)})*.5`,zn=(e,t)=>`if(w>0.){ vec3 q=P+n*vec3(${de(Ln[e])},1.3,${de(Ln[e])}); vec2 u=(q.xz-uBox.xy)*uBox.${"zw"[t]}; vec2 g=textureLod(uFloor[0],vec3(u,${de(t)}),0.).rg; if(g.y>0.){ float h=q.y-g.x/g.y-60.; v+=w*textureLod(uField[0],vec3(u,${Cs(t)}),0.); high+=w*g.y*h; had+=w*g.y; } }`,An=`/* what the lamps give the ground there, as its root (lamp-map.js) */
vec3 lampsOver(vec2 at){ float away=distance(at,cameraPosition.xz); vec4 t=(${Ve("sky")})*textureLod(uLamp[0],vec3((at-uBox.xy)*uBox.z,0.),0.); return t.rgb+(1.-t.a)*(${Ve("far")})*textureLod(uLamp[0],vec3((at-uBox.xy)*uBox.w,1.),0.).rgb; }
`,Fn=`
/* the sky at a point beside a surface: its share by direction (light.js settle), and how high it lies above the ground. What of the ground lies in the sun nobody has worked out: these cells are made under cloud */
vec4 skyOver(vec3 P,vec3 n,out float high,out float sunny){ float away=distance(P.xz,cameraPosition.xz),had=0.; high=0.; sunny=1.; vec4 v=vec4(0.);
  { float w=${Ve("sky")}; ${zn("sky",0)} }
  { float w=(1.-had)*(${Ve("far")}); ${zn("far",1)} }
  high+=(1.-had)*9.; return v+(1.-had)*vec4(.5,1.,.5,1.); }
${An}`,Hu={uniforms:e=>({uBox:{value:ya},uFloor:{value:e(ga)},uLamp:{value:e(wa)}}),GLSL:`uniform vec4 uBox[2]; uniform sampler2DArray uFloor[1],uLamp[1];
#define uBox uBox[0]
${An}
${wo}
vec3 lampsAt(vec3 P,vec3 n){ if(NIGHT<=0.) return vec3(0.); float away=distance(P.xz,cameraPosition.xz); vec2 g=(${Ve("sky")})*textureLod(uFloor[0],vec3((P.xz-uBox.xy)*uBox.z,0.),0.).rg; g+=(1.-g.y)*(${Ve("far")})*textureLod(uFloor[0],vec3((P.xz-uBox.xy)*uBox.w,1.),0.).rg; return lampLight(P,n,g.y>0.?P.y-g.x/g.y-60.:9.)*NIGHT; }
`};var Ps=T?24:64,Xe=Ps;var H=xo.on,Y=16,jn=15/Math.log2(61),Kn=e=>e.toFixed(5),ie=y,Ye=e=>`vec3(${e.toArray().map(t=>t.toFixed(9)).join(",")})`,Mn=3,Ro=new Oe,Xn=new cr,me=new $o;Ro.matrixWorldAutoUpdate=!1;Xn.layers.set(9);me.layers.set(9);me.castShadow=!0;me.matrixAutoUpdate=!1;var Os=new Pe(1,1,{depthBuffer:!1}),Yn=e=>{let t=new ie(0,1,0).cross(e).normalize();return{d:e,r:t,u:new ie().crossVectors(e,t)}};function At(e){let t=new Pe(e,e,{format:Co});return t.depthTexture=new rr(e,e,Ka),Object.assign(t.depthTexture,{format:Xa,compareFunction:It,minFilter:F,magFilter:F}),t}var Sa=!0,Gu=e=>{Sa=!!e},Aa=!1,Zn=e=>Aa=!!e.capabilities.reversedDepthBuffer;function Ma(e,t,o,a,n,s,r,l,i,c,u=[0,0],f=!1){o.depthTexture.compareFunction=Zn(e)?Po:It;let h=me.shadow,d=h.camera;d.layers.set(c?bt:po),f&&d.layers.enable(vn),h.map=o,h.mapSize.set(o.width,o.height),h.updateMatrices=()=>{d.position.copy(a.r).multiplyScalar(n).addScaledVector(a.u,s).addScaledVector(a.d,i),d.quaternion.setFromRotationMatrix(new ce().makeBasis(a.r,a.u,a.d)),Object.assign(d,{left:-r,right:r,top:r,bottom:-r,near:0,far:i-l}),d.updateProjectionMatrix(),d.projectionMatrix.elements[8]-=u[0]/r,d.projectionMatrix.elements[9]-=u[1]/r,d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.updateMatrixWorld(),h._updateMatrix(d,h.matrix,h.getFrustum())},Ro.children=[me,...t.children];let m=e.getRenderTarget();e.setRenderTarget(Os),e.render(Ro,Xn),e.setRenderTarget(m)}function Wu(e,t){if(T)return;let o=At(2),a=e.getRenderTarget(),n=me.shadow.map;try{for(let s of t)s.layers.enable(bt);Ma(e,{children:t},o,k,0,0,1,-1,1,!0)}finally{Ro.children=[],me.shadow.map=n,e.setRenderTarget(a),o.dispose()}}var St=jt.shadow,ze=T?j():j(At(1),At(1),At(1)),ka=new Float32Array(12),_=new Float32Array([0,1,0,0]),Qn=H?ya:new Float32Array([0,0,1,1,1.3,1.3,1.3,0]),Ea=(e,t,o,a,n)=>{let s=a?new Qa(t,o,a,n):new Pe(t,o,n);return s.texture.wrapR=$t,s},kn={minFilter:F,magFilter:F,depthBuffer:!1},Jn=new te(new Uint8Array([128,255,128,255]),1,1,1),ei=new P(new Float32Array([-1e3,1]),1,1,lt,ee);Jn.needsUpdate=ei.needsUpdate=!0;var Ha=new P(new Uint8Array(4),1,1);Ha.needsUpdate=!0;var bo=j(H?wa:Ha),ti=T?j():j(...[0,1,2].map(e=>ze[e].depthTexture)),kt=j(H?Tn:Jn),Ft=j(H?ga:ei),qs=new Float32Array(4),_s={uShadow:ti,uLevel:ka,uRange:_,uBox:Qn,uField:kt,uFloor:Ft,uLamp:bo,uPicture:wt,uJitter:qs,uView:fe,uBeam:Et};for(let e of["lambert","phong","standard","physical","toon"])for(let[t,o]of Object.entries(_s))_e[e].uniforms[t]={value:o};var k=Yn(aa.clone().normalize()),$s=O.sunE.map(e=>e*O.sun[1]),C=dt,Bs=`float layerOf(float h){ return (log2(1.+max(h,0.)/1.5)*${Kn(jn)}+.5)/${Y}.; }`,Is=`
vec4 skyOver(vec3 P,vec3 n,out float high,out float sunny){ vec3 q=P+n*skyStep(); vec2 u=(q.xz-uBox.xy)*uBox.zw,g=texture(uFloor[0],u).rg; high=q.y-g.x-60.; sunny=g.y; return texture(uField[0],vec3(u,layerOf(high))); }
vec3 lampsOver(vec2 at){ return texture(uLamp[0],(at-uBox.xy)*uBox.zw).rgb; }
`,Ns=e=>`float sun${e}(vec3 p,float k){ vec2 t=vec2(1./${jt.shadow}.); vec2 u=(p.xy${e?"":"-uRange.zw*(p.z-uRange.x)"}-uLevel[${e}].xy)*uLevel[${e}].z+.5+uJitter.xy*t; float z=(uRange.x-p.z)*uRange.y; vec4 o=vec4(-.75,-.75,.75,.75)*t.xyxy;
#ifdef USE_REVERSED_DEPTH_BUFFER
  z=1.-z;
#endif

  return .25*(texture(uShadow[${e}],vec3(u+o.xy,z))+texture(uShadow[${e}],vec3(u+o.zy,z))+texture(uShadow[${e}],vec3(u+o.xw,z))+texture(uShadow[${e}],vec3(u+o.zw,z))); }`;var Hn={faint:1/8,detail:jt.detail},Vu={value:0};C.common+=`
float shown(float n){ return smoothstep(1.,2.,n); }
#define FAINT ${Hn.faint.toFixed(4)}
#define DETAIL_PIXEL ${Hn.detail.toFixed(4)}
`;C.lights_pars_begin+=`
uniform sampler2DShadow uShadow[3]; uniform vec4 uLevel[3],uRange[1],uBox[2],uJitter[1],uView[2]; uniform sampler3D uField[1]; uniform ${H?"sampler2DArray":"sampler2D"} uFloor[1],uLamp[1]; float exposed(){ return uView[1].x; } float coneLight(){ return uView[1].y; } vec3 skyStep(){ return uBox[1].xyz; }
#define uRange uRange[0]
#define uBox uBox[0]
#define uJitter uJitter[0]
#define uView uView[0]
#define NIGHT uView.w
float litSun=1.,litOpen=1.,litHigh=9.; vec4 litField=vec4(.5,1.,.5,1.); // litHigh: metres above the ground, litField: the sky that is seen from there, as the field holds it (both known after the light of the sky has been worked out)
#define HAS_COVER
float litCover=1.;
#define LIT_GROUND ${ae(O.sunE.map((e,t)=>(e*O.sun[1]+O.skyUp[t])*.17/Math.PI))} // the light an open ground of .17 gives back by day: what stands before the lower half of a mirroring metal (materials/coating.js, which the server reads too and which therefore knows no sky)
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
${uo}${fo}${sa}${Bs}${H?Fn:Is}${pn}
#define litWorld() (cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz)
#ifdef DIFFUSE_ONLY
float sunlight(vec3 P,vec3 n){ return 0.; }
#else
${[0,1,2].map(Ns).join(`
`)}

float sunlight(vec3 P,vec3 n){ // n: the real surface, not a bumped one
  const vec3 sx=${Ye(k.r)},sy=${Ye(k.u)},sz=${Ye(k.d)}; float c=dot(n,sz),s=sqrt(max(1.-c*c,0.)); vec3 p=vec3(dot(P,sx),dot(P,sy),dot(P,sz)),q=vec3(dot(n,sx),dot(n,sy),c);
  /* Three maps of the sun's view lie inside each other, each coarser than the one within. A point is read from the map whose cells are the size of a pixel there, as a picture is read
     at the copy that fits the pixel (docs/renderer.md, law 3): between two maps by the logarithm of the sizes, so the shadow is about as soft as one pixel wherever a map that fine
     reaches. Then it does not matter which map a point happens to lie in: the fine map may move on or change its size and the picture stays (laws 2 and 4). Read from the finest
     map it lay in, a shadow was sharper than the screen could show far away, and everything changed when the map did (apps/viewer/test/perf/approach.mjs, 2026-12-22).
     wa, wb: towards the rim of a map the next one takes over, across the outer quarter of its half width: where the map that fits does not reach, the next best is used. */
  vec2 a=abs((p.xy-uLevel[0].xy)*uLevel[0].z),b=abs((p.xy-uLevel[1].xy)*uLevel[1].z); float wa=1.-smoothstep(.36,.49,max(a.x,a.y)),wb=1.-smoothstep(.36,.49,max(b.x,b.y)),v=0.;
  float fp=max(distance(P,cameraPosition)*uView.z,1e-5); wa*=1.-clamp(log(fp/uLevel[0].w)/log(uLevel[1].w/uLevel[0].w),0.,1.); wb*=1.-clamp(log(fp/uLevel[1].w)/log(uLevel[2].w/uLevel[1].w),0.,1.); // fp: the size of a pixel at P (0 in a pass without an eye: the finest map)
  if(wb<1.) v=sun2(p+q*uLevel[2].w*(.5+2.*s)+vec3(0.,0.,uLevel[2].w*.4),0.);${H?`
  { vec2 e=abs((p.xy-uLevel[2].xy)*uLevel[2].z); v=mix(1.,v,1.-smoothstep(.36,.49,max(e.x,e.y))); } // cells have no widest map that holds everything: beyond this one lies the sun`:""}
  if(wb>0.&&wa<1.) v=mix(v,sun1(p+q*uLevel[1].w*(.5+2.*s)+vec3(0.,0.,uLevel[1].w*.4),0.),wb);
  if(wa>0.) v=mix(v,sun0(p+q*uLevel[0].w*(.6+2.2*s)+vec3(0.,0.,uLevel[0].w*.5),0.),wa); return v; }
#endif
/* The light of the lamps at night, at a point h metres above the ground: read from the map of what they give the ground (lamps() below), a little way out from the surface.
   A wall gets less than the ground, an underside only what the ground throws back; above the lamps, which shine downwards, there is none. */
${wo}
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
  vec3 back=(${ae($s)}*sunny+${ae(O.skyUp)}*up)*vec3(.22,.215,.19); vec3 all=max(sky,vec3(0.))*litOpen+back*(.5-.5*n.y+(1.-litOpen)*(.5+.5*n.y)*.6)*mix(1.,.02,NIGHT);
  #ifndef LEAF
    all*=mix(1.,1.+.5*(1.-abs(n.y)),NIGHT); // at night the glow of the town comes from the side: walls get more of it than the ground // by day the shade is as dark as the light makes it: opening it up, the deeper the more, took the depth out of every recess
  #endif
  if(NIGHT>0.) { all+=lampLight(P,n,h)*NIGHT; if(beamOn()) all+=headBeam(P,n)*NIGHT; }
  return all; }
`;var Cn=(e,t,o)=>{let a=e.indexOf(t),n=e.indexOf(o,a);if(a<0||n<0)throw new Error("three.js shader changed: "+t);return[e.slice(0,a),e.slice(n+o.length)]};{let[e,t]=Cn(C.lights_fragment_begin,"#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )",`#pragma unroll_loop_end
#endif`),[o,a]=Cn(t,"vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );",`irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif`);C.lights_fragment_begin=`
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
  #endif`+a}C.lights_fragment_maps+=`
#if defined( RE_IndirectSpecular ) && defined( STANDARD )
  { vec3 r=transformNormalByInverseViewMatrix(reflect(-geometryViewDir,geometryNormal),viewMatrix); radiance+=skyAt(r,material.roughness*8.)*litOpen; iblIrradiance+=irradiance*.3183; }
#endif
`;var oi=`
#if ( defined( ALPHA_TO_COVERAGE ) || defined( SECOND ) ) && defined( HAS_COVER )
 gl_FragColor.a=litCover<1.?clamp(litCover+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.25,0.,1.):1.; /* four samples a pixel give five steps of cover: a little noise of one step spreads them, so that something fading does not go in jumps */
#elif defined( OPAQUE )
 gl_FragColor.a=uView.x;
#endif
`,Mt="( defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG ) || defined( TOON ) )";C.fog_pars_vertex=`#if defined( USE_FOG ) && !${Mt}
 varying vec3 vAir;
#endif
`;C.fog_vertex=`#if defined( USE_FOG ) && !${Mt}
 vAir=mvPosition.xyz;
#endif
`;C.lights_pars_begin=`#define FINISH
`+C.lights_pars_begin;C.alphatest_fragment=C.alphatest_fragment.replace("smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );","clamp( ( diffuseColor.a - alphaTest ) / max( fwidth( diffuseColor.a ), .0001 ) + .5, 0., 1. );")+`
#if defined( USE_ALPHATEST ) && defined( ALPHA_TO_COVERAGE ) && defined( HAS_COVER )
 litCover*=diffuseColor.a;
#endif
`;C.fog_pars_fragment=`#if defined( USE_FOG ) && !${Mt}
 varying vec3 vAir;
#elif defined( USE_FOG )
#define vAir (-vViewPosition)
#endif
`;var ai=`
#if ${Mt} && defined( FALLEN )
 ownLight=totalEmissiveRadiance*(1.-FALLEN);
#elif ${Mt}
 ownLight=totalEmissiveRadiance;
#elif defined( SHINES ) || defined( ADDS_LIGHT )
 ownLight=gl_FragColor.rgb;
#endif
`,ri=e=>`
#ifdef GLASS
 ${dr(e)}
#else
 gl_FragColor.rgb=finish(${e});
#endif
`;C.tonemapping_fragment=`
#if !defined( USE_FOG ) && defined( FINISH )
#ifdef ADDS_LIGHT
 gl_FragColor.rgb*=gl_FragColor.a;
#endif
${ai}${ri("gl_FragColor.rgb")} ${oi}
#endif
`;C.fog_fragment=`
#if defined( USE_FOG ) && defined( FINISH )
 { vec3 av=(vec4(vAir,0.)*viewMatrix).xyz; vec3 thick=airDepth(length(av),cameraPosition.y,cameraPosition.y+av.y);${ai} ownLight*=1.-thick; vec3 kept=mix(gl_FragColor.rgb,airOf(av)
#ifdef GLASS
 *gl_FragColor.a /* the haze before the pane lies on what is behind it already */
#endif
 ,thick)
#ifdef ADDS_LIGHT
 *gl_FragColor.a
#endif
 ;${ri("kept")} }
 ${oi}
#endif
`;for(let e of["basic","points","sprite","dashed","matcap"])_e[e]&&(_e[e].fragmentShader=`#define FINISH
${ra}#define uView uView[0]
#define NIGHT uView.w
${uo}${fo}
`+_e[e].fragmentShader,_e[e].uniforms.uView={value:fe});var ju={sun:.02,sky:.055*ia[1]},se=new ar(new qe,new Nt({uniforms:{uView:{value:fe.subarray(0,4)},uTall:{value:800}},transparent:!0,depthWrite:!1,blending:Ga,vertexShader:"attribute vec4 tone; varying vec4 vTone; uniform float uTall; uniform vec4 uView; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; float d=max(-p.z,1.),px=1.6*tone.a*uTall*projectionMatrix[1][1]*.5/d,least=uTall*.0042; gl_PointSize=max(px,least)*step(.01,uView.w); vTone=vec4(tone.rgb*uView.w*mix(.9,min(1.,px*px/(least*least)*1.5+.35),step(px,least)),1.); }",fragmentShader:"varying vec4 vTone; void main(){ vec2 c=gl_PointCoord*2.-1.; float r2=dot(c,c); if(r2>1.) discard; gl_FragColor=vec4(vTone.rgb*(exp(-r2*9.)*.9+exp(-r2*2.2)*.18)*(1.-r2),1.); }"})),Us=new g;se.frustumCulled=!1;se.name="lamp-glow";se.visible=!1;se.renderOrder=9;se.onBeforeRender=(e,t,o)=>{se.material.uniforms.uTall.value=e.getCurrentViewport(Us).w};var ni=new $o(new ye(...O.sunE.map(e=>e/(O.sunE[0]||1))),O.sunE[0]);ni.position.copy(aa).multiplyScalar(300);var Gs=new ur(new ft().fromArray(O.sh.flat()),1),R=null,Dn=0,Pn=(e,t)=>{if(H)return Dn=Sn(e,t)??Dn;if(!R)return 0;let o=Math.max(0,Math.min(R.nx-1,Math.round((e-R.x0)/R.c))),a=Math.max(0,Math.min(R.nz-1,Math.round((t-R.z0)/R.c)));return R.h[a*R.nx+o]};function Ws(e){R=e=bn(e),H||Qn.set([e.x0-e.c/2,e.z0-e.c/2,1/(e.nx*e.c),1/(e.nz*e.c),e.c,1.3,e.c])}var On=[],qn=[],_n=[],$n=[],Vs=new ct().onBeforeRender,Fa=NaN,K=null,js=new Set(["curb","steps","paint","road","parking","sidewalk","plaza","path","soil","pitch"]),Bn=new Set(["curb","steps"]);function Ks(e){e?.alphaToCoverage&&!Sa?(e.alphaToCoverage=!1,e.defines={...e.defines,CUTOUT:""},e.needsUpdate=!0):Sa&&e?.defines&&("LEAF"in e.defines||"COVER"in e.defines)&&!("SECOND"in e.defines)&&!e.alphaToCoverage&&(e.alphaToCoverage=!0,e.needsUpdate=!0)}var ba=new mo,In=new er;function Ku(e){let t=0,o=0,a=new _o,n=new _o;e.updateMatrixWorld();let s=(r,l)=>{if(!(!r.visible&&!r.userData.clustered)){if(r.isMesh){let i=r.material;if(Ks(i),l&&(i?.transparent&&(r.layers.enable(Mn),$n.push(r)),fn&&r.userData.share&&!r.userData.ask&&(r.userData.ask=r.onBeforeRender,r.onBeforeRender=Vs),r.userData.ask&&qn.push(r)),js.has(r.name)&&_n.push(r),(Bn.has(r.name)||r.userData.b)&&(r.castShadow=!0),r.castShadow&&(r.layers.enable(bt),!l&&!Bn.has(r.name)&&r.layers.enable(po),!r.userData.forOthers)){let c=r.geometry,u=r.matrixWorld.elements;t=(t*31+r.id*7+c.id*13+(r.instanceMatrix?.count??r.count??0)+u[12]*3.1+u[13]*5.3+u[14]*7.7+u[0]*11)%1e9,o++;let f=r.isInstancedMesh?(r.boundingBox||r.computeBoundingBox(),r.boundingBox):(c.boundingBox||c.computeBoundingBox(),c.boundingBox);f&&!f.isEmpty()&&(n.copy(f).applyMatrix4(r.matrixWorld),[n.min.x,n.min.y,n.min.z,n.max.x,n.max.y,n.max.z].every(Number.isFinite)?a.union(n):r.userData.bad||(r.userData.bad=!0,console.warn("그림자 범위에서 뺌 (NaN 좌표):",r.name||r.type)))}}for(let i of r.children)s(i,l)}};{let r=[];for(let i of e.children){i.userData.lamps&&r.push(i.userData.lamps);for(let c of i.children)c.userData.lamps&&r.push(c.userData.lamps)}let l=r.map(i=>i.length+":"+(i[0]?.[0]??0)+":"+(i.at(-1)?.[2]??0)).join();l!==Vn&&(Vn=l,Le=r.flat(),ui())}qn=[],_n=[],$n=[],On=e.children.filter(r=>r.getObjectByName("pond"));for(let r of[ni,Gs])r.layers.enable(Mn);for(let r of e.children)s(r,On.includes(r));return o+t===Fa?!1:(Fa=o+t,K=o&&!a.isEmpty()?a:null,!0)}var ii=e=>{let t=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9];for(let a=0;a<8;a++){let n=new ie(a&1?K.max.x:K.min.x,a&2?K.max.y:K.min.y,a&4?K.max.z:K.min.z);[e.r,e.u,e.d].forEach((s,r)=>{let l=n.dot(s);t[r]=Math.min(t[r],l),o[r]=Math.max(o[r],l)})}return{cx:(t[0]+o[0])/2,cy:(t[1]+o[1])/2,R:Math.max(o[0]-t[0],o[1]-t[1])/2+4,z0:t[2]-30,z1:o[2]+5}},q=[null,null,null],re=new ie,je=new ie,Nn=null,Ra=1;function si(e){e.getWorldDirection(je);let t=Math.max(1.5,e.position.y-Pn(e.position.x,e.position.z)),o=Math.hypot(je.x,je.z)||.001,a=Math.min(Math.PI-.1,Math.max(.06,Math.asin(-je.y)+e.fov*Math.PI/360)),n=t/Math.sin(a),s=Math.log2(n*1.6/26);Math.abs(s-Ra)>.62&&(Ra=Math.max(0,Math.round(s)));let r=Math.min(416,26*2**Ra),l=Math.min(t/Math.tan(a),900)+r*.75;return re.set(e.position.x+je.x/o*l,0,e.position.z+je.z/o*l),re.y=Pn(re.x,re.z),r}var ne={maps:[0,0,0],sky:0,now:-1,cache:!0,reused:0,late:!1};function Lo(e,t,o,a,n,s,r,l){ze[o].width!==St&&ze[o].setSize(St,St);let i=2*s/St;ne.maps[o]++,ne.now=o,o||(_[2]=l?.[0]||0,_[3]=l?.[1]||0),a=Math.round(a/i)*i,n=Math.round(n/i)*i,H&&ma(o,k,a,n,s,i,i<.08),Ma(e,t,ze[o],k,a,n,s,r.z0,r.z1,i<.08,l,!o&&i<.08),ka.set([a,n,.5/s,i],o*4),q[o]={...q[o],cx:a,cy:n,R:s,n:I.n},ne.now=-1}var yo=8,li=(e,t)=>[Math.round(e/yo)*yo,Math.round(t/yo)*yo];function Xu(e,t,o,a,n=!1,s=!0){if(ne.late=!1,T)return 0;if(H)return Ys(e,t,o,a,n,s);a&&ba.reset();let r=0;if(a&&(q.fill(null),Nn=null),!s)return 0;if(!K)return _.set([0,0,0,0]),0;let l=Nn||=ii(k),i=si(o),c=re.dot(k.r),u=re.dot(k.u),[f,h]=li(o.position.x,o.position.z),d=0;_[0]=l.z1,_[1]=1/(l.z1-l.z0),q[2]||(Lo(e,t,2,l.cx,l.cy,l.R,l),d++);for(let[m,p]of[[0,i],[1,Math.min(i*5,700)]]){let v=p/4,L=Math.round(c/v)*v,x=Math.round(u/v)*v,w=q[m],S=!1;if(w&&w.R===p){if(w.gx===L&&w.gy===x&&(m||w.ex===f&&w.ez===h))continue;if(d||n){ne.late=!0;continue}w.gx===L&&w.gy===x&&(S=!_[2]&&!_[3])}if(!m)if(ne.cache&&!mr(p)){let z=2*p/St<.08?bt:po;if(ba.unchanged(t,z,S?In:null)&&S){w.ex=f,w.ez=h,ne.reused++,r++,d++;continue}}else ba.reset();Lo(e,t,m,L,x,p,l),m||In.copy(me.shadow.getFrustum()),Object.assign(q[m],{gx:L,gy:x,ex:f,ez:h}),d++}return d-r}var La=[{},{},{}],za=[0,0,0],zt=[],Tt={z0:0,z1:0},Xs=!1;function Ys(e,t,o,a,n,s){if(a&&Lt(),Xs=s,!s)return 0;let{DEEP:r}=pa,l=si(o),i=re.dot(k.r),c=re.dot(k.u),u=Math.round(re.dot(k.d)/r)*r,[f,h]=li(o.position.x,o.position.z);da(l,za);for(let d=0;d<3;d++){let m=za[d]/4;Object.assign(La[d],{x:Math.round(i/m)*m,y:Math.round(c/m)*m,R:za[d],z:u,ex:d?0:f,ez:d?0:h})}ha(q,La,We,I.picture,n,zt),ne.late=zt.late,Tt.z0=u-1.5*r,Tt.z1=u+1.5*r,_[0]=Tt.z1,_[1]=1/(3*r),!zt.includes(0)&&I.dt>0&&q[0].n!==I.n&&xn(t)&&Lo(e,t,0,q[0].x,q[0].y,q[0].R,Tt);for(let d of zt){let m=La[d];Lo(e,t,d,m.x,m.y,m.R,Tt),Object.assign(q[d],m)}return zt.length}var zo=new Ee(new qe().setAttribute("position",new U(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3))),ci=new Oe,To=Object.assign(new lr,{updateProjectionMatrix(){}});zo.frustumCulled=!1;ci.add(zo);function he(e,t,o,a,n=null){zo.material=t,e.setRenderTarget(o,a);let s=()=>e.render(ci,To);n?n(s):s(),e.setRenderTarget(null)}var Un=new Set,Z=(e,t,o)=>{let a=new nr({glslVersion:Ya,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(e).map(([n,s])=>[n,{value:s}])),vertexShader:"in vec3 position; out vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; precision highp sampler2DShadow; precision highp sampler3D; in vec2 v; out vec4 o;
${t}`,...o});return Un.add(a),a.addEventListener("dispose",()=>Un.delete(a)),a},Zs=e=>{let t=(.5+e*.7548776662)%1,o=(.5+e*.569840291)%1,a=.06+.93*t,n=Math.sqrt(1-a*a),s=2*Math.PI*o;return new ie(n*Math.cos(s),a,n*Math.sin(s))},Te=null,le=null,Se=null,Eo=null,X=0,Je,Ze,Ae,Qs=null,Ca=[],Ta=3072,Ke=At(1);var Le=null,Gn=null,Wn="",Vn="",Js=e=>{let t=0;for(let o=0;o<e.length;o+=97)t+=e[o];return e.length+":"+t};function ui(){if(H||!R||!Le)return;let e=Js(R.h);if(Gn===Le&&Wn===e)return;Gn=Le,Wn=e;let{nx:t,nz:o,px:a}=Rn(R,Le),n=new P(a,t,o);Object.assign(n,{minFilter:F,magFilter:F,needsUpdate:!0}),bo[0]!==Ha&&bo[0].dispose(),bo[0]=n;let s=Le.length,r=new Float32Array(s*3),l=new Float32Array(s*4);Le.forEach(([i,c,u,f,h,d,m],p)=>{r.set([i,c-.06,u],p*3),l.set([f,h,d,Math.sqrt(m)],p*4)}),se.visible=s>0,se.geometry.dispose(),se.geometry=new qe().setAttribute("position",new U(r,3)).setAttribute("tone",new U(l,4))}function el(){let{nx:e,nz:t}=R;Te?.dispose(),Eo?.dispose();for(let o of[le,Se])o&&(o.texture===kt[0]||o.texture===Ft[0]?Ca.push(o):o.dispose());Eo=new P(R.h,e,t,Co,ee),Eo.needsUpdate=!0,Te=Ea(0,e*4,t*4,0,{type:we,minFilter:De,magFilter:De,depthBuffer:!1}),le=Ea(0,e,t,Y,kn),Se=Ea(0,e,t,0,{...kn,format:lt,type:we}),tl();for(let o of[Je,Ze,Ae]){let a=o.uniforms;a.uH&&(a.uH.value=Eo),a.uG?.value.set(R.x0,R.z0,R.c,0),a.uSum&&(a.uSum.value=Te.texture),a.uCells&&(a.uCells.value=[e,t])}}function tl(){if(Je)return;let e=`uniform sampler2D uH; uniform vec4 uG; uniform ivec2 uCells; float heightOf(int l){ return 1.5*(exp2(float(l)/${Kn(jn)})-1.); }`,t=[1,1];if(Je=Z({uH:null,uG:new g,uCells:t,uMap:Ke.depthTexture,uR:new ie,uU:new ie,uD:new ie,uC:new g,uZ:new D},`${e} uniform sampler2DShadow uMap; uniform vec3 uR,uU,uD; uniform vec4 uC; uniform vec2 uZ;
    void main(){ ivec2 n=uCells,p=ivec2(gl_FragCoord.xy),q=p/n,c=p-q*n; float h=max(heightOf(q.y*4+q.x),.35); vec3 P=vec3(uG.x+float(c.x)*uG.z,texelFetch(uH,c,0).r+h,uG.y+float(c.y)*uG.z); P+=uD*.35; vec2 u=(vec2(dot(P,uR),dot(P,uU))-uC.xy)*uC.z+.5; float zz=(uZ.x-dot(P,uD))*uZ.y;
#ifdef REV
      zz=1.-zz;
#endif
      float a=texture(uMap,vec3(u,zz));
      o=vec4(.4886*uD,.2821)*a; }`,{defines:Aa?{REV:""}:{},blending:Ce,blendSrc:ge,blendDst:ge,blendSrcAlpha:ge,blendDstAlpha:ge,transparent:!0}),Ze=Z({uSum:null,uCells:t,uN:1,uL:0},`uniform sampler2D uSum; uniform float uN; uniform int uL; uniform ivec2 uCells;
    vec4 at(ivec2 c){ c=clamp(c,ivec2(0),uCells-1); return texelFetch(uSum,c+ivec2(uL%4,uL/4)*uCells,0)*uN; } // cells inside a building see nothing and would darken its walls: they take the value of their neighbours outside
    void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 s=at(c); if(s.a<.05){ vec4 t=vec4(0.); float w=0.; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec4 q=at(c+ivec2(i,j)); float k=q.a<.05?0.:1./float(i*i+j*j); t+=q*k; w+=k; } if(w>0.) s=t/w; }
      o=vec4(s.x/.767*.5+.5,s.y/1.535,s.z/.767*.5+.5,s.a/1.772); }`),T){Ae=Z({uH:null},`uniform sampler2D uH;
      void main(){ o=vec4(texelFetch(uH,ivec2(gl_FragCoord.xy),0).r-60.,0.,0.,1.); }`);return}Ae=Z({uH:null,uG:new g,uCells:t,uSun:ti[2],uSum:null,uL:new g,uZ:new D,uKnown:0},`${e} uniform sampler2DShadow uSun; uniform sampler2D uSum; uniform vec4 uL; uniform vec2 uZ; uniform float uKnown;
    const vec3 sx=${Ye(k.r)},sy=${Ye(k.u)},sz=${Ye(k.d)};
    void main(){ ivec2 n=uCells,c=ivec2(gl_FragCoord.xy); float h=texelFetch(uH,c,0).r,t=0.,w=0.; for(int i=0;i<28;i++){ float a=float(i)*2.39996,r=sqrt((float(i)+.5)/28.)*9.; vec2 d=r*vec2(cos(a),sin(a)); ivec2 q=clamp(c+ivec2(round(d/uG.z)),ivec2(0),n-1); float k=uKnown>0.&&texelFetch(uSum,q,0).a*uKnown<.05?.02:1.;
        vec3 P=vec3(uG.x+float(c.x)*uG.z+d.x,texelFetch(uH,q,0).r+.4,uG.y+float(c.y)*uG.z+d.y); float zz=(uZ.x-dot(P,sz))*uZ.y;
#ifdef REV
        zz=1.-zz;
#endif
        t+=k*texture(uSun,vec3((vec2(dot(P,sx),dot(P,sy))-uL.xy)*uL.z+.5,zz)); w+=k; } o=vec4(h-60.,t/w,0.,1.); }`,{defines:Aa?{REV:""}:{}})}function ol(e){let t=Zn(e)?Po:It;for(let o of[ze[0],ze[1],ze[2],Ke])o&&(o.depthTexture.compareFunction=t,e.initRenderTarget(o))}var al=e=>{let t=new Oe;for(let o of[Je,Ze,Ae]){let a=new Ee(zo.geometry,o);a.frustumCulled=!1,t.add(a)}return e.compileAsync(t,To).catch(o=>console.warn("하늘빛 셰이더를 미리 만들지 못함",o))},Qe=null;async function Yu(e,t){if(!T||H)return t();if(Qe=await gr("sky-light",async()=>(await t(),null),{pack:()=>rl(e),unpack:o=>o}),!!Qe)try{await t()}finally{Qe=null}}function rl(e){if(!K||!le||kt[0]!==le.texture||X<Xe)return null;let{nx:t,nz:o}=R,a=t*o*4,n=new Uint8Array(12+a*Y),s=e.getContext();new Uint32Array(n.buffer,0,3).set([t,o,Y]);for(let r=0;r<Y;r++)e.setRenderTarget(le,r),s.readPixels(0,0,t,o,s.RGBA,s.UNSIGNED_BYTE,n.subarray(12+a*r,12+a*(r+1)));return e.setRenderTarget(null),n}function nl(e){let{nx:t,nz:o}=R,[a,n,s]=new Uint32Array(Qe,0,3);if(a!==t||n!==o||s!==Y)return console.error(`/cars/_/baked/sky-light ${a} x ${n} x ${s}: the ground here has ${t} x ${o} x ${Y}`),!1;let r=new te(new Uint8Array(Qe,12),t,o,Y);Object.assign(r,{minFilter:F,magFilter:F,needsUpdate:!0}),e.initTexture(r),r.source.data={width:t,height:o,depth:Y},le.dispose(),le={texture:r,dispose:()=>r.dispose()},he(e,Ae,Se),kt[0]=r,Ft[0]=Se.texture;for(let l of Ca.splice(0))l.dispose();return X=Xe,!0}async function Zu(e){ol(e),!H&&(R||Ws({x0:-512,z0:-512,nx:32,nz:32,c:32,h:new Float32Array(1024)}),el(),ui(),X=0,!(Qe&&nl(e))&&(e.setRenderTarget(Te),e.setClearColor(0,0),e.clear(),e.setRenderTarget(null),await(Qs??=al(e))))}var Qu=()=>!!(K&&Te&&X<Xe);function Ju(e,t,o=2){for(Ke.width!==Ta&&Ke.setSize(Ta,Ta);o--&&X<Xe;X++){ne.sky++;let n=Yn(Zs(X)),s=ii(n);Ma(e,t,Ke,n,s.cx,s.cy,s.R,s.z0,s.z1,!1);let r=Je.uniforms;r.uR.value.copy(n.r),r.uU.value.copy(n.u),r.uD.value.copy(n.d),r.uC.value.set(s.cx,s.cy,.5/s.R,0),r.uZ.value.set(s.z1,1/(s.z1-s.z0)),he(e,Je,Te)}if(![8,24,Xe].includes(X))return!1;let a=2*Math.PI/X;Ze.uniforms.uN.value=a;for(let n=0;n<Y;n++)Ze.uniforms.uL.value=n,he(e,Ze,le,n);if(!T){let n=Ae.uniforms;n.uL.value.fromArray(ka,8),n.uZ.value.set(_[0],_[1]),n.uKnown.value=a}(!T||Ft[0]!==Se.texture)&&he(e,Ae,Se),kt[0]=le.texture,Ft[0]=Se.texture;for(let n of Ca.splice(0))n.dispose();return X===Xe&&(Ke.setSize(1,1),Te.dispose()),!0}var ef=()=>{Fa=NaN};var Ct=[32,20],ot=-20,Pt=32,Mo={on:!0,exact:!1,day:T?0:.4,dim:-4.5,bright:0,share:.85,bend:.75,most:9,least:-3,toLight:1,toDark:1.5},fi=(e,t)=>e<=-t?0:e>=t?e:(e+t)**2/(4*t),il=(e,t=Mo)=>t.on?Math.min(t.most,Math.max(t.least,t.day+t.share*(fi(t.dim-t.day/t.share-e,t.bend)-fi(e-t.bright,t.bend)))):0,sl=(e,t,o,a=Mo)=>t+(e-t)*Math.exp(-o/(t<e?a.toLight:a.toDark));var qa=12,So=2**qa-1,_a=.01,ll=.1,et=0,pe=0,di=0,ve=!0,pi=null,Da=null,Ht=null,Ao=null,tt=!1,Fo=!1,hi=-1e9,vi=new URLSearchParams(globalThis.location?.search||"").has("tool"),xi=`vec4 pack(float x){ float q=clamp((x-(${ot}.))/${Pt}.,0.,1.)*65535.,hi=floor(q/256.); return vec4(hi/255.,floor(q-hi*256.)/255.,0.,1.); }`,gi=`float open(vec4 c){ return float(${ot})+${Pt}.*(floor(c.r*255.+.5)*256.+floor(c.g*255.+.5))/65535.; }`,Pa=Z({uShot:null,uE:1},`uniform sampler2D uShot; uniform float uE; ${yt}${xi}
  void main(){ float s=0.; vec2 cell=1./vec2(${Ct.map(e=>e+".").join(",")}); for(int j=0;j<6;j++) for(int i=0;i<6;i++){ vec3 c=texture(uShot,v+(vec2(i,j)-2.5)/6.*cell).rgb; s+=log2(max(dot(lightOf(decode(c)),vec3(.2126,.7152,.0722))/uE,exp2(${ot}.))); } o=pack(s/36.); }`),mi=Z({uGrid:null},`uniform sampler2D uGrid; ${xi}${gi} void main(){ float s=0.,n=0.; for(int j=0;j<${Ct[1]};j++) for(int i=0;i<${Ct[0]};i++){ vec2 p=(vec2(i,j)+.5)/vec2(${Ct.map(e=>e+".").join(",")})*2.-1.; float k=exp(-1.5*dot(p,p)); s+=k*open(texelFetch(uGrid,ivec2(i,j),0)); n+=k; } o=pack(s/n); }`),Oa=Z({uOne:null,uBit:0},`uniform sampler2D uOne; uniform int uBit; ${gi} void main(){ int q=int((open(texelFetch(uOne,ivec2(0),0))-(${ot}.))/${Pt}.*${So}.+.5); if(((q>>uBit)&1)==0) discard; o=vec4(1.); }`),cl=new Set,wi=e=>{pi=e,pe=Math.min(il(e),...[...cl].map(t=>t.most))},Dt=e=>{et=e},yi=()=>2**et,nf=(e=null)=>{ve=!0,Fo=tt,e!==null&&Mo.on&&Dt(e)};function ul(e,t,o=!1){if(!o&&(tt||!ve&&!I.past(hi,ll)))return;hi=I.picture;let a=e.getContext(),n=(s,r)=>new Pe(s,r,{depthBuffer:!1,minFilter:De,magFilter:De});if(Da||=n(...Ct),Ht||=[n(1,1),n(1,1)],Ao||=Array.from({length:qa},()=>a.createQuery()),Pa.uniforms.uShot.value=t,Pa.uniforms.uE.value=fe[4],he(e,Pa,Da),mi.uniforms.uGrid.value=Da.texture,he(e,mi,Ht[0]),Oa.uniforms.uOne.value=Ht[0].texture,o||Mo.exact){let s=new Uint8Array(4);e.readRenderTargetPixels(Ht[0],0,0,1,1,s),wi(ot+Pt*Math.round((s[0]*256+s[1])/65535*So)/So),!o&&(ve||vi)&&(ve=!1,Dt(pe));return}he(e,Oa,Ht[1],void 0,s=>{for(let r=0;r<qa;r++)Oa.uniforms.uBit.value=r,a.beginQuery(a.ANY_SAMPLES_PASSED,Ao[r]),s(),a.endQuery(a.ANY_SAMPLES_PASSED)}),tt=!0}function sf(e,t=I.picture*1e3){let o=e.getContext(),a=Math.min(.1,(t-di)/1e3);if(di=t,tt&&o.getQueryParameter(Ao.at(-1),o.QUERY_RESULT_AVAILABLE)){if(tt=!1,Fo)return Fo=!1,!0;if(wi(ot+Pt*Ao.reduce((n,s,r)=>n+(o.getQueryParameter(s,o.QUERY_RESULT)?2**r:0),0)/So),(ve||vi)&&(ve=!1,Math.abs(pe-et)>_a))return Dt(pe),!0}return ve||pi===null||Math.abs(pe-et)<=_a?!1:(Dt(sl(et,pe,a)),!0)}function lf(e,t){ul(e,t,!0),ve=!1,Fo=tt;let o=Math.abs(pe-et)>_a;return o&&Dt(pe),o}var fl=.0142,dl=34,hl=14e3,Me=.225,ml=2.6,ko=1.44/2**3.5,pl=hl/dl**2,Fe=7,at=.75,rt=12.8,vl=e=>{let t=Math.max(0,1-(e/Fe)**2);return rt/(1+rt*e**(1/Me))*t*t},xl=Array.from({length:400},(e,t)=>(t+.5)/400*Fe).reduce((e,t)=>e+vl(t)*2*Math.PI*t*Fe/400,0).toFixed(2),$a={veil:.085,streak:3e-4,needles:.065},Li=Math.PI/180,gl=12,Ei=.012,wl=2.5;var Ot=new Set,zi=new U(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),Ti=new U(new Uint16Array([0,1,2,0,2,3]),1),yl=(e,t)=>`uniform sampler2D uDots; uniform vec4 uRun,uCd,uRed; /* uRun: s, m the drawn decks lie over the lanes, x and z of what the live traffic is made round; uCd: beside the beam, in the beam, tail, brake; uRed: the red, and how steeply the beam ends upwards */
  vec4 dotAt(float i){ int n=int(i); return texelFetch(uDots,ivec2(n&${nt-1},n>>${Math.log2(nt)}),0); }
  bool flows(out vec4 at,out vec4 way,out vec4 tone){ float p=sin(aAt.z*${e.toFixed(7)}+uRun.x*${t.toFixed(7)}),s=mod(aAt.z+aWay.x*uRun.x+aWay.y*p,aAt.y),h=dotAt(aAt.x).w,i=floor(s/h); vec3 a=dotAt(aAt.x+i).xyz,b=dotAt(aAt.x+i+1.).xyz; at=vec4(mix(a,b,s/h-i)+vec3(0.,uRun.y+.7,0.),0.);
    vec3 to=uEye-at.xyz; float d=length(to),c=dot(to,normalize(b-a))/d,there=smoothstep(aWay.w-60.,aWay.w-10.,distance(at.xz,uRun.zw))*min(1.,min(s,aAt.y-s)/30.); if(there<=0.) return false;
    bool comes=c>0.; float cd=comes?(uCd.x+uCd.y*pow(c,12.)/(1.+pow(max(0.,to.y/d)/uRed.w,2.)))*min(1.,4.*c):(uCd.z+uCd.w*smoothstep(-.15,.15,p+aWay.z))*min(1.,-2.*c); way=vec4(to/d,0.); tone=vec4(comes?aTone.rgb:uRed.rgb,cd*there*aTone.w); return true; }`,nt=1024,pf=2**(.5/Me),bi=1/Me-1,El=e=>`sqrt(1.8+2.13*${e}*${e})`,Ri=1.35;var bl=(e,t="")=>`precision highp float; precision highp sampler2D; in vec3 position; in vec4 aAt,aWay,aTone; ${t?"const vec2 aFace=vec2(0.);":"in vec3 aLong; in vec2 aFace;"} ${e}
  uniform mat4 uSees,uMove; uniform vec3 uEye; uniform vec2 uBlur,uKm; uniform float uOpen,uUnit,uFocus; uniform vec3 uLook;
  out vec2 v,vAt; flat out vec2 vGo; flat out vec4 vTone; flat out vec4 vSize; flat out vec4 vGlow; flat out vec3 vFlaw; flat out vec3 vLine; flat out vec4 vSee; flat out vec3 vFace;
  float dice(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float slow(vec2 p){ vec2 i=floor(p),f=p-i; f*=f*(3.-2.*f); return mix(mix(dice(i),dice(i+vec2(1.,0.)),f.x),mix(dice(i+vec2(0.,1.)),dice(i+vec2(1.)),f.x),f.y); }
  ${t}
  void main(){ v=vec2(0.); vLine=vec3(0.); vSee=vec4(1.); vFace=vec3(1.,0.,1.); gl_Position=vec4(2.,2.,2.,1.); vec4 At=aAt,Way=aWay,Tone=vec4(aTone.rgb,max(aTone.w,1e-4)); ${t&&"if(!flows(At,Way,Tone)) return;"} vec4 p=uSees*vec4(At.xyz,1.); float z=-p.z; if(z<uLens.z||At.w<uKm.x||At.w>uKm.y) return; ${t&&"if(abs(p.x)>.55*uLens.x*z||abs(p.y)>.55*uLens.y*z) return; /* so far off it is a small thing: beside the picture it is out of it */"}
    vec3 from=p.xyz,till=p.xyz; vec2 lies=vec2(0.),at=(p.xy/z/uLens.xy+.5)*uPx.xy; ${t?"":"if(dot(aLong,aLong)>0.){ vec3 h=mat3(uSees)*aLong; from-=h; till+=h; from.z=min(from.z,-uLens.z); till.z=min(till.z,-uLens.z); vec2 a=(from.xy/-from.z/uLens.xy+.5)*uPx.xy,b=(till.xy/-till.z/uLens.xy+.5)*uPx.xy; if(distance(a,b)>.25){ lies=b-a; at=.5*(a+b); } }"} float lie=length(lies);
    vec3 to=uEye-At.xyz; float d=length(to),c=dot(to/d,Way.xyz); bool wall=Way.w>0.; vec3 along=wall?normalize(vec3(Way.z,1e-6,-Way.x)):vec3(0.); float ca=dot(to/d,along),sine=sqrt(max(0.,1.-ca*ca)),share=wall?(${.25}+${.75}*max(0.,c))*(${.1.toFixed(4)}+${mt.toFixed(4)}*sine):smoothstep(.05,.6,c); /* from the side a lens shows nothing */ if(share<=0.) return; if(!wall) share*=exp(-d*${(3.912/oa).toExponential(4)}); /* the air on the way */
    float open=uOpen*uUnit/${ko.toFixed(6)},core=.5*${fl}*pow(Tone.w*share/(d*d)*open/${pl.toFixed(4)},${Me})*uFocus,parts=1.,all=core; if(lie>0.) for(int i=0;i<3;i++){ parts=1.+lie/(${Ri}*max(core,${at})); core=all*pow(parts,-${Me}); } float k=min(1.,core*core/${(at*at).toFixed(4)}),wide=wall?.5*${ml.toFixed(1)}/z*uFocus:0.; core=max(core,${at}); float lit=Tone.w*share/(d*d)*uOpen*uUnit; k*=min(1.,lit/parts*uFocus*uFocus/(${xl}*core*core*k)); /* no more than came in */
    float own=wall?0.:.5*max(0.,-Way.w)/z*uFocus,far1=max(1.,.7*own); { float a=core*core/(core*core+own*own); k*=lie>0.?a:a*a; core/=sqrt(a); own=sqrt(a); } /* a lamp larger than its disc; own from here on: how much of a point it is */
    lit/=1.+lit/${wl.toFixed(1)}; float deg=uFocus*${Li.toFixed(6)},most=uLook.x*5.*lit,R=wall?0.:deg*min(${gl.toFixed(1)},sqrt(most/${Ei})); /* px: how far the veil goes */
    { float f=.5*aFace.x/z*uFocus,r2=f*f+${(at*at).toFixed(4)}; vFace=vec3(sqrt(r2),aFace.y*share*uOpen*(lie>0.?f/sqrt(r2):f*f/r2),1.+1.5*f*f/r2); } /* its face: as large as it is, never less than a dot, and what it has of light spread over that (a strip loses in its height alone); the rim is that of a dot, or sharp */
    float kw=min(1.,wide*wide/4.)*open; if(k<.004&&kw<.004&&R<1.&&vFace.y<.004) return;
    // seen: five places along the fitting, spread by a pixel, or over the face of a lamp near by, that somebody walks past. A wall that runs along with the look is one pixel further in nearer by as much as that pixel covers of it
    float slack=wall?.4+z*min(.5,1.5/(uFocus*max(sine,1e-3))):.4+z*.004,seen=0.; vec3 l=mat3(uSees)*along*Way.w;
    if(lie>0.){ vec2 side=far1*vec2(-lies.y,lies.x)/lie; seen=1.; vec4 four; for(int i=0;i<4;i++){ vec3 q=mix(from,till,.05+.3*float(i)); vec2 u=(q.xy/-q.z/uLens.xy+.5)*uPx.xy; float s=0.; for(int j=-1;j<2;j+=2) if(far(texelFetch(uDepth,clamp(ivec2(u+side*float(j)),ivec2(0),ivec2(uPx.xy)-1),0).r)>-q.z-slack) s+=.5; four[i]=s; } if(four==vec4(0.)) return; vSee=four; /* written once: an output picked by a counter is treated differently by some drivers */ } /* four places along it: what stands before a part of it hides that part */
    else for(int i=0;i<5;i++){ vec3 q=p.xyz+l*float(i-2)*.45; vec2 u=(q.xy/max(-q.z,uLens.z)/uLens.xy+.5)*uPx.xy+far1*(i==0?vec2(1.,0.):i==1?vec2(0.,1.):i==3?vec2(0.,-1.):i==4?vec2(-1.,0.):vec2(0.)); if(far(texelFetch(uDepth,clamp(ivec2(u),ivec2(0),ivec2(uPx.xy)-1),0).r)>-q.z-slack) seen+=.2; }
    if(seen<=0.) return;
    vec2 go=vec2(0.); if(wall&&uBlur.x>0.){ vec4 was=uMove*vec4(p.xyz,1.); if(was.w>0.){ go=(at-(was.xy/was.w*.5+.5)*uPx.xy)*uBlur.x; float n=length(go); go*=min(1.,uBlur.y/max(n,1e-3)); } } if(lie>0.){ go=lies; all=max(all,core); R=max(R,all*${Fe.toFixed(1)}); vLine=vec3(parts*core/lie,parts/(1.+lie/(${Ri}*core)),smoothstep(.5,2.,lie/core)); } // drawn out like all that goes by (post.js); a lamp on another train goes its own way and stays round
    R=max(R,max(core*${Fe.toFixed(1)},wide)); if(vFace.y>0.) R=max(R,2.6*vFace.x); float n=length(go); vec2 e=n>.01?go/n:vec2(1.,0.),s=position.xy*vec2((wall?1.:1.5)*R+.5*n,R); vec2 on=at/(uPx.y*.11); vFlaw=vec3(slow(on),slow(on+19.7),slow(on+47.3)); float few=smoothstep(.25,1.,most/${Ei}); /* a weak or a far lamp has its rim and nothing else */ vGlow=wall||few<=0.?vec4(0.,1.,0.,0.):few*vec4(most,R/few,uLook.y*lit*uFocus*uFocus*own/parts,uLook.z*lit*5.*own/parts); vAt=e*s.x+vec2(-e.y,e.x)*s.y; vGo=go; vSize=vec4(core,lie>0.?-${Fe.toFixed(1)}*all:wide,lie>0.?k:k/(1.+.64*n/core),kw/(1.+.64*n/max(wide,.01))); vTone=vec4(Tone.rgb,seen);
    gl_Position=vec4((at+vAt)*uPx.zw*2.-1.,0.,1.); }`,Rl=`${yt} in vec2 vAt; /* v of the passes is not used */ flat in vec2 vGo; flat in vec4 vTone; flat in vec4 vSize; flat in vec4 vGlow; flat in vec3 vFlaw; flat in vec3 vLine; flat in vec4 vSee; flat in vec3 vFace; uniform float uFocus;
  float upto(float t){ return t*pow(1.+pow(abs(t),${bi.toFixed(3)}),-${(1/bi).toFixed(4)}); } /* LINE: how much of an endless one lies on this side of here, -1 to 1 */
  float dice1(float n){ return fract(sin(n*12.9898)*43758.5453); }
  void main(){ float n=dot(vGo,vGo); vec2 q=vAt-(n>1e-4?vGo*clamp(dot(vAt,vGo)/n,-.5,.5):vec2(0.)); float r=length(q),a=r/vSize.x,b=a/${Fe.toFixed(1)},w=vSize.y>0.?r/vSize.y:1.,rim=max(0.,1.-b*b),edge=max(0.,1.-w);
    float light=vSize.z*${rt.toFixed(1)}/(1.+${rt.toFixed(1)}*pow(a,${(1/Me).toFixed(3)}))*rim*rim+vSize.w*(.75*exp(-40.*w*w)+.3*exp(-7.*w*w))*edge*edge;
    float see=1.,u1=0.,w1=0.,lie=0.; if(vLine.x>0.){ lie=sqrt(n); vec2 e=vGo/lie; u1=dot(vAt,e); w1=abs(dot(vAt,vec2(-e.y,e.x))); float out1=max(0.,1.-r*r/(vSize.y*vSize.y)) /* its rim goes as far as that of one lamp with all its light */,g=w1/vSize.x,broad=${El("g")},B=.5*broad*vSize.x; /* over the whole of it */ light=mix(light*vLine.y,vSize.z*vLine.x*${rt.toFixed(1)}/(1.+${rt.toFixed(1)}*pow(g,${(1/Me).toFixed(3)}))*out1*out1*broad*.5*(upto((u1+.5*lie)/B)-upto((u1-.5*lie)/B)),vLine.z);
      vec4 on=max(vec4(0.),1.-abs(clamp((u1/lie+.45)/.3,0.,3.)-vec4(0.,1.,2.,3.))); see=dot(on,vSee); }
    if(vGlow.x>0.){ float deg=uFocus*${Li.toFixed(6)},t=r/deg,R=vGlow.y,win=max(0.,1.-r*r/(R*R)),o1=vSize.x/deg; light+=vGlow.x*win*win*(lie>0.?(atan((.5*lie-u1)/(deg*sqrt(w1*w1/(deg*deg)+1.+o1*o1)))+atan((.5*lie+u1)/(deg*sqrt(w1*w1/(deg*deg)+1.+o1*o1))))*deg/(lie*sqrt(w1*w1/(deg*deg)+1.+o1*o1)):1./(t*t+1.+o1*o1));
      float x=abs(q.x)/deg,broad=max(.8,.45*vSize.x),y=q.y/max(.8,.45*vSize.x/(1.+1.2*x)),end=max(0.,1.-abs(q.x)/(1.5*R)); light+=vGlow.z*(.5+vFlaw.x)/(broad*deg*3.)*exp(-y*y)/(1.+2.2*x*x)*end*end; /* left and right, tapering */
      float u=(atan(q.y,q.x)/6.2831853+.5+.03*vFlaw.y)*17.,i=floor(u),off=(u-i-.3-.4*dice1(i+3.))*6.2831853/17.*r,h=mix(dice1(i),dice1(i+41.),vFlaw.z),fine=max(.8,.1*vSize.x); /* a needle in each of 17 sectors, most of them faint */
      light+=vGlow.w*h*h*h*exp(-off*off/(fine*fine))*.8/fine/(.25+t*t)*max(0.,1.-r/(.9*(.35+.65*h)*R)); }
    if(vFace.y>0.) light+=vFace.y*exp(-pow(r*r/(vFace.x*vFace.x),vFace.z)); light*=see; if(light<=.0008) discard; vec3 c=encode(filmOf(vTone.rgb*light*vTone.a)); /* channel by channel: the middle of a red lamp burns out towards orange, as on film */
    o=vec4(max(vec3(0.),c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.),1.); }`,Si=e=>{e.setIndex(null),e.deleteAttribute("position"),e.dispose()};function vf(e=[],{most:t=e.length}={}){let o=()=>new ut(new Float32Array(4*Math.max(1,t)),4),a=o(),n=o(),s=o(),r=new ut(new Float32Array(3*Math.max(1,t)),3),l=new ut(new Float32Array(2*Math.max(1,t)),2),i=new Wt;i.setIndex(Ti),i.setAttribute("position",zi),i.setAttribute("aAt",a),i.setAttribute("aWay",n),i.setAttribute("aTone",s),i.setAttribute("aLong",r),i.setAttribute("aFace",l);let c=0,u=0,f={geometry:i,visible:!0,unit:ko,km:new D(-1e9,1e9),range(h,d){f.km.set(h,d)},put(h){let d=Math.min(h.length,t),m=0,p=0;for(let x=0;x<d;x++){let{at:w,to:S,cd:z,colour:Q,spread:ke,half:xe=0,size:qt=0,km:Ho=0,long:$,face:A=0,wide:He=0}=h[x];A>0?(l.setXY(x,He,A),p=x+1):x<u&&l.setXY(x,0,0),$?(r.setXYZ(x,$[0],$[1],$[2]),m=x+1):x<c&&r.setXYZ(x,0,0,0),a.setXYZW(x,w[0],w[1],w[2],Ho),n.setXYZW(x,S[0],S[1],S[2],ke==="tube"?Math.max(xe,.01):-qt),s.setXYZW(x,Q[0],Q[1],Q[2],z)}i.instanceCount=d;for(let x of[a,n,s])x.clearUpdateRanges(),x.addUpdateRange(0,4*d),x.needsUpdate=d>0;let v=Math.min(d,Math.max(m,c));v&&(r.clearUpdateRanges(),r.addUpdateRange(0,3*v),r.needsUpdate=!0),c=d<c?Math.max(m,c):m;let L=Math.min(d,Math.max(p,u));L&&(l.clearUpdateRanges(),l.addUpdateRange(0,2*L),l.needsUpdate=!0),u=d<u?Math.max(p,u):p},dispose(){Ot.delete(f),Si(i)}};if(!e.length)for(let h of[a,n,s,r,l])h.setUsage(Oo);return f.put(e),Ot.add(f),f}function xf({dots:e,cars:t,waves:o,beats:a,cd:n,red:s}){let r=t.length,l=new Float32Array(4*r),i=new Float32Array(4*r),c=new Float32Array(4*r),u=new Wt,f=new Float32Array(4*nt*Math.max(1,Math.ceil(e.length/4/nt)));f.set(e),t.forEach((m,p)=>{l.set([m.first,m.len,m.at,0],4*p),i.set([m.v,m.wave,m.brakes,m.from],4*p),c.set([...m.colour,m.lamps],4*p)}),u.setIndex(Ti),u.setAttribute("position",zi);for(let[m,p]of[["aAt",l],["aWay",i],["aTone",c]])u.setAttribute(m,new ut(p,4));u.instanceCount=r;let h=new P(f,nt,f.length/4/nt,B,ee);h.needsUpdate=!0;let d={geometry:u,visible:!0,unit:ko,km:new D(-1e9,1e9),flow:{uDots:h,uRun:new g(0,0,0,0),uCd:new g(n.side,n.beam,n.tail,n.brake),uRed:new g(...s,n.rise),waves:o,beats:a},run(m,p,v,L){d.flow.uRun.set(m,p,v,L)},dispose(){Ot.delete(d),Si(u),h.dispose()}};return Ot.add(d),d}function gf(e,t,o){let a={uDepth:null,uLens:t,uPx:o,uSees:new ce,uMove:new ce,uEye:new y,uBlur:new D,uKm:new D,uOpen:1,uUnit:ko,uFocus:1,uLook:new y},n=(f,h)=>Z({...a,...f},Rl,{transparent:!0,blending:Ce,blendEquation:_t,blendSrc:ge,blendDst:ja,vertexShader:bl(e,h)}),s=n(),r=s.uniforms,l=new Ee(new Wt,s),i=new Oe,c=null,u=f=>{if(!c){c=n({uDots:null,uRun:null,uCd:null,uRed:null},yl(f.waves,f.beats));for(let h in a)c.uniforms[h]=r[h]}for(let h of["uDots","uRun","uCd","uRed"])c.uniforms[h].value=f[h];return c.defines!==s.defines&&(c.defines=s.defines,c.needsUpdate=!0),c};return l.frustumCulled=!1,i.add(l),i.matrixWorldAutoUpdate=!1,{material:s,flows:u,draw(f,h,d,m){let p=0;for(let v of Ot)!v.visible||!v.geometry.instanceCount||(p++||(r.uSees.value.copy(h.matrixWorldInverse),r.uEye.value.setFromMatrixPosition(h.matrixWorld),r.uMove.value.copy(d),r.uBlur.value.copy(m),r.uOpen.value=yi(),r.uLook.value.set($a.veil,$a.streak,$a.needles),r.uFocus.value=o.y*h.projectionMatrix.elements[5]/2),l.geometry=v.geometry,r.uUnit.value=v.unit,r.uKm.value.copy(v.km),l.material=v.flow?u(v.flow):s,l.material.uniformsNeedUpdate=!0,f.render(i,To));return p}}}export{wr as a,tu as b,mu as c,T as d,cu as e,O as f,oa as g,aa as h,ae as i,j,fe as k,yt as l,uu as m,fo as n,fu as o,ho as p,xo as q,Hu as r,Gu as s,Zn as t,Wu as u,qs as v,Vu as w,ju as x,se as y,ni as z,Gs as A,qn as B,_n as C,Ks as D,Ku as E,ne as F,Xu as G,To as H,he as I,Un as J,Z as K,ol as L,Yu as M,Zu as N,Qu as O,Ju as P,ef as Q,Mo as R,vi as S,yi as T,nf as U,ul as V,sf as W,lf as X,pf as Y,vf as Z,xf as _,gf as $};
