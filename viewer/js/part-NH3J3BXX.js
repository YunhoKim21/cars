import{g as Ot,h as ko,q as lr,r as cr,s as ur,x as fr}from"./part-TKHOXUGI.js";import{a as O}from"./part-FHT2EQGA.js";import{a as Pt,b as qt,d as ar,e as rr,f as nr,g as ie,h as ir,p as sr}from"./part-EY4H6OBZ.js";import{$d as ne,$f as er,A as Oa,Aa as Qe,Ac as Mt,Ad as xe,B as me,C as _a,D as $a,Dc as Lo,Dd as Fe,Fa as Ba,Fd as Fo,Ga as pe,Gc as Ao,Ha as ve,Hd as $,Pa as Y,Pc as Na,Qa as Ia,Sa as To,Sd as Me,Ua as Je,Xd as Va,ac as zo,ae as ge,ag as tr,de as q,ed as M,eg as Ho,eh as ot,fe as Mo,gd as w,gh as He,he as Wa,hg as tt,ig as or,ke as ja,lg as Dt,md as Ua,mf as Ht,na as K,nd as v,nf as Za,oa as St,oe as Ka,of as kt,pd as Se,pe as Ya,pf as Ct,q as qa,qa as Ae,qd as So,sd as X,t as Le,td as Ga,tf as Qa,ud as re,uf as Ja,v as At,va as L,xd as et,ya as Ft,ze as Xa}from"./part-LBC2TK5V.js";import{a as pi}from"./part-AJJ3ULMT.js";var dr={unit:.00017578125};var hr=`vec3 ownLight=vec3(0.); vec3 rods(vec3 x){ const vec3 W=vec3(.2126,.7152,.0722); float cd=coneLight(),y=dot(x,W),m=clamp(.767+.1448*log(max(y*cd,1e-6)),0.,1.); vec3 own=min(ownLight,x); return cd>0.?own+mix(vec3(y-dot(own,W)),x-own,m*m):x; }
`;var _t="float rowOf(float p,float d,float w){ w=max(w,1e-4); float a=p+.5*(d+w),b=p+.5*(d-w); return clamp((floor(a)*d+min(fract(a),d)-floor(b)*d-min(fract(b),d))/w,0.,1.); }";var Bt=["paint","cloth","velvet","marble","vinyl","carpet","frp","steel","plate","grille","lens"],mr=e=>Bt.includes(e)?"solid":e,pr=()=>({uProbe:{value:null},uProbeAt:{value:new v},uProbeLo:{value:new v(0,0,0,6)},uProbeHi:{value:new v},uPrint:{value:null}}),$t=e=>new xe(e);function vr(e,t){let o=t.fin,r=e.userData.fin={uFA:{value:new v(...o.a||[0,0,0,0])},uFB:{value:new v(...o.b||[0,0,0,0])},uFC:{value:$t(o.ink||"#ffffff")},uFD:{value:$t(o.ink2||"#000000")},uCell:{value:new v(...o.cell||[0,0,1,1])},uFW:{value:new v(...o.w||[0,0,1,0])},uKind:{value:Bt.indexOf(o.k)},uSheen:{value:$t(o.sheen||"#000000")}};if(o.scatter!==void 0){if(o.k!=="velvet")throw Error("scatter is of velvet, not of "+o.k);r.uFA.value.z=o.scatter}if(o.etched!==void 0){let n=["flower","ring"].indexOf(o.etched)+1;if(o.k!=="steel"||!n)throw Error("Unknown etching "+o.etched+" on "+o.k);r.uFA.value.set(r.uFA.value.x,o.pitch??.04,n,o.rough??2.2),r.uFB.value.x=o.matte??.6}if(o.lines){let n=o.lines;if(o.k!=="glass")throw Error("lines are printed on glass, not on "+o.k);r.uFA.value.set(r.uFA.value.x,n.every,n.share,n.thick??n.share),r.uFB.value.set(...n.plane??[0,0,.001],0),r.uFW.value.set(n.first??0,n.top,n.fade??.1,0)}return o.sheen&&(e.sheen=1,e.sheenColor=$t(o.sheen),e.sheenRoughness=o.sheenR??.5),o.k==="print"&&(e.flatShading=!0,e.alphaToCoverage=!0),o.k==="shade"&&(Object.assign(e,{transparent:!0,depthWrite:!1,blending:Le,blendEquation:At,blendSrc:Oa,blendDst:_a,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),e.userData.glass=1,e.userData.order=1),r}var vi=_t+`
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
`;function xr(e,t,o,r,n=!1){Object.assign(e.uniforms,r,o.userData.fin);let i=e.vertexShader,a=e.fragmentShader;i=i.replace("#include <common>",`#include <common>
varying vec3 vVl,vRw0,vRw1,vRw2;`).replace("vW=(modelMatrix*wq).xyz;",`vW=(modelMatrix*wq).xyz; { mat3 R=mat3(modelMatrix);
      #ifdef USE_BATCHING
      R=R*mat3(batchingMatrix);
      #endif
      vRw0=R[0]; vRw1=R[1]; vRw2=R[2]; vVl=transpose(R)*(vW-cameraPosition); }`),a=a.replace("//finish",`#define PROBE_LEVEL ${n?"ROOM_LEVEL":"1."}
#define PROBE_GAIN ${n?"roomGain()":"1."}
#define PROBE_LAMPS ${n?"lampGloss(p,r,fNl,a,fTurn)":"0."}
`+vi);let l={cloth:`{ vec3 w=fw3(n); float d=uFA.w<.5?w.x*fDots(q.zy,uFA.x,uFA.y,uFA.z)+w.y*fDots(q.xz,uFA.x,uFA.y,uFA.z)+w.z*fDots(q.xy,uFA.x,uFA.y,uFA.z):w.x*fPlanes(q.zy,uFA.x,uFA.w>1.5?1.45:1.)+w.y*fPlanes(q.xz,uFA.x,uFA.w>1.5?1.45:1.)+w.z*fPlanes(q.xy,uFA.x,uFA.w>1.5?1.45:1.);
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
      fInk=rowOf((z-uFW.x)/uFA.y,mix(uFA.z,uFA.w,1.-smoothstep(-e,e,d)),w/uFA.y)*smoothstep(uFW.y,uFW.y-uFW.z,q.y); float k=mix(diffuseColor.a*GLASS_HAZE,1.,fInk); diffuseColor.rgb=mix(diffuseColor.rgb,uFC,fInk/max(k,1e-5)); /* its share of what the pane scatters, k below */ }`,pane:""},s=t==="solid"?Bt.map((u,c)=>l[u]&&`if(uKind==${c}) ${l[u]}`).filter(Boolean).join(`
    else `):l[t];if(typeof s!="string")throw Error("Unknown inlay "+t);a=a.replace("#include <color_fragment>",`#include <color_fragment>
      fpx=max(length(dFdx(vL)),length(dFdy(vL))); { vec3 q=vL,n=normalize(vO); ${s} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor*fRough,.03,1.);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor*=fMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { mat3 R=mat3(vRw0,vRw1,vRw2); if(dot(fBump,fBump)>0.) normal=normalize(normal+(viewMatrix*vec4(R*fBump,0.)).xyz); fNl=normalize(transpose(R)*inverseTransformDirection(normal,viewMatrix)); }`).replace("#include <lights_fragment_end>",`#if defined( RE_IndirectSpecular )
      if(uProbeAt.w>0.){ radiance=fProbeAt(vL,reflect(normalize(vVl),fNl),material.roughness*material.roughness); fProbe=1.; ${n?"roomLit(vL,fNl); radiance*=min(1.,fRoomMean*2.2);":""} }
      #endif
      #include <lights_fragment_end>`).replaceAll("roomLight(vL,normalize(vO)*faceDirection)","roomLight(vL,fNl)"),t==="solid"&&(a=a.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 if(uKind==${Bt.indexOf("lens")}) totalEmissiveRadiance*=uFA.y*mix(uFA.x,1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),.7))*(.93+.07*fn2(vL.xz*vec2(1.3,9.)))`+(n?"*mix(1.,lampEnds(vL.x,0.),.55)*lampAcross(abs(vL.z))*mix(vec3(1.02,1.,.93),vec3(.95,.99,1.05),fh2(vec2(floor((vL.x-uLampX.x)/uLampX.z),sign(vL.z))))":"")+";")),t==="pane"&&(a=a.replace("#include <opaque_fragment>","{ vec3 V=normalize(vVl); float c=clamp(-dot(V,fNl),0.,1.),F=uFA.x+(1.-uFA.x)*pow(1.-c,5.); gl_FragColor=uProbeAt.w>0.?vec4(F*fProbeAt(vL,reflect(V,fNl),0.),F):vec4(0.); }")),t==="glass"&&(a=a.replace("#include <opaque_fragment>",`if(uProbeAt.w>0.){ vec3 V=normalize(vVl); float c=clamp(-dot(V,fNl),0.,1.),F=uFA.x+(1.-uFA.x)*pow(1.-c,5.),a=mix(diffuseColor.a,1.,fInk); vec3 body=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
      gl_FragColor=vec4(F*fProbeAt(vL,reflect(V,fNl),material.roughness*material.roughness)+(1.-F)*mix(diffuseColor.a*GLASS_HAZE,1.,fInk)*body,F+(1.-F)*a); } else {
      outgoingLight-=totalDiffuse*(1.-mix(diffuseColor.a*GLASS_HAZE,1.,fInk)); diffuseColor.a=mix(diffuseColor.a,1.,fInk);
      #include <opaque_fragment>
      }`)),(t==="pane"||t==="glass")&&(a=a.replace("#include <tonemapping_fragment>",`if(uProbeAt.w>0.&&abs(vL.z-vVl.z)>max(abs(uProbeLo.z),abs(uProbeHi.z))+.1) gl_FragColor.rgb*=.3; /* what a train's tinted window lets through */
#include <tonemapping_fragment>`)),t==="shade"&&(a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor=vec4(vec3(fShadeV),1.);`)),e.vertexShader=i,e.fragmentShader=a}var Co="float placeFall(vec3 to,vec3 n){ float l=length(to),r=min(1.,l),q=.5+.5*dot(to,n)/max(l,1e-4),e=1.+2.*r,a=(1.-r)/(1.+r); return a+(1.-a)*(e+1.)*pow(max(q,0.),e); }";var rl=Object.freeze({tone:[0,0,0],to:[0,0,0],share:0});var nl=`
${Co}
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
`;var gr=1e5,wr=new v(0,0,-gr,3),xi=new v(0,0,gr,3),gi=6,Do=[1.1,-.32,.316],Po=30;var qo=`
float mouthOut(vec4 v,vec3 p) { return dot(v.xyz,vec3(p.xz,1.)); }
float mouthLeft(float u) { return u>${Po}.?0.:1./(1.+u*(${Do[0]}+u*(${Do[1]}+u*${Do[2]}))); }
float roomDay(vec4 a,vec4 b,vec3 p) { vec2 u=max(-vec2(mouthOut(a,p)/a.w,mouthOut(b,p)/b.w),0.),k=.25+.75*exp(-1.5*u); return max(mouthLeft(u.x)*k.x,mouthLeft(u.y)*k.y); }`,yr=`
uniform vec3 uOpenSky;
${qo}
float fieldDay(vec3 p) { return clamp(.5+max(mouthOut(uDay[0],p),mouthOut(uDay[1],p))/${gi}.,0.,1.); } // 0 under ground .. 1 under the sky
// what comes in at a mouth: on a white surface at p facing n, and what a smooth one (roughness squared a; 0: none) mirrors of the bright opening along r
void mouthLight(vec4 v,vec3 p,vec3 n,vec3 r,float a,inout float white,inout float shine) {
  float u=-mouthOut(v,p)/v.w; if (u>${Po}.||u<-${Po}.) return; u=max(u,0.);
  float c=dot(n.xz,v.xy),left=mouthLeft(u),straight=.54+.38/(1.+.9*u*u); // the rest has been thrown on by the walls and comes from all sides
  // a floor and a wall see the opening from its rim, a face turned to it sees all of it, one turned away nothing. Its upper half is sky, the lower one ground
  white+=.5*left*(straight*((1.-abs(c))*(.72+.38*n.y)+max(c,0.)*(1.44+.54*u))+1.-straight);
  float to=dot(r.xz,v.xy); if (a<=0.||to<=0.) return;
  float aside=u*sqrt(max(1.-to*to,0.))/to; shine+=.6*(1.-a)*step(.001,u)*(1.-smoothstep(.45,.45+1.1*a+.35,aside));
}
void fieldSky(vec3 p,vec3 n,vec3 r,float a,out vec3 white,out vec3 shine) { float w=0.,s=0.; mouthLight(uDay[0],p,n,r,a,w,s); mouthLight(uDay[1],p,n,r,a,w,s); white=w*uOpenSky; shine=s*uOpenSky; }
`;var Er=`${Co}
uniform highp sampler3D uRoom; uniform float uRoomLevel; uniform vec4 uRoomLo; uniform vec3 uRoomSpan,uRoomN; float fRoomMean=1.; vec3 fRoomTint=vec3(1.);
#ifdef ROOM_TWO
uniform highp sampler3D uRoomBright; uniform vec4 uRoomBrightN; uniform vec4 uRoomSun; uniform vec4 uRoomDay[2];
#ifndef FIELD_SKY
${qo}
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
`;var at=3.6/Math.PI;var br=`
const float TUBE_REACH=${60 .toFixed(1)};
void tubeLight(vec4 P,vec4 A,vec4 F,vec3 p,vec3 n,inout float e) {
  vec3 L=P.xyz-p; float t=dot(L,A.xyz),off=max(0.,abs(t)-A.w); vec3 Q=L-t*A.xyz;
  float q2=dot(Q,Q),near=sqrt(q2+off*off);
  if (near>TUBE_REACH) return;
  float fade=smoothstep(TUBE_REACH,TUBE_REACH*.75,near),r2=max(q2,.0025),a=t-A.w,b=t+A.w,c=dot(n,A.xyz),d=dot(n,Q);
  if (c>1e-4) a=max(a,-d/c); else if (c<-1e-4) b=min(b,-d/c); // only the part in front of the surface
  float qa=inversesqrt(r2+a*a),qb=inversesqrt(r2+b*b),r=sqrt(r2),g=a<b?${.1.toFixed(4)}*(d/r2*(b*qb-a*qa)+c*(qa-qb))+${at.toFixed(4)}*(d/(2.*r2)*(r*(b*qb*qb-a*qa*qa)+atan(r*(b-a),r2+a*b))+c*r*.5*(qa*qa-qb*qb)):0.;
  e+=fade*(F.w*exp(-near/${10 .toFixed(1)})+P.w*(${.25}+${.75}*max(0.,-dot(Q,F.xyz)*inversesqrt(r2)))*max(0.,g));
}`;var It=[1.4,2.8],_o=[3,6],Rr=1.5,Tr=12,zr=60;var xl=128;var Sr=`
uniform mediump sampler3D uBaked;
vec3 bakedLight(vec4 B,vec4 D,vec4 H,vec3 p,vec3 n) {
  vec3 q=p-B.xyz,size=vec3(textureSize(uBaked,0)); q=vec3(dot(q.xz,D.xy),q.y,q.z*D.x-q.x*D.y); n=vec3(dot(n.xz,D.xy),n.y,n.z*D.x-n.x*D.y);
  vec3 at=vec3(clamp(q.xz/${Rr.toFixed(2)},vec2(0.),D.zw-1.),B.w+clamp(q.y/${Rr.toFixed(2)},0.,H.x-1.))+.5;
  vec4 a=texture(uBaked,at/size); at.z+=H.x; vec4 b=texture(uBaked,at/size);
  return vec3(dot(n*n,mix(b.xyz,a.xyz,step(0.,n))),b.w,
    smoothstep(${(zr-Tr).toFixed(1)},${zr.toFixed(1)},q.x)*(1.-smoothstep(H.y,H.y+${Tr.toFixed(1)},q.x)));
}`;var ke=64,Nt;function wi(){if(Nt)return Nt;let e=new Uint8Array(ke**3*4),t=625341585;for(let o=0;o<e.length;o++)t^=t<<13,t^=t>>>17,t^=t<<5,e[o]=t>>>24;return Nt=Object.assign(new X(e,ke,ke,ke),{format:Y,type:Qe,minFilter:Ft,magFilter:L,generateMipmaps:!0,wrapS:K,wrapT:K,wrapR:K,needsUpdate:!0}),Nt}var Ut=e=>e?(e.grain?1:0)+(e.stain?2:0)+(e.dust?4:0)+(e.rib?8:0):0,Z=e=>({uWear:{value:wi()},uWorn:{value:new v(e.grain??0,1/(ke*(e.size??.003)),e.stain??0,e.dust??0)},...e.rib&&{uRib:{value:e.rib}}}),rt=(e=null)=>{let t=(o,r,n)=>e===null?`if (${r}>0.) {${n}}`:e&o?`{${n}}`:"";return`
uniform highp sampler3D uWear; uniform vec4 uWorn;${e&8?" uniform float uRib;":""}
float wearLevel(vec3 x,vec3 y) { return .5*log2(max(max(dot(x,x),dot(y,y)),1e-12))+${Math.log2(ke).toFixed(1)}; }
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
`};var Gt=e=>({uDots:{value:new w(...e)}}),Ce={declare:`attribute vec2 cells; varying vec2 vCells;
`,place:`
 vCells=cells;`},Vt=`
varying vec2 vCells; uniform vec3 uDots;
float dotted() {
  vec2 fine=fwidth(vCells)*uDots.xy; float wide=max(max(fine.x,fine.y),1e-6),cell=min(uDots.x,uDots.y);
  float near=clamp(.5-(length((fract(vCells)-.5)*uDots.xy)-uDots.z)/wide,0.,1.);
  return mix(near,3.14159*uDots.z*uDots.z/(uDots.x*uDots.y),smoothstep(.35,.9,wide/cell));
}
`;var Wt=10,Fr=(e,t)=>({...Z({}),uSheetA:{value:t[0]},uSheetB:{value:t[1]},uFace:{value:new v(e.layer,1/e.width,e.bump??1,e.tone??1)},uSoil:{value:new w(e.low??0,e.leak??0,e.rust??0)}}),$o={declare:`attribute vec4 lay; attribute vec2 way; varying vec4 vLay; varying vec2 vWay;
`,place:`
  vLay=lay; vWay=(mat3(modelMatrix)*vec3(way.x,0.,way.y)).xz; // what is baked in its own axes is laid along where it stands
  #ifdef USE_INSTANCING
  { vec3 d=mat3(instanceMatrix)*transformed; vLay.xyz+=vec3(dot(d.xz,way),d.y,dot(d.xz,vec2(-way.y,way.x))); }
  #endif`},Mr=`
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
      float k=P.x/${Wt.toFixed(1)},id=floor(k+.5),far=abs(k-id)*${Wt.toFixed(1)},side=sign(P.z),px=fwidth(P.x);
      float wander=marks(vec3(id*7.,P.y*1.3,side*9.)),wide=.10+.5*wander*wander+px,wet=lot(id+side*3.7);
      float run=marks(vec3(P.x*2.6,P.y*.16,side*17.)),streak=smoothstep(.50,.74,run)*smoothstep(.40,.62,marks(vec3(P.x*.21,P.y*.12,side*5.)))*smoothstep(.75,.3,abs(N.y)); // on the crown water drips, it does not run
      col*=1.+.16*(lot(floor(k)+.5)-.5); // every pour has its own tone
      col*=1.-uSoil.y*wall*min(1.,.45*streak+(.12+.5*wet)*exp(-far/wide)*.10/wide*2.);
      col=mix(col,vec3(.36,.35,.32),uSoil.y*wall*step(.72,wet)*.45*exp(-far/(wide*.6))*smoothstep(.42,.6,wander)); // lime where a seam has wept
    }
  }
  if (ground>.01) { // what a slab carries: soot drawn out along the line by the trains, a joint at every pour, now and then the edge of dried water
    float drawn=marks(vec3(P.x*.045,11.,P.z*1.9)),fine=marks(vec3(P.x*.16,23.,P.z*7.5)),k=P.x/${Wt.toFixed(1)},far=abs(k-floor(k+.5))*${Wt.toFixed(1)},px=fwidth(P.x);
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
`;var jt=8,yi=.18,Ei=4,Hr=1,kr=.2;var Bo=12,bi=({hole:e,foot:t,through:o=.8})=>{if(e.length!==4)throw Error(`a way down has a hole of four corners, not of ${e.length}`);let r=[0,1,2].map(m=>e.reduce((f,d)=>f+d[m],0)/4),n=(m,f)=>[(e[f][0]-e[m][0])/2,(e[f][2]-e[m][2])/2],i=[r[0]-t[0],r[2]-t[1]],[a,l]=[n(0,1),n(1,2)].sort((m,f)=>Math.abs(f[0]*i[0]+f[1]*i[1])/Math.hypot(...f)-Math.abs(m[0]*i[0]+m[1]*i[1])/Math.hypot(...m));a[0]*i[0]+a[1]*i[1]<0&&(a=a.map(m=>-m));let s=Math.hypot(...a),u=Math.hypot(...l),c=a.map(m=>m/s);return[...r,o,...c,s,u,-(i[0]*c[0]+i[1]*c[1]),0,0,0]};function Cr(e){if(e.length>jt)throw Error(`${e.length} ways down, and a field knows ${jt}`);let t=new Float32Array(Bo*jt);return e.forEach((o,r)=>t.set(bi(o),Bo*r)),{list:t,n:e.length}}var Dr=`
uniform vec4 uWell[${Bo/4*jt}]; uniform int uWells;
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
    if (q.x<=foot||q.x>s.z+${Hr.toFixed(1)}||abs(q.y)>s.w+${Hr.toFixed(1)}) continue;
    float h=max(c.y-p.y,${kr}),k=c.w*smoothstep(foot,foot+${Ei.toFixed(1)},q.x); if (c.y-p.y<${kr}) q=clamp(q,-.9*s.zw,.9*s.zw);
    vec2 l=-s.zw-q,g=s.zw-q; vec3 P[4]=vec3[4](normalize(vec3(l.x,h,l.y)),normalize(vec3(g.x,h,l.y)),normalize(vec3(g.x,h,g.y)),normalize(vec3(l.x,h,g.y))),E=wellEdge(P[0],P[1])+wellEdge(P[1],P[2])+wellEdge(P[2],P[3])+wellEdge(P[3],P[0]);
    vec3 m=vec3(dot(n.xz,s.xy),n.y,n.z*s.x-n.x*s.y); float e=length(E),f=wellBefore(P,m); white+=k*(f+${yi}*e*(1.-f));
    if (a>0.&&r.y>.01) { float t=h/r.y; vec2 at=abs(q+t*vec2(dot(r.xz,s.xy),r.z*s.x-r.x*s.y)),w=vec2(.1+(a+.1)*t),in_=1.-smoothstep(s.zw-w,s.zw+w,at); shine+=k*(1.-a)*in_.x*in_.y*mix(.35,1.,smoothstep(0.,.7,r.y)); } // low over the pavement stand walls and houses, the sky lies over them
  }
}
`;var Ri=e=>[1,3,5].reduce((t,o)=>{let r=parseInt(e.slice(o,o+2),16)/255;return t*256+Math.round(255*Math.sqrt(r<=.04045?r/12.92:((r+.055)/1.055)**2.4))},0),Ti=({up:e=!1,at:t,every:o=20,gap:r=0,w:n=.017,color:i})=>{if(o>20||n>=1)throw Error("rules: every up to 20 m, w under 1 m");return[t,e?-o:o,Math.round(r*1e3)+n,Ri(i)]},Pr=({w:e,h:t=1e4,gap:o=.003,bond:r=0,tone:n=.05,joint:i=.55,at:a=[0,t===1e4?-5e3:0],turned:l=!1,round:s=!1,rules:u=[]})=>{if(u.length>2)throw Error("a finish has two rules at most");return[[e,t,o,r+l+2*s+4*u.length],[n,i,...l?[a[1],a[0]]:a],...u.map(Ti)]},Io={declare:`attribute vec4 lay; attribute vec2 way; varying vec3 vLay; varying vec2 vWay;
`,place:`
 vLay=lay.xyz; vWay=(mat3(modelMatrix)*vec3(way.x,0.,way.y)).xz;`},qr=`
varying vec3 vLay; varying vec2 vWay;
${_t}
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
`;var zi=4,Or=1024;var No=[6,8];var Kl=Cr([]);var jo=`
// a lamp too bright for the picture keeps its colour instead of turning white in every channel (the picture holds nothing above 1)
vec3 heldGlow(vec3 e) { return e*min(1.,1.5/max(max(e.r,max(e.g,e.b)),1e-4)); }
uniform highp sampler2D uLampCells,uLampList; uniform vec4 uLampGrid; uniform vec3 uLampTint; uniform float uExposure,uUsed;
uniform vec4 uHeadAt,uHeadTo,uTailAt,uComing,uComingTo,uParted; uniform vec3 uTailTo; uniform vec4 uDay[2];
#define FIELD_SKY
${yr}
${Dr}
${br}
${Sr}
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
vec4 lampTexel(int k) { return texelFetch(uLampList,ivec2(k%${Or},k/${Or}),0); }
// the lamps alone
void fieldLamps(vec3 p,vec3 n,vec3 r,float a,float ac,out vec3 white,out vec3 shine,out vec3 coat) {
  vec2 lux=vec2(0.),s=vec2(0.),c=vec2(0.); ivec2 cell=ivec2(floor((p.xz-uLampGrid.xy)/${zi.toFixed(1)}));
  if (all(greaterThanEqual(cell,ivec2(0)))&&all(lessThan(cell,ivec2(uLampGrid.zw)))) {
    vec4 list=texelFetch(uLampCells,cell,0); int from=int(list.x),told=int(list.y),rows=told&255,sum=rows+(told>>8&255),count=a>0.||ac>0.?sum+(told>>16):sum,hall=int(list.w)&255,kept=rows+(int(list.w)>>8); float held=0.;
    if (hall>0) { int g=3*(hall-1); vec3 all=bakedLight(lampTexel(g),lampTexel(g+1),lampTexel(g+2),p,n); lux+=all.x*vec2(all.y,1.-all.y); held=all.z; }
    // first the tubes of rows that are near, none of them where the point lies lower than that; then the single lamps, those first (up to kept) whose light the hall holds; then the rows as they are mirrored
    for (int i=p.y<list.z?rows:0;i<count;i++) {
      vec4 P=lampTexel(from+3*i),A=lampTexel(from+3*i+1);
      int k=A.w<0.?1:0; A.w=abs(A.w); // neutral white is marked by a minus
      // of a row's tubes most are only near the cell, not near the point: they are left before anything is worked out
      vec3 L=P.xyz-p; float t=dot(L,A.xyz),near=length(L-A.xyz*(i<sum?clamp(t,-A.w,A.w):t)),beside;
      if (i<rows?near>${It[1].toFixed(1)}:i>=sum&&near>${No[1].toFixed(1)}) continue;
      vec4 F=lampTexel(from+3*i+2);
      if (i<sum) {
        float e=0.; tubeLight(P,A,vec4(F.xyz,max(F.w,0.)),p,n,e);
        beside=i<rows?1.-smoothstep(${It[0].toFixed(1)},${It[1].toFixed(1)},near):i>=kept?1.:1.-held*smoothstep(${_o[0].toFixed(1)},${_o[1].toFixed(1)},near); lux[k]+=e*beside;
        if (i<rows) continue; // a single lamp is mirrored as far as it is summed: the hall's things do not mirror the tunnel's
      } else beside=1.-smoothstep(${No[0].toFixed(1)},${No[1].toFixed(1)},near);
      if (a<=0.&&ac<=0.) continue;
      vec3 to,S=tubeSeen(P,A,p,n,r,F.w<0.?-F.w:A.w,to); // of a row, the length of one of its tubes
      if (S.x<0.) continue;
      float ax=dot(to,A.xyz); beside*=S.z*(.25+.75*max(0.,-dot(to,F.xyz)))*(${.1.toFixed(4)}+${at.toFixed(4)}*sqrt(max(0.,1.-ax*ax)));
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
`,Li=`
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
`,Kt=[.62,.3],Ai=(e,t)=>t<Kt[0]||e>Kt[1],_r=({opacity:e=1})=>e<1;var Uo=8,Si=e=>{if(e.some(o=>o.detail?.rib||_r(o)!==_r(e[0])))throw Error("A table holds either what one sees through or what one does not, and nothing with ribs");let t=new Float32Array(4*Uo*e.length);return e.forEach(({color:o,opacity:r=1,metalness:n=0,roughness:i=.8,detail:a,glow:l,tile:s},u)=>[[o.r,o.g,o.b,r],[n,i],a?Z(a).uWorn.value.toArray():[],l??[],...s?Pr(s):[]].forEach((c,m)=>t.set(c,4*(Uo*u+m)))),Object.assign(new q(t,Uo,e.length,Y,pe),{needsUpdate:!0})},Go={vertex:`attribute float row; uniform highp sampler2D uRows; varying vec4 vTone,vWorn; varying vec2 vSurface; varying vec3 vGlow;
vec4 ofRow(int k) { return texelFetch(uRows,ivec2(k,int(row+.5)),0); }
`,place:`
 vTone=ofRow(0); vSurface=ofRow(1).xy; vWorn=ofRow(2); vGlow=ofRow(3).rgb;`,fragment:`varying vec4 vTone,vWorn; varying vec2 vSurface; varying vec3 vGlow;
`},Vo={vertex:Io.declare+`flat varying vec4 vTile,vTiled; flat varying float vRow;
`,place:Io.place+" vTile=ofRow(4); vTiled=ofRow(5); vRow=row;",fragment:`flat varying vec4 vTile,vTiled; flat varying float vRow; uniform highp sampler2D uRows; vec4 ruleOf(int k) { return texelFetch(uRows,ivec2(6+k,int(vRow+.5)),0); }
`+qr};function $r({values:e,field:t,metalness:o=0,roughness:r=.8,glow:n=null,detail:i,section:a,sheets:l,dots:s,pane:u,rows:c,on:m=!1,lit:f=!1}){(a||u||c)&&(i=null);let d=new ne({...e,fog:!1}),h=Ai(o,r),p=Ut(i),g=c&&Si(c);g&&d.addEventListener("dispose",()=>g.dispose());let R=!s&&(!!u||(c?c[0].opacity:d.opacity)<1),T=R||!!s;return R&&ie(d,{through:1-d.opacity,own:!0,on:m,behind:f?"behindPane":"0.",haze:"hazeOf(uSurface.y)",...c&&{clear:c.every(x=>(x.opacity??1)<=1-qt[1])}}),s&&(Object.assign(d,{transparent:!0,depthWrite:!1,forceSinglePass:!0}).userData.layer=Pt.onGlass),d.customProgramCacheKey=()=>"lamp-field:"+(c?["rows",+R,+f]:[+T,+!!n,+h,p,+!!a,+!!s,+!!u,+R,+f]).join("."),d.onBeforeCompile=x=>{Object.assign(x.uniforms,t.uniforms,{uSurface:{value:new M(o,r)}},(p||c)&&Z(i??{}),a&&Fr(a,l),s&&Gt(s),u&&{uHall:{value:new w(u.floor,u.ceiling,u.deep)},uHallTones:{value:new w(...u.tones)}},n&&{uGlow:{value:new w(...n)}},c&&{uRows:{value:g}}),x.vertexShader=(c?Go.vertex+Vo.vertex:"")+(u?`attribute float side; varying float vSide;
`:"")+(a?$o.declare:"")+(s?Ce.declare:"")+`varying vec3 vFieldAt,vFieldNormal;
`+x.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 fieldAt=vec4(transformed,1.); vec3 fieldNormal=normal;
      #ifdef USE_SKINNING
        fieldAt=skinMatrix*fieldAt; fieldNormal=objectNormal; // parts that move as one mesh (a lift)
      #endif
      #ifdef USE_INSTANCING
        fieldAt=instanceMatrix*fieldAt; fieldNormal=mat3(instanceMatrix)*fieldNormal;
      #endif
      vFieldAt=(modelMatrix*fieldAt).xyz; vFieldNormal=mat3(modelMatrix)*fieldNormal;${a?$o.place:""}${s?Ce.place:""}${u?`
 vSide=side;`:""}${c?Go.place+Vo.place:""}`),x.fragmentShader="varying vec3 vFieldAt,vFieldNormal;"+(R?rr:"")+(f?`float behindPane=0.;
`:"")+jo+(c?Go.fragment+`#define uSurface vSurface
#define uGlow vGlow
`:"uniform vec2 uSurface;"+(n?"uniform vec3 uGlow;":""))+(c?rt().replace("uniform vec4 uWorn;",`
#define uWorn vWorn
`)+Vo.fragment:p?rt(p):"")+(a?Mr:"")+(s?Vt:"")+(u?Li:"")+`
`+x.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>${c?`
      diffuseColor*=vTone;`:""}
      {
        vec3 n=normalize(vFieldNormal)${T?"":"*(gl_FrontFacing?1.:-1.)"},eye=normalize(vFieldAt-cameraPosition),white,shine,coat; float rough=uSurface.y;
        ${p||c?"worn(diffuseColor.rgb,rough,vFieldAt,n);":a?"section(diffuseColor.rgb,rough,n);":""}${c?" { vec3 wide=fwidth(vLay); if (vTile.x>0.) tiled(diffuseColor.rgb,rough,n,vTile,vTiled,wide); }":""}
        float a=${u?".02":"max(.04,rough*rough)"};
        fieldLight(vFieldAt,n,reflect(eye,n),${c?`uSurface.y<${Kt[0]}||uSurface.x>${Kt[1]}?a:0.`:h?"a":"0."},0.,white,shine,coat);
        ${u?`vec3 mirror=paneMirror(vFieldAt,n,eye,white,shine)*uExposure;
        diffuseColor.rgb=diffuseColor.rgb*white*uExposure*diffuseColor.a*GLASS_HAZE+mirror;`:`
        vec3 seen=diffuseColor.rgb*(1.-uSurface.x)*white${R?"*diffuseColor.a*GLASS_HAZE":""}
          +fieldMirror(white,shine,mix(vec3(.04),diffuseColor.rgb,uSurface.x),a,${T?"abs(dot(n,eye))":"max(0.,-dot(n,eye))"}); // a sheet seen from behind mirrors as from before, not in full
        ${n||c?"seen+=uGlow*uUsed; ownLight=uGlow*uUsed*uExposure;":""}${f?"behindPane=.18*white.g*uExposure;":""}
        diffuseColor.rgb=seen*uExposure;${s?" diffuseColor.a*=dotted();":""}`}
      }`)},d}var Fi=`varying vec3 vW; varying vec3 vL; varying vec3 vO;
uniform vec4 uStrip;
uniform vec4 uAged; /* wave, dust, grime, metres between ribs: 0 where there is none */
uniform vec4 uMore; /* sheet, stain, share of the light outside, 1: the corners say what is hidden */
float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float h2(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float roomLight(vec3 p,vec3 n){ float e=0.; for(int s=-1;s<=1;s+=2){ vec3 L=vec3(0.,max(uStrip.x-p.y,.03),float(s)*uStrip.y-p.z); float r=length(L); e+=(max(dot(n,L)/r,0.)+.5*abs(n.x))*(L.y/r)/max(r,.25); } return .34+.62*e; }
`,Mi=`{ vec3 n=inverseTransformDirection(normal,viewMatrix),eye=normalize(vW-cameraPosition),white,shine,coat; float a=max(.04,roughnessFactor*roughnessFactor),ac=0.;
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
      }`,Ir=`vec3 geometryPosition=-vViewPosition,geometryNormal=normal,geometryViewDir=normalize(vViewPosition),geometryClearcoatNormal=vec3(0.);
      #ifdef USE_CLEARCOAT
      geometryClearcoatNormal=clearcoatNormal;
      #endif`,Hi=Ir+`
      material.dfg=texture2D(dfgLUT,vec2(material.roughness,saturate(dot(geometryNormal,geometryViewDir)))).rg;
      vec3 irradiance=vec3(0.),iblIrradiance=vec3(0.),radiance=vec3(0.),clearcoatRadiance=vec3(0.);`,Nr=e=>`{ float in_=${e?"uStrip.w":"uMore.z"}; ${e?"reflectedLight.directDiffuse*=in_; reflectedLight.indirectDiffuse*=in_;":""} reflectedLight.directSpecular*=in_; reflectedLight.indirectSpecular*=in_;
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect*=in_; clearcoatSpecularIndirect*=in_;
      #endif
      }`,ki=e=>ot.lights_fragment_end+` /* written out: inlay.js puts the mirror of a room before the #include */
      ${Nr(e)}
      ${e?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*(1.-metalnessFactor)*roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*uExposure*vec3(1.,.98,.93);":""}
      }
      if (day<1.) { ReflectedLight sunlit=reflectedLight;
      #ifdef USE_CLEARCOAT
      vec3 coatDirect=clearcoatSpecularDirect,coatIndirect=clearcoatSpecularIndirect;
      #endif
      ${Mi.replace("INSIDE",e?Ci:"")}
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
      totalEmissiveRadiance=heldGlow(totalEmissiveRadiance*uExposure);`,Ci="white*=uStrip.w; shine*=uStrip.w; coat*=uStrip.w; white+=roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*vec3(1.,.98,.93);",Di=`if (uMore.w>0.) { float open=1.-vHidden,nv=saturate(dot(geometryNormal,geometryViewDir)),sun=min(1.,open*1.6);
    reflectedLight.indirectDiffuse*=openDiffuse(open,material.diffuseColor); reflectedLight.indirectSpecular*=openMirror(open,nv,material.roughness); reflectedLight.directDiffuse*=sun; reflectedLight.directSpecular*=sun;
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect*=openMirror(open,saturate(dot(geometryClearcoatNormal,geometryViewDir)),material.clearcoatRoughness); clearcoatSpecularDirect*=sun;
  #endif
  }`,Br=new Map;function Ur({values:{through:e,...t},detail:o={},resources:r=pr(),strip:n,finish:i,field:a,volume:l=!1,share:s=1,before:u,fallen:c=!1,hidden:m=!1}){l&&(a||(n=null),i??={k:"paint"});let f=!n&&!l,d=!!u||f&&e!==void 0,h=new Ct(t),p=i?.k==="pane";(e!==void 0||p)&&ie(h,{through:e??1,own:p||i?.k==="glass",on:p,...i?.lines&&{clear:!1},...p?{behind:"0."}:a&&{behind:"OUTDOORS*fieldDay(vW)"},...d&&{room:`vO.z*vL.z>0.?uBehind${a?"*uExposure":""}:0.`,...!u&&!i?.lines&&{clear:e>=qt[1]}},haze:"uHaze"});let{wave:g=0,sheet:R=0,dust:T=0,grime:x=0,stain:j=0,rib:he=0}=o,Xe={value:new v(g,T,x,he)},bo={value:new v(R,j,s,m?1:0)},Ze=e!==void 0||p,mi=t.clearcoat>0,k={outside:f,wave:f||g>0,dust:f&&!Ze&&!mi||T>0,grime:f&&!Ze||x>0,rib:he>0,sheet:R>0,stain:j>0,fin:i&&mr(i.k),room:!!n,under:!!a,volume:l,two:l&&!!r.uRoomBright,behind:d};if(m&&(n||l||s<1))throw Error("A surface with a light of its own is not dimmed by what stands round it");i&&vr(h,{fin:i}),l&&(h.sheen=0),h.onBeforeCompile=E=>{E.uniforms.uAged=Xe,E.uniforms.uMore=bo,h.defines?.GLASS&&(E.uniforms.uHaze={value:ar(h.roughness)}),f&&(E.uniforms.uFallen={value:c?1:0}),n&&(E.uniforms.uStrip=n),a&&Object.assign(E.uniforms,a.uniforms),d&&(E.uniforms.uBehind=u??{value:0}),i&&Object.assign(E.uniforms,r,h.userData.fin);let Ro=[E.vertexShader,E.fragmentShader],Ca=Br.get(Lt)??Br.set(Lt,[]).get(Lt),Da=Ca.find(Pa=>Pa[0]===Ro[0]&&Pa[1]===Ro[1]);if(Da){[,,E.vertexShader,E.fragmentShader]=Da;return}E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vL; varying vec3 vO;`).replace("#include <fog_vertex>",`#include <fog_vertex>
      vec4 wq=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;
      #endif
      vL=wq.xyz; vO=normal;
      #ifdef USE_BATCHING
      wq=batchingMatrix*wq;
      #endif
      vW=(modelMatrix*wq).xyz;`),f&&(E.vertexShader=E.vertexShader.replace("varying vec3 vW;","attribute vec4 hidden; varying float vHidden; varying vec3 vW;").replace("vL=wq.xyz;","vHidden=hidden.w; vL=wq.xyz;"));let y=E.fragmentShader.replace("#include <common>",`#include <common>
`+(h.defines?.GLASS?`uniform float uHaze;
`:"")+(d?`uniform float uBehind;
`:"")+(f?`uniform float uFallen;
varying float vHidden;
`+ir:"")+Fi+(a?jo:"")+(l?(k.two?`
#define ROOM_TWO
`:"")+Er+`
#define ROOM_LEVEL `+(a?"(uRoomLevel*uExposure)":"uRoomLevel"):"")+`
//finish
`);k.wave&&(y=y.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if (uAged.x>0.) { float far=1./(1.+wide.x*30.); vec3 q=vec3(vL.x*.85,vL.y*1.9,sign(vL.z)*7.); float e=.06; vec2 g=vec2(n3(q+vec3(e,0,0))-n3(q-vec3(e,0,0)),n3(q+vec3(0,e,0))-n3(q-vec3(0,e,0)))/(2.*e); vec3 d=(viewMatrix*vec4(g.x,g.y,0.,0.)).xyz*uAged.x*far; normal=normalize(normal+d*smoothstep(.75,.95,abs(inverseTransformDirection(normal,viewMatrix).z))); }`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
 if (uAged.x>0.) clearcoatNormal=normal;
#endif`)),k.sheet&&(y=y.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float far=1./(1.+pow(wide.x*14.,2.)),side=smoothstep(.75,.95,abs(inverseTransformDirection(normal,viewMatrix).z)),e=.1; vec2 q=vec2(vL.x*1.7+sign(vL.z)*31.,vL.y*2.3); q.x+=.5*n2(q*1.9+7.); vec2 r=q*vec2(4.1,2.6)+19.; float a=n2(q),b=n2(r);
        vec2 g=(vec2(n2(q+vec2(e,0.)),n2(q+vec2(0.,e)))-a)/e*vec2(.055,.085)+(vec2(n2(r+vec2(e,0.)),n2(r+vec2(0.,e)))-b)/e*vec2(.030,.022)*far; normal=normalize(normal+(viewMatrix*vec4(g,0.,0.)).xyz*side*mix(.35,1.,far)*uMore.x); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor*=mix(1.,mix(.28,.80,uneven),min(1.,uMore.x));`).replace("#include <color_fragment>",`#include <color_fragment>
      float uneven=n2(vec2(vL.x*1.5,vL.y*.8+5.))*.45+n2(vec2(vL.x*8.,vL.y*.8+40.))*.55; diffuseColor.rgb*=.86+.24*uneven;`)),k.rib&&(y=y.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 slope=vec2(0.,1.); if (uAged.w>0.) { float u=vL.x/uAged.w,f=wide.x/uAged.w,w=max(f,1e-4)*1.25,a=u-.5*w,b=u+.5*w; vec4 lo=vec4(0.,.62,.74,0.),hi=vec4(.12,.74,1.,0.);
        vec4 cover=(floor(vec4(b))*(hi-lo)+clamp(fract(vec4(b))-lo,vec4(0.),hi-lo)-floor(vec4(a))*(hi-lo)-clamp(fract(vec4(a))-lo,vec4(0.),hi-lo))/w; cover=mix(cover,vec4(.12,.12,.26,0.),smoothstep(.28,.62,f)); /* before a rib is as narrow as two pixels */
        slope=vec2(cover.y-cover.x,1.-.6*(cover.x+cover.y)); diffuseColor.rgb*=1.-.55*cover.z-.22*(cover.x+cover.y); }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if (uAged.w>0.) normal=normalize(normal*slope.y+normalize(cross((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal))*sign(vO.z)*slope.x*.9);`)),k.dust&&(y=y.replace("#include <color_fragment>",`#include <color_fragment>
      if (uAged.y>0.) { float u=clamp(normalize(vNormal).y*.5+.5,0.,1.); float k=n3(vL*9.)*.5+n3(vL*31.)*.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.20,.125),clamp(.18+.55*k*u,0.,1.)*uAged.y); }`)),k.grime&&(y=y.replace("#include <color_fragment>",`#include <color_fragment>
      if (uAged.z>0.) { float low=smoothstep(1.75,.95,vL.y)*(.45+.55*n3(vec3(vL.x*3.,vL.y*1.2,vL.z))); float run=smoothstep(.62,.95,n3(vec3(vL.x*9.,vL.y*.55,1.)))*.5; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.64,.55),clamp(low*.42+run*.07,0.,1.)*uAged.z); }`)),k.stain&&(y=y.replace("#include <color_fragment>",`#include <color_fragment>
      { float a=n3(vec3(vW.x*.16,vW.y*.5,vW.z*.5)),b=n3(vec3(vW.x*2.1,vW.y*.22,vW.z*2.1)),c=n3(vW*6.); diffuseColor.rgb*=mix(1.,.62+.46*a+.18*c-.26*smoothstep(.55,.95,b),uMore.y); }`)),(k.wave||k.rib||k.sheet)&&(y=y.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 wide=fwidth(vL);`)),a&&!l?y=y.replace("#include <lights_fragment_begin>",Ir+`
      float day=fieldDay(vW); if (day>0.) {
      #include <lights_fragment_begin>`).replace("#include <lights_fragment_end>",ki(!!n)).replace("#include <fog_fragment>",ot.fog_fragment.replace("airDepth(","day*airDepth(")):l||(y=y.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      ${Nr(!!n)}${n?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*roomLight(vL,normalize(vO)*faceDirection)*uStrip.z*vec3(1.,.98,.93);":""}`)),l&&(y=y.replace("#include <lights_fragment_begin>",Hi).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float lit=roomLit(vL,fNl)*ROOM_LEVEL; reflectedLight.directDiffuse=vec3(0.); reflectedLight.directSpecular=vec3(0.);
        reflectedLight.indirectDiffuse=material.diffuseContribution*lit*fRoomTint+uSheen*lit*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
        ${a?`if (fieldDay(vW)<1.) { vec3 white,shine,coat,n=inverseTransformDirection(normal,viewMatrix); fieldLamps(vW,n,n,0.,0.,white,shine,coat); /* the day comes with the second set of the room */
        reflectedLight.indirectDiffuse+=material.diffuseContribution*white*uStrip.w*uExposure*(1.-fieldDay(vW)); } totalEmissiveRadiance=heldGlow(totalEmissiveRadiance*uExposure);`:""} }`)),f&&(y=y.replace("#include <aomap_fragment>",Di)),E.fragmentShader=y,i&&xr(E,k.fin,h,r,l),Ca.push([...Ro,E.vertexShader,E.fragmentShader])};let Lt="detailed:"+JSON.stringify(k);return(f||c)&&(h.defines={...h.defines,FALLEN:f?"uFallen":"1."}),h.customProgramCacheKey=()=>Lt,h}function Gr({values:e,level:t,gain:o}){let r=new ne({...e,fog:!1});return o!=null?r.color.multiplyScalar(o):(r.customProgramCacheKey=()=>"local-light",r.onBeforeCompile=n=>{n.uniforms.localGain=t,n.vertexShader=`varying vec3 vTestNormal,vTestPosition;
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
      `)}),r}var Pi=`varying vec3 vHall;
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
}`;function Vr({values:{through:e,...t},lamps:o,detail:r,dots:n}){let i=new kt(t),a=Ut(r);return e!==void 0&&ie(i,{through:e,own:!0,behind:"0."}),n&&(Object.assign(i,{transparent:!0,depthWrite:!1}).userData.layer=Pt.onGlass),i.onBeforeCompile=l=>{Object.assign(l.uniforms,o,a&&Z(r),n&&Gt(n)),l.vertexShader=(n?Ce.declare:"")+`varying vec3 vHall;
`+l.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
 vHall=(modelMatrix*vec4(transformed,1.)).xyz;`+(n?Ce.place:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+Pi+(a?rt(a):"")+(n?Vt:"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float hallE=hallLight(vHall,inverseTransformDirection(normal,viewMatrix))*uGain;
        reflectedLight.directDiffuse=vec3(0.); reflectedLight.directSpecular=vec3(0.);
        reflectedLight.indirectDiffuse=diffuseColor.rgb*(1.-.45*metalnessFactor)*hallE;
        reflectedLight.indirectSpecular*=mix(1.,min(hallE/max(uGain,.001)*2.2,1.),.8);`),a&&(l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      { vec3 wornN=inverseTransformDirection(normalize(vNormal),viewMatrix)*(gl_FrontFacing?1.:-1.); worn(diffuseColor.rgb,roughnessFactor,vHall,wornN); }`)),e!==void 0&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=reflectedLight.indirectDiffuse*diffuseColor.a*GLASS_HAZE+reflectedLight.indirectSpecular;
#include <opaque_fragment>`)),n&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=dotted();
#include <opaque_fragment>`))},i.customProgramCacheKey=()=>"hall:"+(e!==void 0)+a+!!n,i}var mc=new w,pc=new w;var qi=`attribute vec4 light,own; uniform mat4 uCab; uniform vec3 uLight[6]; uniform vec4 uRect[15]; uniform vec2 uShare;
varying vec3 vLit,vP,vN,vL; varying vec3 vMark;
`,Oi=`#include <project_vertex>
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
  float whole=4.*abs(dot(face,to))*max(dot(vN,to),.12)/(3.1416*far)*uRect[0].w; vMark=vec3(own.zw,min(1.,(a.x*uShare.x+a.y*uShare.y)/max(whole,1e-3))); }`,_i=`uniform mat4 uCab; uniform vec4 uRect[15]; uniform vec3 uFront[2],uAround; uniform float uScreen,uExposure; uniform vec2 uSurface; uniform vec4 uLook,uUnder; uniform vec3 uGlow;
uniform highp sampler3D uWear; varying vec3 vLit,vP,vN,vL; varying vec3 vMark;
float within(float x,float w) { return smoothstep(-1.-w,-1.+w,x)-smoothstep(1.-w,1.+w,x); }
// how much of a flat bright shape a surface mirrors along r: its edges are as soft as the lobe is wide there (a: GGX alpha)
float mirrored(int i,vec3 at,vec3 r,float a) { vec3 c=uRect[i].xyz,u=uRect[i+1].xyz,v=uRect[i+2].xyz,face=cross(u,v); float den=dot(r,face); if (abs(den)<1e-7) return 0.;
  float t=dot(c-at,face)/den; if (t<.004) return 0.; vec3 q=at+r*t-c; float y=dot(q,v)/dot(v,v),x=dot(q,u)/dot(u,u)/(1.+uRect[i+1].w*y),w=2.*a*t+.002; return within(x,w/length(u))*within(y,w/length(v)); }
`,$i=`#include <color_fragment>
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
    vec3 e=uGlow*uExposure; ownLight=e*min(1.,1.5/max(max(e.r,max(e.g,e.b)),1e-4)); diffuseColor.rgb=base*(1.-metal)*vLit+mirror*seen+ownLight; }`;function Wr({values:e,metalness:t=0,roughness:o=.5,look:r={},glow:n=null,cab:i,field:a}){let l=new ne({...e,fog:!1}),s=new xe(r.under??"#8a8a88"),u=new xe(n??0);return l.customProgramCacheKey=()=>"cab",l.onBeforeCompile=c=>{Object.assign(c.uniforms,i.uniforms,Z({}),{uExposure:a.uniforms.uExposure,uShare:{value:new M(i.max[0],i.max[1])},uSurface:{value:new M(t,o)},uGlow:{value:new w(u.r,u.g,u.b)},uLook:{value:new v(r.grain??0,1/(64*(r.size??.002)),r.grease??0,r.dirt??0)},uUnder:{value:new v(s.r,s.g,s.b,r.worn??0)}}),c.vertexShader=qi+c.vertexShader.replace("#include <project_vertex>",Oi),c.fragmentShader=_i+c.fragmentShader.replace("#include <color_fragment>",$i)},l.onBeforeRender=i.ask,l}var Bi=new Map([["unlit",ne],["diffuse",Qa],["pbr",kt],["physical",Ct],["line",ja],["depth",Ja],["points",Ka],["sprite",Va]]);function Rc(e,t={}){let o=e==="detailed"?Ur:e==="local-light"?Gr:e==="lamp-field"?$r:e==="hall"?Vr:e==="cab"?Wr:null,r=o??Bi.get(e);if(!r)throw new Error("Unknown material kind "+e);for(let u of["onBeforeCompile","customProgramCacheKey","fragmentShader","vertexShader"])if(Object.hasOwn(t,u)||Object.hasOwn(t.values??{},u))throw new Error("Program hooks belong to the renderer: "+u);if(o)return o(t);let{through:n,skyTold:i,skyNarrow:a,...l}=t,s=new r(l);return i&&(s.defines={...s.defines,SKY_TOLD:""}),a&&(s.defines={...s.defines,SKY_NARROW:""}),(e==="unlit"||e==="sprite")&&(s.defines={...s.defines,SHINES:""}),n===void 0?s:ie(s,{through:n})}var jr={sun:[-.4917,.743,.454],rot:.21388,gain:[.835187,.796111,.738311],skyCurve:[1,16,.3],sunE:[3.8205,3.6657,3.1102],skyUp:[.9941,1.1091,1.5218],sh:[[.5406,.6077,.8296],[.4857,.5419,.7436],[.1528,.1838,.2509],[-.1577,-.184,-.2413],[-.1671,-.1889,-.2495],[.1574,.1871,.2608],[-.0703,-.0604,-.0572],[-.0968,-.1129,-.1551],[-.0345,-.0284,-.0339]],hazeSun:[.5665,.6418,.7979],hazeAway:[.2347,.2547,.3261]},Kr={sun:[-.3202,.9,.2957],rot:-.125964,gain:[2.031618,2.140138,2.135629],skyCurve:[1,4,.3],sunE:[0,0,0],skyUp:[3.5376,3.8327,4.3617],sh:[[1.7662,1.9019,2.1396],[1.7285,1.8727,2.1311],[-.0113,-.0122,-.0157],[-.1005,-.107,-.1243],[-.0695,-.0752,-.0989],[.0229,.0244,.0216],[-.1938,-.2212,-.2726],[-.0146,-.0136,-.0143],[-.3407,-.3856,-.4748]],hazeSun:[.7979,.8383,.9005],hazeAway:[.6834,.7249,.7924]};var Ii=!globalThis.process?.versions?.node,De=jr,Yt=1.05,we={...De,skyUp:De.skyUp.map((e,t)=>t===1?e*Yt:e),sh:De.sh.map(e=>e.map((t,o)=>o===1?t*Yt:t)),sunE:De.sunE.map((e,t)=>t===1?e-De.skyUp[1]*(Yt-1)/De.sun[1]:e)},Zr=new URLSearchParams(globalThis.location?.search).get("weather")??(Ii?"overcast":"clear"),ye=Zr==="overcast",qe=Zr==="cloud",z=ye||qe,Hc=e=>e>0||z,kc=(e=>e?e==="live":!ye)(new URLSearchParams(globalThis.location?.search).get("mirror")),Ni=[.86,.9,.97],Ui=e=>Ni.map(t=>e*t),Qr=Ui(0);function Gi(){let e=[.4,.39,.36],t=[.84,.81,.75],o=[],r=[Math.sqrt(Math.PI),Math.sqrt(3*Math.PI)/2];tt.getBasisAt(new w(...we.sun).normalize(),o);let n=we.sh.map((l,s)=>l.map((u,c)=>{let m=s===0?1:s<4?.94:.83;return u*1.18+(r[s]||0)*e[c]+o[s]*m*t[c]})),a=new tt().fromArray(n.flat()).getIrradianceAt(new w(0,1,0),new w).toArray();return{...we,sunE:Qr,skyUp:a,sh:n}}var C=qe?Gi():ye?{...Kr,sun:we.sun,sunE:Qr}:we,I=C,Ko=2e4,it=3.912/Ko-135e-7,Yo=new w(...I.sun),Q=e=>`vec3(${e.map(t=>t.toFixed(4)).join(",")})`,N=(...e)=>({...e,length:e.length}),nt=new q(new Uint8Array([120,150,190,255]),1,1);nt.colorSpace=zo;nt.needsUpdate=!0;var st=qe?N(nt,nt):N(nt),se=new Float32Array(8);se[4]=1;var Xt={a:1.5,white:6,grey:.18,colour:1},Jr=(e,t,o)=>{let r=t**e,n=.18**e,i=(r-n/o)/(r-n);return{a:e,b:i,c:r-i*r}},{a:Zt,b:Vi,c:Wi}=Jr(Xt.a,Xt.white,Xt.grey),Yr=Jr(...I.skyCurve),B=e=>e.toFixed(5),Xr=.18**Zt*(1/Xt.grey-1),lt=`
vec3 filmOf(vec3 x){ x=pow(max(x,vec3(0.)),vec3(${B(Zt)})); return min(x/(${B(Vi)}*x+${B(Wi)}),vec3(1.)); }
vec3 keepOf(vec3 x){ x=pow(max(x,vec3(0.)),vec3(${B(Zt)})); return x/(x+${B(Xr)}); }
vec3 lightOf(vec3 y){ y=clamp(y,0.,.9993); return pow(${B(Xr)}*y/(1.-y),vec3(${B(1/Zt)})); }
vec3 skyOf(vec3 y){ y=min(y,vec3(.992)); return ${B(Yr.c)}*y/(1.-${B(Yr.b)}*y); }
vec3 encode(vec3 x){ return mix(x*12.92,1.055*pow(max(x,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),x)); }
vec3 decode(vec3 x){ return mix(x/12.92,pow((max(x,vec3(0.))+.055)/1.055,vec3(2.4)),step(vec3(.04045),x)); }
`,Xo=`uniform vec4 uView[2]; float exposed(){ return uView[1].x; } float coneLight(){ return uView[1].y; }
`,ji=[.2126,.7152,.0722].reduce((e,t,o)=>e+t*(I.skyUp[o]+I.sunE[o]*I.sun[1])/Math.PI,0),Qt=`${lt}
#define OUTDOORS (${(.18*ji).toFixed(4)}*mix(1.,.026,NIGHT))
${hr}vec3 stored(vec3 x){ return encode(keepOf(x*exposed())); }
vec3 finish(vec3 x){ return stored(rods(x)); }
`,Cc=`vec3 print(vec3 x){ vec3 y=min(x,vec3(12.)); float m=max(y.r,max(y.g,y.b)),own=1.-min(y.r,min(y.g,y.b))/max(m,1e-4); return encode(mix(filmOf(x),filmOf(vec3(m))*y/max(m,1e-4),smoothstep(1.,4.,m)*smoothstep(.75,.95,own))); }
`,Ki=3.912/6e4-135e-7,Yi=[58e-7,135e-7,331e-7],en=.93*it,Pe=ye?I:we,Xi=Pe.sh[0].map((e,t)=>e/(2*Math.sqrt(Math.PI))+[.13,.14,.11][t]*(Pe.sunE[t]*Pe.sun[1]+Pe.skyUp[t])/(2*Math.PI)),Zo=e=>Yi.map((t,o)=>e(t,o)/(t+it)),Zi=Zo((e,t)=>(e+en)*Xi[t]),Qi=Zo((e,t)=>e*3/(16*Math.PI)*Pe.sunE[t]),Ji=Zo((e,t)=>en*Pe.sunE[t]/(4*Math.PI)),Jt=`
${z?"#define DIFFUSE_ONLY":""}
vec3 airOf(vec3 d){ float c=dot(normalize(d),${Q(I.sun)}),f=1.4624-1.36*c; // the light a ray ends in. The haze scatters by Henyey and Greenstein with g .68, that of the air of cities (Dubovik 2002)
  return mix(${Q(Zi)}+${Q(Qi)}*(1.+c*c)+${Q(Ji)}*.5376/(f*sqrt(f)),vec3(.025,.021,.023),NIGHT); }
vec3 airDepth(float d){ return 1.-exp(-d*(vec3(5.8e-6,13.5e-6,33.1e-6)+${it.toExponential(4)})); } // a day with SIGHT of sight (KAIST: 20 km): 3.912 / SIGHT in all, of which the air itself takes more blue than red
float airFall(float a,float b,float H){ float x=max(a,0.)/H,y=max(b,0.)/H; return abs(x-y)<1e-3?exp(-.5*(x+y)):(exp(-x)-exp(-y))/(y-x); } // mean density of a layer that thins as exp(-height/H), between two heights above the ground (1 on the ground)
vec3 airDepth(float d,float y0,float y1){ float g=45.,r=airFall(y0-g,y1-g,8000.),m=airFall(y0-g,y1-g,1200.); return 1.-exp(-d*(vec3(5.8e-6,13.5e-6,33.1e-6)*r+${it.toExponential(4)}*m)); } // the same two parts with height: the air itself thins over 8 km, the haze over 1.2 km (Bruneton and Neyret 2008). Seen from above, the haze is thin; along the ground nothing changes
`,Qo=we.skyUp.map((e,t)=>e/I.skyUp[t]),Jo=`uniform sampler2D uPicture[${qe?2:1}];
/* The sky is the farthest thing there is, and the same air lies in front of it as in front of a mountain: along a ray that leaves upwards the haze thins as exp(-height / 1.2 km),
   so its whole depth is haze x 1.2 km / sin(elevation). But the photograph was taken through air of its own. Its lowest degrees are the ground haze of that place alone, dim and pink
   (green .62 towards the sun, .25 beside, .21 away, .35 at ten degrees; airOf has .57, .35, .34 at 40 km of sight): there our air takes its place, all of it at one degree, none from seven on. Above, only the haze this day has more than that one is laid over it (until 2026-12-23 all of it was, a second time:
   grey clouds and a pale zenith). PHOTO: the sight on the day of the photograph, 60 km, a dry clear afternoon; read off how fast its clear sky darkens upwards, to about a third */
float skyAir(float y){ return 1.-smoothstep(.018,.125,y)*exp(-${((ye?4e-6:Math.max(it-Ki,4e-6))*1200).toFixed(4)}*exp(-max(cameraPosition.y-45.,0.)/1200.)/max(y,.004)); }
vec3 skyAt(vec3 d,float level){ float e=asin(clamp(d.y,-1.,1.)); vec2 u=vec2(atan(d.z,d.x)/6.2831853+${B(I.rot)},1.-(.5-max(e,.012)/3.14159265)/.53125); vec3 s=skyOf(textureLod(uPicture[0],u,${ko?`max(level-${ko}.,0.)`:"level"}).rgb)${ye?"":`*vec3(1.,${Yt.toFixed(2)},1.)`}; // the light the photographed sky really had
  ${qe?`
  vec3 sun=normalize(${Q(I.sun)}),east=normalize(cross(sun,vec3(0.,1.,0.)));
  float facing=dot(d,sun);
  if(facing>.86){
    vec2 p=vec2(dot(d,east),dot(d,cross(east,sun)))/(.54*facing);
    vec4 layer=textureLod(uPicture[1],clamp(p*.5+.5,0.,1.),max(0.,level-1.4));
    float halo=smoothstep(.86,.985,facing);
    s=mix(s,vec3(1.6,1.62,1.7),.24*halo);
    s=s*(1.-layer.a)+4.*layer.rgb;
  }`:""}
  s*=mix(vec3(1.),vec3(${[.02,.028,.052].map((e,t)=>(e*Qo[t]).toFixed(4)).join()}),NIGHT); return mix(s,airOf(d),skyAir(d.y)); }
`;async function Dc(e,t){let o=`/cars/_/world/light/${ye?"overcast":"sky"}.jpg`,r=await cr(o,"sky-up",{later:2,wrapT:St}),n=r??new Ua(await createImageBitmap(await(await fetch(lr(o))).blob(),{colorSpaceConversion:"none",imageOrientation:"flipY"}));r||ur(Object.assign(n,{flipY:!1,colorSpace:zo,wrapS:K,minFilter:Ft})),qe&&(st[1]=(await import("./part-LC4VXSUJ.js")).sunCloud(e)),n.source.dataReady&&(n.needsUpdate=!0,e.initTexture(n)),st[0]=n,t()}var eo=new ge(new Me().setAttribute("position",new $(new Float32Array([-1,-1,1,3,-1,1,-1,3,1]),3)),new Ht({uniforms:{uPicture:{value:st},uView:{value:se}},depthWrite:!1,fog:!1,vertexShader:`varying vec3 d; void main(){ vec4 v=inverse(projectionMatrix)*vec4(position.xy,.5,1.); d=(vec4(v.xyz/v.w,0.)*viewMatrix).xyz;
#ifdef USE_REVERSED_DEPTH_BUFFER
 gl_Position=vec4(position.xy,0.,1.);
#else
 gl_Position=vec4(position.xy,1.,1.);
#endif
 }`,fragmentShader:`varying vec3 d; ${Xo}#define NIGHT uView[0].w
${Qt}${Jt}${Jo} void main(){ vec3 n=normalize(d); gl_FragColor=vec4(finish(skyAt(n,max(0.,log2(length(fwidth(n))*1304.)))),uView[0].x); }`}));eo.frustumCulled=!1;eo.renderOrder=1e6;eo.raycast=()=>{};eo.name="sky";var ct=new Float32Array(16);function Oc(e){if(!e){ct[3]=ct[7]=0;return}let{at:t,along:o,half:r=.65,low:n=1,high:i=0,edge:a=-.01,kerb:l=.268,wide:s=1,power:u=1}=e,c=Math.hypot(o[0],o[2])||1;if(![...t,...o,r,n,i,a,l,s,u].every(Number.isFinite)||!(s>0))throw Error("headlight: "+JSON.stringify(e));ct.set([...t,n,...o,i,-o[2]/c,0,o[0]/c,r,a,l,1/(s*s),u])}var tn=`
uniform vec4 uBeam[4];
#define beamOn() (NIGHT>0.&&uBeam[0].w+uBeam[1].w>0.)
vec3 headBeam(vec3 P,vec3 n){ vec3 d=P-uBeam[0].xyz; float f=dot(d,uBeam[1].xyz); if(f<.15||f>260.) return vec3(0.);
  vec3 up=cross(uBeam[2].xyz,uBeam[1].xyz); float s=dot(d,uBeam[2].xyz),v=dot(d,up)/f,x=sign(s)*max(0.,abs(s)-uBeam[2].w)/f,edge=uBeam[3].x+uBeam[3].y*clamp(x,0.,.14),xx=x*x*uBeam[3].z,w=v-edge,r2=dot(d,d),r=sqrt(r2);
  float low=1.4*(smoothstep(.012,-.03,w)*(exp(min(w,0.)*9.-xx*9.)+.35*exp(min(w,0.)*2.5-xx*2.2))+.03*exp(-xx*3.-v*v*30.))*smoothstep(180.,90.,f)/(r2*.06+6.*r+70.);
  float high=(3.2*exp(-(xx+v*v)*45.)+1.1*exp(-(xx*3.+v*v*14.)))*smoothstep(260.,140.,f)/(r2*.02+5.*r+70.);
  float facing=max(-dot(n,d)/r,0.),e=(uBeam[0].w*low+uBeam[1].w*high)*smoothstep(0.,7.,f)*(.35*facing+.65*sqrt(facing))*uBeam[3].w*480.;
  return vec3(1.,.95,.87)*e/(1.+.3*e); }
`;var oo=4,ut=5,on=7;var es=new WeakMap;function ts(e,t,o,r){return!e.isMesh||e.isSkinnedMesh||e.morphTargetInfluences||!t.attributes.position||Array.isArray(o)||o.displacementMap||o.alphaTest||o.alphaMap||o.alphaHash||o.clipShadows?!1:r?r.before===e.onBeforeShadow&&r.after===e.onAfterShadow&&r.depth===e.customDepthMaterial:!e.isBatchedMesh&&!t.isInstancedBufferGeometry&&!e.customDepthMaterial&&e.onBeforeShadow===et.prototype.onBeforeShadow&&e.onAfterShadow===et.prototype.onAfterShadow}var ea=[];function an(e){let t=0,o=!1;for(let r of ea){let n=r.deref();if(!n||(ea[t++]=r,o||!n.visible||n.count===0))continue;let i=n.parent;for(;i&&i!==e&&i.visible;)i=i.parent;o=i===e}return ea.length=t,o}var to=class{constructor(){this.last=[],this.record=t=>{if(!this.valid||!t.castShadow||!(t.layers.mask&this.mask))return;let o=t.geometry,r=t.material,n=es.get(t);if(!ts(t,o,r,n)){this.valid=!1;return}n?.changes?.(this.frustum)&&(this.same=!1);let i=o.attributes.position,a=o.index,l=t.instanceMatrix??t._matricesTexture,s=this.last[this.n++]??={world:new re};(s.mesh!==t||s.g!==o||s.p!==i||s.v!==i.version||s.ix!==a||s.iv!==a?.version||s.instances!==l||s.rev!==l?.version||s.count!==(t.count??o.instanceCount)||s.begin!==o.drawRange.start||s.length!==o.drawRange.count||s.visible!==r.visible||s.side!==(r.shadowSide??r.side)||s.wireframe!==r.wireframe||s.cull!==t.frustumCulled||!s.world.equals(t.matrixWorld))&&(this.same=!1,s.mesh=t,s.g=o,s.p=i,s.v=i.version,s.ix=a,s.iv=a?.version,s.instances=l,s.rev=l?.version,s.count=t.count??o.instanceCount,s.begin=o.drawRange.start,s.length=o.drawRange.count,s.visible=r.visible,s.side=r.shadowSide??r.side,s.wireframe=r.wireframe,s.cull=t.frustumCulled,s.world.copy(t.matrixWorld))}}reset(){this.last.length=0,this.valid=!1}unchanged(t,o,r=null){let n=1<<o;return this.same=this.valid&&n===this.mask,this.mask=n,this.frustum=r,this.valid=!0,this.n=0,t.traverseVisible(this.record),this.valid?(this.last.length!==this.n&&(this.same=!1),this.last.length=this.n,!!this.same):(this.reset(),!1)}};var sa={};pi(sa,{DEEP:()=>as,PATIENCE:()=>rn,View:()=>no,WIDE:()=>nn,WIDER:()=>sn,ask:()=>ia,casting:()=>os,due:()=>na,since:()=>Oe,sizes:()=>ra,stir:()=>dt,throws:()=>ns});var ro={on:!1},ft=16,_=192,ao={sky:24,far:6},ta={sky:_/ao.sky,far:_/ao.far},oa={sky:[220,320],far:[900,1300]};var os=ro.on&&!z,rn=[0,.5,2],as=4096,nn=1e3,sn=2.5,ra=(e,t=[])=>(t[0]=e,t[1]=Math.min(5*e,700),t[2]=Math.max(nn,sn*t[1]),t),rs=0,no=class{constructor(){this.place=0,this.R=0,this.cell=0,this.small=!1}set(t,o,r,n,i,a){return this.R===n&&this.x===o&&this.y===r&&this.cell===i&&this.small===a?this:(Object.assign(this,{axes:t,x:o,y:r,R:n,cell:i,small:a,place:++rs}),this)}holds(t,o,r,n){let{axes:{r:i,u:a},R:l}=this;return Math.abs(i.x*t+i.y*o+i.z*r-this.x)<l+n&&Math.abs(a.x*t+a.y*o+a.z*r-this.y)<l+n}sees({min:t,max:o}){if(!(o.x>=t.x))return!1;let{axes:{r,u:n},R:i}=this,a=(t.x+o.x)/2,l=(t.y+o.y)/2,s=(t.z+o.z)/2,u=(o.x-t.x)/2,c=(o.y-t.y)/2,m=(o.z-t.z)/2;return Math.abs(r.x*a+r.y*l+r.z*s-this.x)<i+Math.abs(r.x)*u+Math.abs(r.y)*c+Math.abs(r.z)*m&&Math.abs(n.x*a+n.y*l+n.z*s-this.y)<i+Math.abs(n.x)*u+Math.abs(n.y)*c+Math.abs(n.z)*m}};function na(e,t,o,r,n,i=[]){i.length=0,i.late=!1;let a=-1,l=s=>{let u=e[s],c=t[s];return u.x!==c.x||u.y!==c.y||u.ex!==c.ex||u.ez!==c.ez};for(let s=0;s<3;s++){let u=e[s],c=t[s];(!u||u.z!==c.z||u.R!==c.R||Math.abs(u.x-c.x)>=c.R||Math.abs(u.y-c.y)>=c.R)&&i.push(s)}if(!i.length&&!n){for(let s=0;s<3&&a<0;s++)l(s)&&(a=s);for(let s=0;s<3&&a<0;s++)r-o[s]>=rn[s]&&(a=s);a>=0&&i.push(a)}for(let s=0;s<3;s++)!i.includes(s)&&(l(s)||o[s]<1/0)&&(i.late=!0);return i}var ln=[0,1,2].map(()=>new no),aa=new Set,Oe=[1/0,1/0,1/0],ns=e=>(aa.add(e),dt(),()=>{aa.delete(e),dt()});function dt(e=null,t=1/0){for(let o=0;o<3;o++){let r=ln[o];r.place&&Oe[o]===1/0&&t>r.cell/2&&(!e||r.sees(e))&&(Oe[o]=O.picture)}}function ia(e,t,o,r,n,i,a){let l=ln[e].set(t,o,r,n,i,a);Oe[e]=1/0;for(let s of aa)s.cast(l)}function cn(e){let t=e.whole??e,o=Math.ceil(Math.max(t.nx,t.nz)/1100);if(o<=1)return e;let r=u=>(o-Math.round(u/e.c)%o)%o,n=r(e.x0-t.x0),i=r(e.z0-t.z0),a=Math.ceil((e.nx-n)/o),l=Math.ceil((e.nz-i)/o),s=new Float32Array(a*l);for(let u=0;u<l;u++)for(let c=0;c<a;c++)s[u*a+c]=e.h[(i+u*o)*e.nx+n+c*o];return{...e,x0:e.x0+n*e.c,z0:e.z0+i*e.c,nx:a,nz:l,c:e.c*o,h:s}}var io="vec3 lampLight(vec3 P,vec3 n,float h){ vec3 t=lampsOver(P.xz+n.xz*1.4); return t*t*4.*(n.y>0.?mix(.5,1.,n.y):mix(.5,.1,-n.y))*smoothstep(12.,4.,h); }";function is([e,t,o,,,,r],{x0:n,z0:i,nx:a,nz:l,c:s},u,c){let m=Math.max(2,t-u(e,o)),f=4.2*m,d=Math.max(0,Math.floor((e-f-n)/s)),h=Math.min(a-1,Math.ceil((e+f-n)/s)),p=Math.max(0,Math.floor((o-f-i)/s)),g=Math.min(l-1,Math.ceil((o+f-i)/s)),R=2.6*r*Math.min(1,60/(m*m)+.35);for(let T=p;T<=g;T++)for(let x=d;x<=h;x++){let j=n+(x+.5)*s,he=i+(T+.5)*s,Xe=Math.hypot(j-e,he-o);if(Xe>=f)continue;let bo=Math.max(1.5,t-u(j,he)),Ze=Xe/(1.15*bo);c(T*a+x,R/(1+Ze*Ze)**1.5*(1-(Xe/f)**4))}}var ss=e=>(t,o)=>e.h[Math.max(0,Math.min(e.nz-1,Math.round((o-e.z0)/e.c)))*e.nx+Math.max(0,Math.min(e.nx-1,Math.round((t-e.x0)/e.c)))],ls=e=>({x0:e.x0-e.c/2,z0:e.z0-e.c/2,nx:2*e.nx,nz:2*e.nz,c:e.c/2}),cs=e=>Math.min(255,Math.sqrt(Math.max(0,e)/4)*255+.5);function un(e,t){let o=ls(e),r=o.nx*o.nz,n=new Float32Array(3*r),i=ss(e);for(let l of t)is(l,o,i,(s,u)=>{for(let c=0;c<3;c++)n[3*s+c]+=u*l[3+c]});let a=new Uint8Array(4*r);for(let l=0;l<r;l++)for(let s=0;s<3;s++)a[4*l+s]=cs(n[3*l+s]);return{nx:o.nx,nz:o.nz,px:a}}var la=128,ca=(e,t,o)=>(e.source.dataReady=!1,Object.assign(e,{format:t,type:o,minFilter:L,magFilter:L,wrapS:K,wrapT:K,generateMipmaps:!1,unpackAlignment:1,needsUpdate:!0})),hn=ca(new X(null,_,_,2*ft),Y,Qe),ua=ca(new So(null,_,_,2),Je,ve),fa=ca(new So(null,2*_,2*_,2),Y,Qe),Qc=_*_*(2*ft*4+8+32),da=new Float32Array([0,0,1/(la*ta.sky),1/(la*ta.far),0,0,0,0]);var Jc=new X(null,1,1,1),eu=new w;var us=new Map;function mn(e,t){let o=null,r=1/0;for(let n of us.values()){if(n.c>=r)continue;let i=Math.round((e-n.x0)/n.c),a=Math.round((t-n.z0)/n.c);i>=0&&a>=0&&i<n.nx&&a<n.nz&&(o=n.h[a*n.nx+i],r=n.c)}return o}var le=e=>e.toFixed(5),fn=Object.fromEntries(Object.entries(ao).map(([e,t])=>[e,la/t])),_e=e=>`1.-smoothstep(${le(oa[e][0])},${le(oa[e][1])},away)`,fs=e=>`(clamp(layerOf(h),${le(.5/ft)},${le(1-.5/ft)})+${le(e)})*.5`,dn=(e,t)=>`if(w>0.){ vec3 q=P+n*vec3(${le(fn[e])},1.3,${le(fn[e])}); vec2 u=(q.xz-uBox.xy)*uBox.${"zw"[t]}; vec2 g=textureLod(uFloor[0],vec3(u,${le(t)}),0.).rg; if(g.y>0.){ float h=q.y-g.x/g.y-60.; v+=w*textureLod(uField[0],vec3(u,${fs(t)}),0.); high+=w*g.y*h; had+=w*g.y; } }`,pn=`/* what the lamps give the ground there, as its root (lamp-map.js) */
vec3 lampsOver(vec2 at){ float away=distance(at,cameraPosition.xz); vec4 t=(${_e("sky")})*textureLod(uLamp[0],vec3((at-uBox.xy)*uBox.z,0.),0.); return t.rgb+(1.-t.a)*(${_e("far")})*textureLod(uLamp[0],vec3((at-uBox.xy)*uBox.w,1.),0.).rgb; }
`,vn=`
/* the sky at a point beside a surface: its share by direction (light.js settle), and how high it lies above the ground. What of the ground lies in the sun nobody has worked out: these cells are made under cloud */
vec4 skyOver(vec3 P,vec3 n,out float high,out float sunny){ float away=distance(P.xz,cameraPosition.xz),had=0.; high=0.; sunny=1.; vec4 v=vec4(0.);
  { float w=${_e("sky")}; ${dn("sky",0)} }
  { float w=(1.-had)*(${_e("far")}); ${dn("far",1)} }
  high+=(1.-had)*9.; return v+(1.-had)*vec4(.5,1.,.5,1.); }
${pn}`,tu={uniforms:e=>({uBox:{value:da},uFloor:{value:e(ua)},uLamp:{value:e(fa)}}),GLSL:`uniform vec4 uBox[2]; uniform sampler2DArray uFloor[1],uLamp[1];
#define uBox uBox[0]
${pn}
${io}
vec3 lampsAt(vec3 P,vec3 n){ if(NIGHT<=0.) return vec3(0.); float away=distance(P.xz,cameraPosition.xz); vec2 g=(${_e("sky")})*textureLod(uFloor[0],vec3((P.xz-uBox.xy)*uBox.z,0.),0.).rg; g+=(1.-g.y)*(${_e("far")})*textureLod(uFloor[0],vec3((P.xz-uBox.xy)*uBox.w,1.),0.).rg; return lampLight(P,n,g.y>0.?P.y-g.x/g.y-60.:9.)*NIGHT; }
`};var hs=z?24:64,Ie=hs;var S=ro.on,V=16,Pn=15/Math.log2(61),qn=e=>e.toFixed(5),te=w,Ne=e=>`vec3(${e.toArray().map(t=>t.toFixed(9)).join(",")})`,xn=3,uo=new Fe,On=new tr,ue=new Ho;uo.matrixWorldAutoUpdate=!1;On.layers.set(9);ue.layers.set(9);ue.castShadow=!0;ue.matrixAutoUpdate=!1;var ms=new Se(1,1,{depthBuffer:!1}),_n=e=>{let t=new te(0,1,0).cross(e).normalize();return{d:e,r:t,u:new te().crossVectors(e,t)}};function vt(e){let t=new Se(e,e,{format:To});return t.depthTexture=new Xa(e,e,Ba),Object.assign(t.depthTexture,{format:Ia,compareFunction:Mt,minFilter:L,magFilter:L}),t}var wa=!0,hu=e=>{wa=!!e},ya=!1,$n=e=>ya=!!e.capabilities.reversedDepthBuffer;function ba(e,t,o,r,n,i,a,l,s,u,c=[0,0],m=!1){o.depthTexture.compareFunction=$n(e)?Lo:Mt;let f=ue.shadow,d=f.camera;d.layers.set(u?ut:oo),m&&d.layers.enable(on),f.map=o,f.mapSize.set(o.width,o.height),f.updateMatrices=()=>{d.position.copy(r.r).multiplyScalar(n).addScaledVector(r.u,i).addScaledVector(r.d,s),d.quaternion.setFromRotationMatrix(new re().makeBasis(r.r,r.u,r.d)),Object.assign(d,{left:-a,right:a,top:a,bottom:-a,near:0,far:s-l}),d.updateProjectionMatrix(),d.projectionMatrix.elements[8]-=c[0]/a,d.projectionMatrix.elements[9]-=c[1]/a,d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.updateMatrixWorld(),f._updateMatrix(d,f.matrix,f.getFrustum())},uo.children=[ue,...t.children];let h=e.getRenderTarget();e.setRenderTarget(ms),e.render(uo,On),e.setRenderTarget(h)}function mu(e,t){if(z)return;let o=vt(2),r=e.getRenderTarget(),n=ue.shadow.map;try{for(let i of t)i.layers.enable(ut);ba(e,{children:t},o,A,0,0,1,-1,1,!0)}finally{uo.children=[],ue.shadow.map=n,e.setRenderTarget(r),o.dispose()}}var pt=Ot.shadow,be=z?N():N(vt(1),vt(1),vt(1)),Ra=new Float32Array(12),P=new Float32Array([0,1,0,0]),Bn=S?da:new Float32Array([0,0,1,1,1.3,1.3,1.3,0]),ha=(e,t,o,r,n)=>{let i=r?new Ga(t,o,r,n):new Se(t,o,n);return i.texture.wrapR=St,i},gn={minFilter:L,magFilter:L,depthBuffer:!1},In=new X(new Uint8Array([128,255,128,255]),1,1,1),Nn=new q(new Float32Array([-1e3,1]),1,1,Je,pe);In.needsUpdate=Nn.needsUpdate=!0;var Ta=new q(new Uint8Array(4),1,1);Ta.needsUpdate=!0;var co=N(S?fa:Ta),Un=z?N():N(...[0,1,2].map(e=>be[e].depthTexture)),wt=N(S?hn:In),xt=N(S?ua:Nn),ps=new Float32Array(4),vs={uShadow:Un,uLevel:Ra,uRange:P,uBox:Bn,uField:wt,uFloor:xt,uLamp:co,uPicture:st,uJitter:ps,uView:se,uBeam:ct};for(let e of["lambert","phong","standard","physical","toon"])for(let[t,o]of Object.entries(vs))He[e].uniforms[t]={value:o};var A=_n(Yo.clone().normalize()),xs=C.sunE.map(e=>e*C.sun[1]),F=ot,gs=`float layerOf(float h){ return (log2(1.+max(h,0.)/1.5)*${qn(Pn)}+.5)/${V}.; }`,ws=`
vec4 skyOver(vec3 P,vec3 n,out float high,out float sunny){ vec3 q=P+n*skyStep(); vec2 u=(q.xz-uBox.xy)*uBox.zw,g=texture(uFloor[0],u).rg; high=q.y-g.x-60.; sunny=g.y; return texture(uField[0],vec3(u,layerOf(high))); }
vec3 lampsOver(vec2 at){ return texture(uLamp[0],(at-uBox.xy)*uBox.zw).rgb; }
`,ys=e=>`float sun${e}(vec3 p,float k){ vec2 t=vec2(1./${Ot.shadow}.); vec2 u=(p.xy${e?"":"-uRange.zw*(p.z-uRange.x)"}-uLevel[${e}].xy)*uLevel[${e}].z+.5+uJitter.xy*t; float z=(uRange.x-p.z)*uRange.y; vec4 o=vec4(-.75,-.75,.75,.75)*t.xyxy;
#ifdef USE_REVERSED_DEPTH_BUFFER
  z=1.-z;
#endif

  return .25*(texture(uShadow[${e}],vec3(u+o.xy,z))+texture(uShadow[${e}],vec3(u+o.zy,z))+texture(uShadow[${e}],vec3(u+o.xw,z))+texture(uShadow[${e}],vec3(u+o.zw,z))); }`;var wn={faint:1/8,detail:Ot.detail},pu={value:0};F.common+=`
float shown(float n){ return smoothstep(1.,2.,n); }
#define FAINT ${wn.faint.toFixed(4)}
#define DETAIL_PIXEL ${wn.detail.toFixed(4)}
`;F.lights_pars_begin+=`
uniform sampler2DShadow uShadow[3]; uniform vec4 uLevel[3],uRange[1],uBox[2],uJitter[1],uView[2]; uniform sampler3D uField[1]; uniform ${S?"sampler2DArray":"sampler2D"} uFloor[1],uLamp[1]; float exposed(){ return uView[1].x; } float coneLight(){ return uView[1].y; } vec3 skyStep(){ return uBox[1].xyz; }
#define uRange uRange[0]
#define uBox uBox[0]
#define uJitter uJitter[0]
#define uView uView[0]
#define NIGHT uView.w
float litSun=1.,litOpen=1.,litHigh=9.; vec4 litField=vec4(.5,1.,.5,1.); // litHigh: metres above the ground, litField: the sky that is seen from there, as the field holds it (both known after the light of the sky has been worked out)
#define HAS_COVER
float litCover=1.;
#define LIT_GROUND ${Q(C.sunE.map((e,t)=>(e*C.sun[1]+C.skyUp[t])*.17/Math.PI))} // the light an open ground of .17 gives back by day: what stands before the lower half of a mirroring metal (materials/coating.js, which the server reads too and which therefore knows no sky)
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
${Qt}${Jt}${Jo}${gs}${S?vn:ws}${tn}
#define litWorld() (cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz)
#ifdef DIFFUSE_ONLY
float sunlight(vec3 P,vec3 n){ return 0.; }
#else
${[0,1,2].map(ys).join(`
`)}

float sunlight(vec3 P,vec3 n){ // n: the real surface, not a bumped one
  const vec3 sx=${Ne(A.r)},sy=${Ne(A.u)},sz=${Ne(A.d)}; float c=dot(n,sz),s=sqrt(max(1.-c*c,0.)); vec3 p=vec3(dot(P,sx),dot(P,sy),dot(P,sz)),q=vec3(dot(n,sx),dot(n,sy),c);
  /* Three maps of the sun's view lie inside each other, each coarser than the one within. A point is read from the map whose cells are the size of a pixel there, as a picture is read
     at the copy that fits the pixel (docs/renderer.md, law 3): between two maps by the logarithm of the sizes, so the shadow is about as soft as one pixel wherever a map that fine
     reaches. Then it does not matter which map a point happens to lie in: the fine map may move on or change its size and the picture stays (laws 2 and 4). Read from the finest
     map it lay in, a shadow was sharper than the screen could show far away, and everything changed when the map did (apps/viewer/test/perf/approach.mjs, 2026-12-22).
     wa, wb: towards the rim of a map the next one takes over, across the outer quarter of its half width: where the map that fits does not reach, the next best is used. */
  vec2 a=abs((p.xy-uLevel[0].xy)*uLevel[0].z),b=abs((p.xy-uLevel[1].xy)*uLevel[1].z); float wa=1.-smoothstep(.36,.49,max(a.x,a.y)),wb=1.-smoothstep(.36,.49,max(b.x,b.y)),v=0.;
  float fp=max(distance(P,cameraPosition)*uView.z,1e-5); wa*=1.-clamp(log(fp/uLevel[0].w)/log(uLevel[1].w/uLevel[0].w),0.,1.); wb*=1.-clamp(log(fp/uLevel[1].w)/log(uLevel[2].w/uLevel[1].w),0.,1.); // fp: the size of a pixel at P (0 in a pass without an eye: the finest map)
  if(wb<1.) v=sun2(p+q*uLevel[2].w*(.5+2.*s)+vec3(0.,0.,uLevel[2].w*.4),0.);${S?`
  { vec2 e=abs((p.xy-uLevel[2].xy)*uLevel[2].z); v=mix(1.,v,1.-smoothstep(.36,.49,max(e.x,e.y))); } // cells have no widest map that holds everything: beyond this one lies the sun`:""}
  if(wb>0.&&wa<1.) v=mix(v,sun1(p+q*uLevel[1].w*(.5+2.*s)+vec3(0.,0.,uLevel[1].w*.4),0.),wb);
  if(wa>0.) v=mix(v,sun0(p+q*uLevel[0].w*(.6+2.2*s)+vec3(0.,0.,uLevel[0].w*.5),0.),wa); return v; }
#endif
/* The light of the lamps at night, at a point h metres above the ground: read from the map of what they give the ground (lamps() below), a little way out from the surface.
   A wall gets less than the ground, an underside only what the ground throws back; above the lamps, which shine downwards, there is none. */
${io}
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
  vec3 back=(${Q(xs)}*sunny+${Q(C.skyUp)}*up)*vec3(.22,.215,.19); vec3 all=max(sky,vec3(0.))*litOpen+back*(.5-.5*n.y+(1.-litOpen)*(.5+.5*n.y)*.6)*mix(1.,.02,NIGHT);
  #ifndef LEAF
    all*=mix(1.,1.+.5*(1.-abs(n.y)),NIGHT); // at night the glow of the town comes from the side: walls get more of it than the ground // by day the shade is as dark as the light makes it: opening it up, the deeper the more, took the depth out of every recess
  #endif
  if(NIGHT>0.) { all+=lampLight(P,n,h)*NIGHT; if(beamOn()) all+=headBeam(P,n)*NIGHT; }
  return all; }
`;var yn=(e,t,o)=>{let r=e.indexOf(t),n=e.indexOf(o,r);if(r<0||n<0)throw new Error("three.js shader changed: "+t);return[e.slice(0,r),e.slice(n+o.length)]};{let[e,t]=yn(F.lights_fragment_begin,"#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )",`#pragma unroll_loop_end
#endif`),[o,r]=yn(t,"vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );",`irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif`);F.lights_fragment_begin=`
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
  #endif`+r}F.lights_fragment_maps+=`
#if defined( RE_IndirectSpecular ) && defined( STANDARD )
  { vec3 r=transformNormalByInverseViewMatrix(reflect(-geometryViewDir,geometryNormal),viewMatrix); radiance+=skyAt(r,material.roughness*8.)*litOpen; iblIrradiance+=irradiance*.3183; }
#endif
`;var Gn=`
#if ( defined( ALPHA_TO_COVERAGE ) || defined( SECOND ) ) && defined( HAS_COVER )
 gl_FragColor.a=litCover<1.?clamp(litCover+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.25,0.,1.):1.; /* four samples a pixel give five steps of cover: a little noise of one step spreads them, so that something fading does not go in jumps */
#elif defined( OPAQUE )
 gl_FragColor.a=uView.x;
#endif
`,gt="( defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG ) || defined( TOON ) )";F.fog_pars_vertex=`#if defined( USE_FOG ) && !${gt}
 varying vec3 vAir;
#endif
`;F.fog_vertex=`#if defined( USE_FOG ) && !${gt}
 vAir=mvPosition.xyz;
#endif
`;F.lights_pars_begin=`#define FINISH
`+F.lights_pars_begin;F.alphatest_fragment=F.alphatest_fragment.replace("smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );","clamp( ( diffuseColor.a - alphaTest ) / max( fwidth( diffuseColor.a ), .0001 ) + .5, 0., 1. );")+`
#if defined( USE_ALPHATEST ) && defined( ALPHA_TO_COVERAGE ) && defined( HAS_COVER )
 litCover*=diffuseColor.a;
#endif
`;F.fog_pars_fragment=`#if defined( USE_FOG ) && !${gt}
 varying vec3 vAir;
#elif defined( USE_FOG )
#define vAir (-vViewPosition)
#endif
`;var Vn=`
#if ${gt} && defined( FALLEN )
 ownLight=totalEmissiveRadiance*(1.-FALLEN);
#elif ${gt}
 ownLight=totalEmissiveRadiance;
#elif defined( SHINES ) || defined( ADDS_LIGHT )
 ownLight=gl_FragColor.rgb;
#endif
`,Wn=e=>`
#ifdef GLASS
 ${nr(e)}
#else
 gl_FragColor.rgb=finish(${e});
#endif
`;F.tonemapping_fragment=`
#if !defined( USE_FOG ) && defined( FINISH )
#ifdef ADDS_LIGHT
 gl_FragColor.rgb*=gl_FragColor.a;
#endif
${Vn}${Wn("gl_FragColor.rgb")} ${Gn}
#endif
`;F.fog_fragment=`
#if defined( USE_FOG ) && defined( FINISH )
 { vec3 av=(vec4(vAir,0.)*viewMatrix).xyz; vec3 thick=airDepth(length(av),cameraPosition.y,cameraPosition.y+av.y);${Vn} ownLight*=1.-thick; vec3 kept=mix(gl_FragColor.rgb,airOf(av)
#ifdef GLASS
 *gl_FragColor.a /* the haze before the pane lies on what is behind it already */
#endif
 ,thick)
#ifdef ADDS_LIGHT
 *gl_FragColor.a
#endif
 ;${Wn("kept")} }
 ${Gn}
#endif
`;for(let e of["basic","points","sprite","dashed","matcap"])He[e]&&(He[e].fragmentShader=`#define FINISH
${Xo}#define uView uView[0]
#define NIGHT uView.w
${Qt}${Jt}
`+He[e].fragmentShader,He[e].uniforms.uView={value:se});var vu={sun:.02,sky:.055*Qo[1]},oe=new Ya(new Me,new Ht({uniforms:{uView:{value:se.subarray(0,4)},uTall:{value:800}},transparent:!0,depthWrite:!1,blending:qa,vertexShader:"attribute vec4 tone; varying vec4 vTone; uniform float uTall; uniform vec4 uView; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; float d=max(-p.z,1.),px=1.6*tone.a*uTall*projectionMatrix[1][1]*.5/d,least=uTall*.0042; gl_PointSize=max(px,least)*step(.01,uView.w); vTone=vec4(tone.rgb*uView.w*mix(.9,min(1.,px*px/(least*least)*1.5+.35),step(px,least)),1.); }",fragmentShader:"varying vec4 vTone; void main(){ vec2 c=gl_PointCoord*2.-1.; float r2=dot(c,c); if(r2>1.) discard; gl_FragColor=vec4(vTone.rgb*(exp(-r2*9.)*.9+exp(-r2*2.2)*.18)*(1.-r2),1.); }"})),Es=new v;oe.frustumCulled=!1;oe.name="lamp-glow";oe.visible=!1;oe.renderOrder=9;oe.onBeforeRender=(e,t,o)=>{oe.material.uniforms.uTall.value=e.getCurrentViewport(Es).w};var jn=new Ho(new xe(...C.sunE.map(e=>e/(C.sunE[0]||1))),C.sunE[0]);jn.position.copy(Yo).multiplyScalar(300);var bs=new or(new tt().fromArray(C.sh.flat()),1),b=null,En=0,bn=(e,t)=>{if(S)return En=mn(e,t)??En;if(!b)return 0;let o=Math.max(0,Math.min(b.nx-1,Math.round((e-b.x0)/b.c))),r=Math.max(0,Math.min(b.nz-1,Math.round((t-b.z0)/b.c)));return b.h[r*b.nx+o]};function Rs(e){b=e=cn(e),S||Bn.set([e.x0-e.c/2,e.z0-e.c/2,1/(e.nx*e.c),1/(e.nz*e.c),e.c,1.3,e.c])}var Rn=[],Tn=[],zn=[],Ln=[],An=new et().onBeforeRender,Ea=NaN,U=null,Ts=new Set(["curb","steps","paint","road","parking","sidewalk","plaza","path","soil","pitch"]),Sn=new Set(["curb","steps"]);function zs(e){e?.alphaToCoverage&&!wa?(e.alphaToCoverage=!1,e.defines={...e.defines,CUTOUT:""},e.needsUpdate=!0):wa&&e?.defines&&("LEAF"in e.defines||"COVER"in e.defines)&&!("SECOND"in e.defines)&&!e.alphaToCoverage&&(e.alphaToCoverage=!0,e.needsUpdate=!0)}var ma=new to,Fn=new Wa;function xu(e){let t=0,o=0,r=new Fo,n=new Fo;e.updateMatrixWorld();let i=(a,l)=>{if(!(!a.visible&&!a.userData.clustered)){if(a.isMesh){let s=a.material;if(zs(s),l&&(s?.transparent&&(a.layers.enable(xn),Ln.push(a)),!a.userData.ask&&a.onBeforeRender!==An&&(a.userData.ask=a.onBeforeRender,a.onBeforeRender=An),a.userData.ask&&Tn.push(a)),Ts.has(a.name)&&zn.push(a),(Sn.has(a.name)||a.userData.b)&&(a.castShadow=!0),a.castShadow&&(a.layers.enable(ut),!l&&!Sn.has(a.name)&&a.layers.enable(oo),!a.userData.forOthers)){let u=a.geometry,c=a.matrixWorld.elements;t=(t*31+a.id*7+u.id*13+(a.instanceMatrix?.count??a.count??0)+c[12]*3.1+c[13]*5.3+c[14]*7.7+c[0]*11)%1e9,o++;let m=a.isInstancedMesh?(a.boundingBox||a.computeBoundingBox(),a.boundingBox):(u.boundingBox||u.computeBoundingBox(),u.boundingBox);m&&!m.isEmpty()&&(n.copy(m).applyMatrix4(a.matrixWorld),[n.min.x,n.min.y,n.min.z,n.max.x,n.max.y,n.max.z].every(Number.isFinite)?r.union(n):a.userData.bad||(a.userData.bad=!0,console.warn("그림자 범위에서 뺌 (NaN 좌표):",a.name||a.type)))}}for(let s of a.children)i(s,l)}};{let a=[];for(let s of e.children){s.userData.lamps&&a.push(s.userData.lamps);for(let u of s.children)u.userData.lamps&&a.push(u.userData.lamps)}let l=a.map(s=>s.length+":"+(s[0]?.[0]??0)+":"+(s.at(-1)?.[2]??0)).join();l!==Dn&&(Dn=l,Ee=a.flat(),Qn())}Tn=[],zn=[],Ln=[],Rn=e.children.filter(a=>a.getObjectByName("pond"));for(let a of[jn,bs])a.layers.enable(xn);for(let a of e.children)i(a,Rn.includes(a));return o+t===Ea?!1:(Ea=o+t,U=o&&!r.isEmpty()?r:null,!0)}var Kn=e=>{let t=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9];for(let r=0;r<8;r++){let n=new te(r&1?U.max.x:U.min.x,r&2?U.max.y:U.min.y,r&4?U.max.z:U.min.z);[e.r,e.u,e.d].forEach((i,a)=>{let l=n.dot(i);t[a]=Math.min(t[a],l),o[a]=Math.max(o[a],l)})}return{cx:(t[0]+o[0])/2,cy:(t[1]+o[1])/2,R:Math.max(o[0]-t[0],o[1]-t[1])/2+4,z0:t[2]-30,z1:o[2]+5}},D=[null,null,null],J=new te,$e=new te,Mn=null,pa=1;function Yn(e){e.getWorldDirection($e);let t=Math.max(1.5,e.position.y-bn(e.position.x,e.position.z)),o=Math.hypot($e.x,$e.z)||.001,r=Math.min(Math.PI-.1,Math.max(.06,Math.asin(-$e.y)+e.fov*Math.PI/360)),n=t/Math.sin(r),i=Math.log2(n*1.6/26);Math.abs(i-pa)>.62&&(pa=Math.max(0,Math.round(i)));let a=Math.min(416,26*2**pa),l=Math.min(t/Math.tan(r),900)+a*.75;return J.set(e.position.x+$e.x/o*l,0,e.position.z+$e.z/o*l),J.y=bn(J.x,J.z),a}var ee={maps:[0,0,0],sky:0,now:-1,cache:!0,reused:0,late:!1};function fo(e,t,o,r,n,i,a,l){be[o].width!==pt&&be[o].setSize(pt,pt);let s=2*i/pt;ee.maps[o]++,ee.now=o,o||(P[2]=l?.[0]||0,P[3]=l?.[1]||0),r=Math.round(r/s)*s,n=Math.round(n/s)*s,S&&ia(o,A,r,n,i,s,s<.08),ba(e,t,be[o],A,r,n,i,a.z0,a.z1,s<.08,l,!o&&s<.08),Ra.set([r,n,.5/i,s],o*4),D[o]={...D[o],cx:r,cy:n,R:i,n:O.n},ee.now=-1}var so=8,Xn=(e,t)=>[Math.round(e/so)*so,Math.round(t/so)*so];function gu(e,t,o,r,n=!1,i=!0){if(ee.late=!1,z)return 0;if(S)return As(e,t,o,r,n,i);r&&ma.reset();let a=0;if(r&&(D.fill(null),Mn=null),!i)return 0;if(!U)return P.set([0,0,0,0]),0;let l=Mn||=Kn(A),s=Yn(o),u=J.dot(A.r),c=J.dot(A.u),[m,f]=Xn(o.position.x,o.position.z),d=0;P[0]=l.z1,P[1]=1/(l.z1-l.z0),D[2]||(fo(e,t,2,l.cx,l.cy,l.R,l),d++);for(let[h,p]of[[0,s],[1,Math.min(s*5,700)]]){let g=p/4,R=Math.round(u/g)*g,T=Math.round(c/g)*g,x=D[h],j=!1;if(x&&x.R===p){if(x.gx===R&&x.gy===T&&(h||x.ex===m&&x.ez===f))continue;if(d||n){ee.late=!0;continue}x.gx===R&&x.gy===T&&(j=!P[2]&&!P[3])}if(!h)if(ee.cache&&!sr(p)){let he=2*p/pt<.08?ut:oo;if(ma.unchanged(t,he,j?Fn:null)&&j){x.ex=m,x.ez=f,ee.reused++,a++,d++;continue}}else ma.reset();fo(e,t,h,R,T,p,l),h||Fn.copy(ue.shadow.getFrustum()),Object.assign(D[h],{gx:R,gy:T,ex:m,ez:f}),d++}return d-a}var va=[{},{},{}],xa=[0,0,0],ht=[],mt={z0:0,z1:0},Ls=!1;function As(e,t,o,r,n,i){if(r&&dt(),Ls=i,!i)return 0;let{DEEP:a}=sa,l=Yn(o),s=J.dot(A.r),u=J.dot(A.u),c=Math.round(J.dot(A.d)/a)*a,[m,f]=Xn(o.position.x,o.position.z);ra(l,xa);for(let d=0;d<3;d++){let h=xa[d]/4;Object.assign(va[d],{x:Math.round(s/h)*h,y:Math.round(u/h)*h,R:xa[d],z:c,ex:d?0:m,ez:d?0:f})}na(D,va,Oe,O.picture,n,ht),ee.late=ht.late,mt.z0=c-1.5*a,mt.z1=c+1.5*a,P[0]=mt.z1,P[1]=1/(3*a),!ht.includes(0)&&O.dt>0&&D[0].n!==O.n&&an(t)&&fo(e,t,0,D[0].x,D[0].y,D[0].R,mt);for(let d of ht){let h=va[d];fo(e,t,d,h.x,h.y,h.R,mt),Object.assign(D[d],h)}return ht.length}var ho=new ge(new Me().setAttribute("position",new $(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3))),Zn=new Fe,mo=Object.assign(new er,{updateProjectionMatrix(){}});ho.frustumCulled=!1;Zn.add(ho);function ce(e,t,o,r){ho.material=t,e.setRenderTarget(o,r),e.render(Zn,mo),e.setRenderTarget(null)}var Hn=new Set,W=(e,t,o)=>{let r=new Za({glslVersion:Na,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(e).map(([n,i])=>[n,{value:i}])),vertexShader:"in vec3 position; out vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; precision highp sampler2DShadow; precision highp sampler3D; in vec2 v; out vec4 o;
${t}`,...o});return Hn.add(r),r.addEventListener("dispose",()=>Hn.delete(r)),r},Ss=e=>{let t=(.5+e*.7548776662)%1,o=(.5+e*.569840291)%1,r=.06+.93*t,n=Math.sqrt(1-r*r),i=2*Math.PI*o;return new te(n*Math.cos(i),r,n*Math.sin(i))},Re=null,ae=null,Te=null,lo=null,G=0,Ve,Ue,ze,Fs=null,za=[],ga=3072,Be=vt(1);var Ee=null,kn=null,Cn="",Dn="",Ms=e=>{let t=0;for(let o=0;o<e.length;o+=97)t+=e[o];return e.length+":"+t};function Qn(){if(S||!b||!Ee)return;let e=Ms(b.h);if(kn===Ee&&Cn===e)return;kn=Ee,Cn=e;let{nx:t,nz:o,px:r}=un(b,Ee),n=new q(r,t,o);Object.assign(n,{minFilter:L,magFilter:L,needsUpdate:!0}),co[0]!==Ta&&co[0].dispose(),co[0]=n;let i=Ee.length,a=new Float32Array(i*3),l=new Float32Array(i*4);Ee.forEach(([s,u,c,m,f,d,h],p)=>{a.set([s,u-.06,c],p*3),l.set([m,f,d,Math.sqrt(h)],p*4)}),oe.visible=i>0,oe.geometry.dispose(),oe.geometry=new Me().setAttribute("position",new $(a,3)).setAttribute("tone",new $(l,4))}function Hs(){let{nx:e,nz:t}=b;Re?.dispose(),lo?.dispose();for(let o of[ae,Te])o&&(o.texture===wt[0]||o.texture===xt[0]?za.push(o):o.dispose());lo=new q(b.h,e,t,To,pe),lo.needsUpdate=!0,Re=ha(0,e*4,t*4,0,{type:ve,minFilter:Ae,magFilter:Ae,depthBuffer:!1}),ae=ha(0,e,t,V,gn),Te=ha(0,e,t,0,{...gn,format:Je,type:ve}),ks();for(let o of[Ve,Ue,ze]){let r=o.uniforms;r.uH&&(r.uH.value=lo),r.uG?.value.set(b.x0,b.z0,b.c,0),r.uSum&&(r.uSum.value=Re.texture),r.uCells&&(r.uCells.value=[e,t])}}function ks(){if(Ve)return;let e=`uniform sampler2D uH; uniform vec4 uG; uniform ivec2 uCells; float heightOf(int l){ return 1.5*(exp2(float(l)/${qn(Pn)})-1.); }`,t=[1,1];if(Ve=W({uH:null,uG:new v,uCells:t,uMap:Be.depthTexture,uR:new te,uU:new te,uD:new te,uC:new v,uZ:new M},`${e} uniform sampler2DShadow uMap; uniform vec3 uR,uU,uD; uniform vec4 uC; uniform vec2 uZ;
    void main(){ ivec2 n=uCells,p=ivec2(gl_FragCoord.xy),q=p/n,c=p-q*n; float h=max(heightOf(q.y*4+q.x),.35); vec3 P=vec3(uG.x+float(c.x)*uG.z,texelFetch(uH,c,0).r+h,uG.y+float(c.y)*uG.z); P+=uD*.35; vec2 u=(vec2(dot(P,uR),dot(P,uU))-uC.xy)*uC.z+.5; float zz=(uZ.x-dot(P,uD))*uZ.y;
#ifdef REV
      zz=1.-zz;
#endif
      float a=texture(uMap,vec3(u,zz));
      o=vec4(.4886*uD,.2821)*a; }`,{defines:ya?{REV:""}:{},blending:Le,blendSrc:me,blendDst:me,blendSrcAlpha:me,blendDstAlpha:me,transparent:!0}),Ue=W({uSum:null,uCells:t,uN:1,uL:0},`uniform sampler2D uSum; uniform float uN; uniform int uL; uniform ivec2 uCells;
    vec4 at(ivec2 c){ c=clamp(c,ivec2(0),uCells-1); return texelFetch(uSum,c+ivec2(uL%4,uL/4)*uCells,0)*uN; } // cells inside a building see nothing and would darken its walls: they take the value of their neighbours outside
    void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 s=at(c); if(s.a<.05){ vec4 t=vec4(0.); float w=0.; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec4 q=at(c+ivec2(i,j)); float k=q.a<.05?0.:1./float(i*i+j*j); t+=q*k; w+=k; } if(w>0.) s=t/w; }
      o=vec4(s.x/.767*.5+.5,s.y/1.535,s.z/.767*.5+.5,s.a/1.772); }`),z){ze=W({uH:null},`uniform sampler2D uH;
      void main(){ o=vec4(texelFetch(uH,ivec2(gl_FragCoord.xy),0).r-60.,0.,0.,1.); }`);return}ze=W({uH:null,uG:new v,uCells:t,uSun:Un[2],uSum:null,uL:new v,uZ:new M,uKnown:0},`${e} uniform sampler2DShadow uSun; uniform sampler2D uSum; uniform vec4 uL; uniform vec2 uZ; uniform float uKnown;
    const vec3 sx=${Ne(A.r)},sy=${Ne(A.u)},sz=${Ne(A.d)};
    void main(){ ivec2 n=uCells,c=ivec2(gl_FragCoord.xy); float h=texelFetch(uH,c,0).r,t=0.,w=0.; for(int i=0;i<28;i++){ float a=float(i)*2.39996,r=sqrt((float(i)+.5)/28.)*9.; vec2 d=r*vec2(cos(a),sin(a)); ivec2 q=clamp(c+ivec2(round(d/uG.z)),ivec2(0),n-1); float k=uKnown>0.&&texelFetch(uSum,q,0).a*uKnown<.05?.02:1.;
        vec3 P=vec3(uG.x+float(c.x)*uG.z+d.x,texelFetch(uH,q,0).r+.4,uG.y+float(c.y)*uG.z+d.y); float zz=(uZ.x-dot(P,sz))*uZ.y;
#ifdef REV
        zz=1.-zz;
#endif
        t+=k*texture(uSun,vec3((vec2(dot(P,sx),dot(P,sy))-uL.xy)*uL.z+.5,zz)); w+=k; } o=vec4(h-60.,t/w,0.,1.); }`,{defines:ya?{REV:""}:{}})}function Cs(e){let t=$n(e)?Lo:Mt;for(let o of[be[0],be[1],be[2],Be])o&&(o.depthTexture.compareFunction=t,e.initRenderTarget(o))}var Ds=e=>{let t=new Fe;for(let o of[Ve,Ue,ze]){let r=new ge(ho.geometry,o);r.frustumCulled=!1,t.add(r)}return e.compileAsync(t,mo).catch(o=>console.warn("하늘빛 셰이더를 미리 만들지 못함",o))},Ge=null;async function wu(e,t){if(!z||S)return t();if(Ge=await fr("sky-light",async()=>(await t(),null),{pack:()=>Ps(e),unpack:o=>o}),!!Ge)try{await t()}finally{Ge=null}}function Ps(e){if(!U||!ae||wt[0]!==ae.texture||G<Ie)return null;let{nx:t,nz:o}=b,r=t*o*4,n=new Uint8Array(12+r*V),i=e.getContext();new Uint32Array(n.buffer,0,3).set([t,o,V]);for(let a=0;a<V;a++)e.setRenderTarget(ae,a),i.readPixels(0,0,t,o,i.RGBA,i.UNSIGNED_BYTE,n.subarray(12+r*a,12+r*(a+1)));return e.setRenderTarget(null),n}function qs(e){let{nx:t,nz:o}=b,[r,n,i]=new Uint32Array(Ge,0,3);if(r!==t||n!==o||i!==V)return console.error(`/cars/_/baked/sky-light ${r} x ${n} x ${i}: the ground here has ${t} x ${o} x ${V}`),!1;let a=new X(new Uint8Array(Ge,12),t,o,V);Object.assign(a,{minFilter:L,magFilter:L,needsUpdate:!0}),e.initTexture(a),a.source.data={width:t,height:o,depth:V},ae.dispose(),ae={texture:a,dispose:()=>a.dispose()},ce(e,ze,Te),wt[0]=a,xt[0]=Te.texture;for(let l of za.splice(0))l.dispose();return G=Ie,!0}async function yu(e){Cs(e),!S&&(b||Rs({x0:-512,z0:-512,nx:32,nz:32,c:32,h:new Float32Array(1024)}),Hs(),Qn(),G=0,!(Ge&&qs(e))&&(e.setRenderTarget(Re),e.setClearColor(0,0),e.clear(),e.setRenderTarget(null),await(Fs??=Ds(e))))}var Eu=()=>!!(U&&Re&&G<Ie);function bu(e,t,o=2){for(Be.width!==ga&&Be.setSize(ga,ga);o--&&G<Ie;G++){ee.sky++;let n=_n(Ss(G)),i=Kn(n);ba(e,t,Be,n,i.cx,i.cy,i.R,i.z0,i.z1,!1);let a=Ve.uniforms;a.uR.value.copy(n.r),a.uU.value.copy(n.u),a.uD.value.copy(n.d),a.uC.value.set(i.cx,i.cy,.5/i.R,0),a.uZ.value.set(i.z1,1/(i.z1-i.z0)),ce(e,Ve,Re)}if(![8,24,Ie].includes(G))return!1;let r=2*Math.PI/G;Ue.uniforms.uN.value=r;for(let n=0;n<V;n++)Ue.uniforms.uL.value=n,ce(e,Ue,ae,n);if(!z){let n=ze.uniforms;n.uL.value.fromArray(Ra,8),n.uZ.value.set(P[0],P[1]),n.uKnown.value=r}(!z||xt[0]!==Te.texture)&&ce(e,ze,Te),wt[0]=ae.texture,xt[0]=Te.texture;for(let n of za.splice(0))n.dispose();return G===Ie&&(Be.setSize(1,1),Re.dispose()),!0}var Ru=()=>{Ea=NaN};var Et=[32,20],Ke=-20,Rt=32,go={on:!0,exact:!1,day:z?0:.4,dim:-4.5,bright:0,share:.85,bend:.75,most:9,least:-3,toLight:1,toDark:1.5},Jn=(e,t)=>e<=-t?0:e>=t?e:(e+t)**2/(4*t),Os=(e,t=go)=>t.on?Math.min(t.most,Math.max(t.least,t.day+t.share*(Jn(t.dim-t.day/t.share-e,t.bend)-Jn(e-t.bright,t.bend)))):0,_s=(e,t,o,r=go)=>t+(e-t)*Math.exp(-o/(t<e?r.toLight:r.toDark));var Fa=12,po=2**Fa-1,Ma=.01,$s=.1,We=0,fe=0,ei=0,de=!0,ai=null,La=null,yt=null,vo=null,je=!1,xo=!1,ti=-1e9,ri=new URLSearchParams(globalThis.location?.search||"").has("tool"),ni=`vec4 pack(float x){ float q=clamp((x-(${Ke}.))/${Rt}.,0.,1.)*65535.,hi=floor(q/256.); return vec4(hi/255.,floor(q-hi*256.)/255.,0.,1.); }`,ii=`float open(vec4 c){ return float(${Ke})+${Rt}.*(floor(c.r*255.+.5)*256.+floor(c.g*255.+.5))/65535.; }`,Aa=W({uShot:null,uE:1},`uniform sampler2D uShot; uniform float uE; ${lt}${ni}
  void main(){ float s=0.; vec2 cell=1./vec2(${Et.map(e=>e+".").join(",")}); for(int j=0;j<6;j++) for(int i=0;i<6;i++){ vec3 c=texture(uShot,v+(vec2(i,j)-2.5)/6.*cell).rgb; s+=log2(max(dot(lightOf(decode(c)),vec3(.2126,.7152,.0722))/uE,exp2(${Ke}.))); } o=pack(s/36.); }`),oi=W({uGrid:null},`uniform sampler2D uGrid; ${ni}${ii} void main(){ float s=0.,n=0.; for(int j=0;j<${Et[1]};j++) for(int i=0;i<${Et[0]};i++){ vec2 p=(vec2(i,j)+.5)/vec2(${Et.map(e=>e+".").join(",")})*2.-1.; float k=exp(-1.5*dot(p,p)); s+=k*open(texelFetch(uGrid,ivec2(i,j),0)); n+=k; } o=pack(s/n); }`),Sa=W({uOne:null,uBit:0},`uniform sampler2D uOne; uniform int uBit; ${ii} void main(){ int q=int((open(texelFetch(uOne,ivec2(0),0))-(${Ke}.))/${Rt}.*${po}.+.5); if(((q>>uBit)&1)==0) discard; o=vec4(1.); }`),Bs=new Set,si=e=>{ai=e,fe=Math.min(Os(e),...[...Bs].map(t=>t.most))},bt=e=>{We=e},li=()=>2**We,Su=(e=null)=>{de=!0,xo=je,e!==null&&go.on&&bt(e)};function Is(e,t,o=!1){if(!o&&(je||!de&&!O.past(ti,$s)))return;ti=O.picture;let r=e.getContext(),n=(i,a)=>new Se(i,a,{depthBuffer:!1,minFilter:Ae,magFilter:Ae});if(La||=n(...Et),yt||=[n(1,1),n(1,1)],vo||=Array.from({length:Fa},()=>r.createQuery()),Aa.uniforms.uShot.value=t,Aa.uniforms.uE.value=se[4],ce(e,Aa,La),oi.uniforms.uGrid.value=La.texture,ce(e,oi,yt[0]),Sa.uniforms.uOne.value=yt[0].texture,o||go.exact){let i=new Uint8Array(4);e.readRenderTargetPixels(yt[0],0,0,1,1,i),si(Ke+Rt*Math.round((i[0]*256+i[1])/65535*po)/po),!o&&(de||ri)&&(de=!1,bt(fe));return}for(let i=0;i<Fa;i++)Sa.uniforms.uBit.value=i,r.beginQuery(r.ANY_SAMPLES_PASSED,vo[i]),ce(e,Sa,yt[1]),r.endQuery(r.ANY_SAMPLES_PASSED);je=!0}function Fu(e,t=O.picture*1e3){let o=e.getContext(),r=Math.min(.1,(t-ei)/1e3);if(ei=t,je&&vo.every(n=>o.getQueryParameter(n,o.QUERY_RESULT_AVAILABLE))){if(je=!1,xo)return xo=!1,!0;if(si(Ke+Rt*vo.reduce((n,i,a)=>n+(o.getQueryParameter(i,o.QUERY_RESULT)?2**a:0),0)/po),(de||ri)&&(de=!1,Math.abs(fe-We)>Ma))return bt(fe),!0}return de||ai===null||Math.abs(fe-We)<=Ma?!1:(bt(_s(We,fe,r)),!0)}function Mu(e,t){Is(e,t,!0),de=!1,xo=je;let o=Math.abs(fe-We)>Ma;return o&&bt(fe),o}var Ns=.0142,Us=34,Gs=14e3,yo=.225,Vs=2.6,Eo=1.44/2**3.5,Ws=Gs/Us**2,Tt=7,Ha=.75,wo=12.8,js=e=>{let t=Math.max(0,1-(e/Tt)**2);return wo/(1+wo*e**(1/yo))*t*t},Ks=Array.from({length:400},(e,t)=>(t+.5)/400*Tt).reduce((e,t)=>e+js(t)*2*Math.PI*t*Tt/400,0).toFixed(2),ka={veil:.085,streak:3e-4,needles:.065},ui=Math.PI/180,Ys=12,ci=.012,Xs=2.5;var zt=new Set,fi=new $(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),di=new $(new Uint16Array([0,1,2,0,2,3]),1),Zs=(e,t)=>`uniform sampler2D uDots; uniform vec4 uRun,uCd,uRed; /* uRun: s, m the drawn decks lie over the lanes, x and z of what the live traffic is made round; uCd: beside the beam, in the beam, tail, brake; uRed: the red, and how steeply the beam ends upwards */
  vec4 dotAt(float i){ int n=int(i); return texelFetch(uDots,ivec2(n&${Ye-1},n>>${Math.log2(Ye)}),0); }
  bool flows(out vec4 at,out vec4 way,out vec4 tone){ float p=sin(aAt.z*${e.toFixed(7)}+uRun.x*${t.toFixed(7)}),s=mod(aAt.z+aWay.x*uRun.x+aWay.y*p,aAt.y),h=dotAt(aAt.x).w,i=floor(s/h); vec3 a=dotAt(aAt.x+i).xyz,b=dotAt(aAt.x+i+1.).xyz; at=vec4(mix(a,b,s/h-i)+vec3(0.,uRun.y+.7,0.),0.);
    vec3 to=uEye-at.xyz; float d=length(to),c=dot(to,normalize(b-a))/d,there=smoothstep(aWay.w-60.,aWay.w-10.,distance(at.xz,uRun.zw))*min(1.,min(s,aAt.y-s)/30.); if(there<=0.) return false;
    bool comes=c>0.; float cd=comes?(uCd.x+uCd.y*pow(c,12.)/(1.+pow(max(0.,to.y/d)/uRed.w,2.)))*min(1.,4.*c):(uCd.z+uCd.w*smoothstep(-.15,.15,p+aWay.z))*min(1.,-2.*c); way=vec4(to/d,0.); tone=vec4(comes?aTone.rgb:uRed.rgb,cd*there*aTone.w); return true; }`,Ye=1024,Ou=2**(.5/yo),Qs=(e,t="")=>`precision highp float; precision highp sampler2D; in vec3 position; in vec4 aAt,aWay,aTone; ${e}
  uniform mat4 uSees,uMove; uniform vec3 uEye; uniform vec2 uBlur,uKm; uniform float uOpen,uUnit,uFocus; uniform vec3 uLook;
  out vec2 v,vAt; flat out vec2 vGo; flat out vec4 vTone; flat out vec4 vSize; flat out vec4 vGlow; flat out vec3 vFlaw;
  float dice(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float slow(vec2 p){ vec2 i=floor(p),f=p-i; f*=f*(3.-2.*f); return mix(mix(dice(i),dice(i+vec2(1.,0.)),f.x),mix(dice(i+vec2(0.,1.)),dice(i+vec2(1.)),f.x),f.y); }
  ${t}
  void main(){ v=vec2(0.); gl_Position=vec4(2.,2.,2.,1.); vec4 At=aAt,Way=aWay,Tone=aTone; ${t&&"if(!flows(At,Way,Tone)) return;"} vec4 p=uSees*vec4(At.xyz,1.); float z=-p.z; if(z<uLens.z||At.w<uKm.x||At.w>uKm.y) return; ${t&&"if(abs(p.x)>.55*uLens.x*z||abs(p.y)>.55*uLens.y*z) return; /* so far off it is a small thing: beside the picture it is out of it */"}
    vec3 to=uEye-At.xyz; float d=length(to),c=dot(to/d,Way.xyz); bool wall=Way.w>0.; vec3 along=wall?normalize(vec3(Way.z,1e-6,-Way.x)):vec3(0.); float ca=dot(to/d,along),sine=sqrt(max(0.,1.-ca*ca)),share=wall?(${.25}+${.75}*max(0.,c))*(${.1.toFixed(4)}+${at.toFixed(4)}*sine):smoothstep(.05,.6,c); /* from the side a lens shows nothing */ if(share<=0.) return; if(!wall) share*=exp(-d*${(3.912/Ko).toExponential(4)}); /* the air on the way */
    float open=uOpen*uUnit/${Eo.toFixed(6)},core=.5*${Ns}*pow(Tone.w*share/(d*d)*open/${Ws.toFixed(4)},${yo})*uFocus,k=min(1.,core*core/${(Ha*Ha).toFixed(4)}),wide=wall?.5*${Vs.toFixed(1)}/z*uFocus:0.; core=max(core,${Ha}); float lit=Tone.w*share/(d*d)*uOpen*uUnit; k*=min(1.,lit*uFocus*uFocus/(${Ks}*core*core*k)); /* no more than came in */
    float own=wall?0.:.5*max(0.,-Way.w)/z*uFocus,far1=max(1.,.7*own); { float a=core*core/(core*core+own*own); k*=a*a; core/=sqrt(a); own=sqrt(a); } /* a lamp larger than its disc; own from here on: how much of a point it is */
    lit/=1.+lit/${Xs.toFixed(1)}; float deg=uFocus*${ui.toFixed(6)},most=uLook.x*5.*lit,R=wall?0.:deg*min(${Ys.toFixed(1)},sqrt(most/${ci})); /* px: how far the veil goes */
    float kw=min(1.,wide*wide/4.)*open; if(k<.004&&kw<.004&&R<1.) return; vec2 at=(p.xy/z/uLens.xy+.5)*uPx.xy;
    // seen: five places along the fitting, spread by a pixel, or over the face of a lamp near by, that somebody walks past. A wall that runs along with the look is one pixel further in nearer by as much as that pixel covers of it
    float slack=wall?.4+z*min(.5,1.5/(uFocus*max(sine,1e-3))):.4+z*.004,seen=0.; vec3 l=mat3(uSees)*along*Way.w;
    for(int i=0;i<5;i++){ vec3 q=p.xyz+l*float(i-2)*.45; vec2 u=(q.xy/max(-q.z,uLens.z)/uLens.xy+.5)*uPx.xy+far1*(i==0?vec2(1.,0.):i==1?vec2(0.,1.):i==3?vec2(0.,-1.):i==4?vec2(-1.,0.):vec2(0.)); if(far(texelFetch(uDepth,clamp(ivec2(u),ivec2(0),ivec2(uPx.xy)-1),0).r)>-q.z-slack) seen+=.2; }
    if(seen<=0.) return;
    vec2 go=vec2(0.); if(wall&&uBlur.x>0.){ vec4 was=uMove*vec4(p.xyz,1.); if(was.w>0.){ go=(at-(was.xy/was.w*.5+.5)*uPx.xy)*uBlur.x; float n=length(go); go*=min(1.,uBlur.y/max(n,1e-3)); } } // drawn out like all that goes by (post.js); a lamp on another train goes its own way and stays round
    R=max(R,max(core*${Tt.toFixed(1)},wide)); float n=length(go); vec2 e=n>.01?go/n:vec2(1.,0.),s=position.xy*vec2((wall?1.:1.5)*R+.5*n,R); vec2 on=at/(uPx.y*.11); vFlaw=vec3(slow(on),slow(on+19.7),slow(on+47.3)); float few=smoothstep(.25,1.,most/${ci}); /* a weak or a far lamp has its rim and nothing else */ vGlow=wall||few<=0.?vec4(0.,1.,0.,0.):few*vec4(most,R/few,uLook.y*lit*uFocus*uFocus*own,uLook.z*lit*5.*own); vAt=e*s.x+vec2(-e.y,e.x)*s.y; vGo=go; vSize=vec4(core,wide,k/(1.+.64*n/core),kw/(1.+.64*n/max(wide,.01))); vTone=vec4(Tone.rgb,seen);
    gl_Position=vec4((at+vAt)*uPx.zw*2.-1.,0.,1.); }`,Js=`${lt} in vec2 vAt; /* v of the passes is not used */ flat in vec2 vGo; flat in vec4 vTone; flat in vec4 vSize; flat in vec4 vGlow; flat in vec3 vFlaw; uniform float uFocus;
  float dice1(float n){ return fract(sin(n*12.9898)*43758.5453); }
  void main(){ float n=dot(vGo,vGo); vec2 q=vAt-(n>1e-4?vGo*clamp(dot(vAt,vGo)/n,-.5,.5):vec2(0.)); float r=length(q),a=r/vSize.x,b=a/${Tt.toFixed(1)},w=vSize.y>0.?r/vSize.y:1.,rim=max(0.,1.-b*b),edge=max(0.,1.-w);
    float light=vSize.z*${wo.toFixed(1)}/(1.+${wo.toFixed(1)}*pow(a,${(1/yo).toFixed(3)}))*rim*rim+vSize.w*(.75*exp(-40.*w*w)+.3*exp(-7.*w*w))*edge*edge;
    if(vGlow.x>0.){ float deg=uFocus*${ui.toFixed(6)},t=r/deg,R=vGlow.y,win=max(0.,1.-r*r/(R*R)),o1=vSize.x/deg; light+=vGlow.x/(t*t+1.+o1*o1)*win*win;
      float x=abs(q.x)/deg,broad=max(.8,.45*vSize.x),y=q.y/max(.8,.45*vSize.x/(1.+1.2*x)),end=max(0.,1.-abs(q.x)/(1.5*R)); light+=vGlow.z*(.5+vFlaw.x)/(broad*deg*3.)*exp(-y*y)/(1.+2.2*x*x)*end*end; /* left and right, tapering */
      float u=(atan(q.y,q.x)/6.2831853+.5+.03*vFlaw.y)*17.,i=floor(u),off=(u-i-.3-.4*dice1(i+3.))*6.2831853/17.*r,h=mix(dice1(i),dice1(i+41.),vFlaw.z),fine=max(.8,.1*vSize.x); /* a needle in each of 17 sectors, most of them faint */
      light+=vGlow.w*h*h*h*exp(-off*off/(fine*fine))*.8/fine/(.25+t*t)*max(0.,1.-r/(.9*(.35+.65*h)*R)); }
    if(light<=.0008) discard; vec3 c=encode(filmOf(vTone.rgb*light*vTone.a)); /* channel by channel: the middle of a red lamp burns out towards orange, as on film */
    o=vec4(max(vec3(0.),c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.),1.); }`,hi=e=>{e.setIndex(null),e.deleteAttribute("position"),e.dispose()};function _u(e=[],{most:t=e.length}={}){let o=()=>new Mo(new Float32Array(4*Math.max(1,t)),4),r=o(),n=o(),i=o(),a=new Dt;a.setIndex(di),a.setAttribute("position",fi),a.setAttribute("aAt",r),a.setAttribute("aWay",n),a.setAttribute("aTone",i);let l={geometry:a,visible:!0,unit:Eo,km:new M(-1e9,1e9),range(s,u){l.km.set(s,u)},put(s){let u=Math.min(s.length,t);for(let c=0;c<u;c++){let{at:m,to:f,cd:d,colour:h,spread:p,half:g=0,size:R=0,km:T=0}=s[c];r.setXYZW(c,m[0],m[1],m[2],T),n.setXYZW(c,f[0],f[1],f[2],p==="tube"?Math.max(g,.01):-R),i.setXYZW(c,h[0],h[1],h[2],d)}a.instanceCount=u;for(let c of[r,n,i])c.clearUpdateRanges(),c.addUpdateRange(0,4*u),c.needsUpdate=u>0},dispose(){zt.delete(l),hi(a)}};if(!e.length)for(let s of[r,n,i])s.setUsage(Ao);return l.put(e),zt.add(l),l}function $u({dots:e,cars:t,waves:o,beats:r,cd:n,red:i}){let a=t.length,l=new Float32Array(4*a),s=new Float32Array(4*a),u=new Float32Array(4*a),c=new Dt,m=new Float32Array(4*Ye*Math.max(1,Math.ceil(e.length/4/Ye)));m.set(e),t.forEach((h,p)=>{l.set([h.first,h.len,h.at,0],4*p),s.set([h.v,h.wave,h.brakes,h.from],4*p),u.set([...h.colour,h.lamps],4*p)}),c.setIndex(di),c.setAttribute("position",fi);for(let[h,p]of[["aAt",l],["aWay",s],["aTone",u]])c.setAttribute(h,new Mo(p,4));c.instanceCount=a;let f=new q(m,Ye,m.length/4/Ye,Y,pe);f.needsUpdate=!0;let d={geometry:c,visible:!0,unit:Eo,km:new M(-1e9,1e9),flow:{uDots:f,uRun:new v(0,0,0,0),uCd:new v(n.side,n.beam,n.tail,n.brake),uRed:new v(...i,n.rise),waves:o,beats:r},run(h,p,g,R){d.flow.uRun.set(h,p,g,R)},dispose(){zt.delete(d),hi(c),f.dispose()}};return zt.add(d),d}function Bu(e,t,o){let r={uDepth:null,uLens:t,uPx:o,uSees:new re,uMove:new re,uEye:new w,uBlur:new M,uKm:new M,uOpen:1,uUnit:Eo,uFocus:1,uLook:new w},n=(m,f)=>W({...r,...m},Js,{transparent:!0,blending:Le,blendEquation:At,blendSrc:me,blendDst:$a,vertexShader:Qs(e,f)}),i=n(),a=i.uniforms,l=new ge(new Dt,i),s=new Fe,u=null,c=m=>{if(!u){u=n({uDots:null,uRun:null,uCd:null,uRed:null},Zs(m.waves,m.beats));for(let f in r)u.uniforms[f]=a[f]}for(let f of["uDots","uRun","uCd","uRed"])u.uniforms[f].value=m[f];return u.defines!==i.defines&&(u.defines=i.defines,u.needsUpdate=!0),u};return l.frustumCulled=!1,s.add(l),s.matrixWorldAutoUpdate=!1,{material:i,flows:c,draw(m,f,d,h){let p=0;for(let g of zt)!g.visible||!g.geometry.instanceCount||(p++||(a.uSees.value.copy(f.matrixWorldInverse),a.uEye.value.setFromMatrixPosition(f.matrixWorld),a.uMove.value.copy(d),a.uBlur.value.copy(h),a.uOpen.value=li(),a.uLook.value.set(ka.veil,ka.streak,ka.needles),a.uFocus.value=o.y*f.projectionMatrix.elements[5]/2),l.geometry=g.geometry,a.uUnit.value=g.unit,a.uKm.value.copy(g.km),l.material=g.flow?c(g.flow):i,l.material.uniformsNeedUpdate=!0,m.render(s,mo));return p}}}export{dr as a,Rc as b,Oc as c,z as d,Hc as e,C as f,Ko as g,Yo as h,Q as i,N as j,se as k,lt as l,Cc as m,Jt as n,Dc as o,eo as p,ro as q,tu as r,hu as s,$n as t,mu as u,ps as v,pu as w,vu as x,oe as y,jn as z,bs as A,Tn as B,zn as C,zs as D,xu as E,ee as F,gu as G,mo as H,ce as I,Hn as J,W as K,Cs as L,wu as M,yu as N,Eu as O,bu as P,Ru as Q,go as R,ri as S,li as T,Su as U,Is as V,Fu as W,Mu as X,Ou as Y,_u as Z,$u as _,Bu as $};
