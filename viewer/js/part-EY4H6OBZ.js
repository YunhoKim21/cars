import{A as E,B as f,D as h,F as m,eh as c,t as S,v as u}from"./part-LBC2TK5V.js";var g={ground:1,water:5,glass:6,onGlass:7,spray:8,light:9},l=[.6,.8],A=e=>e.material?.userData.layer??e.renderOrder,T=(e,t)=>e.groupOrder-t.groupOrder||A(e)-A(t)||t.z-e.z||e.id-t.id,M=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};var p=.1,x=[.1,.35],R=e=>p+(1-p)*M(...x,e),a=e=>e.toFixed(3),F=`float hazeOf(float r) { return mix(${a(p)},1.,smoothstep(${a(x[0])},${a(x[1])},r)); }
`;c.opaque_fragment=`#if defined( GLASS ) && GLASS == 1 && defined( STANDARD )
 outgoingLight-=totalDiffuse*(1.-diffuseColor.a*GLASS_HAZE);
#endif
#if defined( GLASS ) && GLASS == 1 && !defined( STANDARD )
 outgoingLight*=diffuseColor.a*GLASS_HAZE;
#endif
`+c.opaque_fragment;var L=e=>`{ float T=clamp(1.-gl_FragColor.a,0.,1.),share=sqrt(T);${e}
 share=mix(share,1.,smoothstep(${a(l[0])},${a(l[1])},T)); vec3 o=min(gl_FragColor.rgb,1.); gl_FragColor.a=1.-share*(1.-mix(dot(o,vec3(1./3.)),max(o.r,max(o.g,o.b)),GLASS_HAZE)); }`,H=e=>`{ vec3 own=rods(${e}); float T=clamp(1.-gl_FragColor.a,0.,1.),g=GLASS_BEHIND,b=g*mix(T,1.,smoothstep(${a(l[0])},${a(l[1])},T)); own*=max(0.,1.-(b-T*g)/max(dot(own,vec3(1./3.)),1e-5)); vec3 k=stored(vec3(b)); gl_FragColor.rgb=(stored(b+own)-k)/(1.-k); }`,_=L("");c.premultiplied_alpha_fragment+=`
#if defined( GLASS ) && ! defined( GLASS_CLEAR )
 ${L(`
 #if defined( GLASS_ROOM ) && defined( FINISH )
   float lit=GLASS_ROOM*exposed(); if(lit>0.) share=encode(keepOf(vec3(T*lit))).x/max(encode(keepOf(vec3(lit))).x,1e-4);
 #endif`)}
#endif
`;function G(e,{through:t=1-e.opacity,own:n=!1,room:o=null,on:r=!1,behind:i="OUTDOORS",haze:s=a(R(e.roughness??0)),clear:d=t>=l[1]&&!o}={}){if(!(t>=0&&t<=1))throw Error("glass: through "+t);return Object.assign(e,{transparent:!0,opacity:1-t,depthWrite:!1,forceSinglePass:!0,premultipliedAlpha:!1,blending:S,blendEquation:u,blendSrc:f,blendDst:d?h:m,blendSrcAlpha:E,blendDstAlpha:f}),e.defines={...e.defines,GLASS:n?2:1,GLASS_HAZE:s,GLASS_BEHIND:i,...d&&{GLASS_CLEAR:""},...o&&{GLASS_ROOM:`(.35*(${o}))`}},e.userData.layer=r?g.onGlass:g.glass,e}var O=1080/Math.tan(Math.PI/8),D={camera:null},b=(e,t)=>2/(Math.abs(e.projectionMatrix.elements[5])*Math.max(1,t)),y=(e,t,n)=>b(e,Math.min(1080,t))*O*.5*n;function w(e,t,n){return t>0&&Array.isArray(e)&&e.length===n.length&&e.every((r,i)=>Number.isFinite(r)&&r>0&&(!i||r<e[i-1]))?e.map(r=>t*O/(2*1080*r)):n}function $(e){return e.map((t,n)=>{let o=Math.min(.12*t,(t-(e[n-1]??0))/2,((e[n+1]??1/0)-t)/2);return[t-o,t+o]})}function k(e,t,n){let o=0;for(;o<e.length&&t>=e[o][1];)o++;if(n.index=o,n.blend=0,o<e.length&&t>e[o][0]){let[r,i]=e[o],s=(t-r)/(i-r);n.blend=s*s*(3-2*s)}return n}var q=`
  bool keepLevel(float t, float incoming){
    float q=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    return incoming>.5 ? q<t : q>=t;
  }`;var N=e=>e<60;var I=`
vec3 openDiffuse(float o,vec3 c){ vec3 a=2.0404*c-.3324,b=-4.7951*c+.6417,k=2.7552*c+.6903; return max(vec3(o),((o*a+b)*o+k)*o); }
float openMirror(float o,float nv,float rough){ return saturate(pow(nv+o,exp2(-16.*rough-1.))-1.+o); }
`;export{g as a,l as b,T as c,R as d,F as e,H as f,G as g,I as h,D as i,b as j,y as k,w as l,$ as m,k as n,q as o,N as p};
