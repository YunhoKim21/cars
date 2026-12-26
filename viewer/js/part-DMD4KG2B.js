import{A as h,B as f,D as m,F as u,eh as c,t as S,v as E}from"./part-LBC2TK5V.js";var A={ground:1,water:5,glass:6,onGlass:7,spray:8,light:9},l=[.6,.8],g=e=>e.material?.userData.layer??e.renderOrder,F=(e,t)=>e.groupOrder-t.groupOrder||g(e)-g(t)||t.z-e.z||e.id-t.id,R=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};var p=.1,d=[.1,.35],M=e=>p+(1-p)*R(...d,e),a=e=>e.toFixed(3),H=`float hazeOf(float r) { return mix(${a(p)},1.,smoothstep(${a(d[0])},${a(d[1])},r)); }
`;c.opaque_fragment=`#if defined( GLASS ) && GLASS == 1 && defined( STANDARD )
 outgoingLight-=totalDiffuse*(1.-diffuseColor.a*GLASS_HAZE);
#endif
#if defined( GLASS ) && GLASS == 1 && !defined( STANDARD )
 outgoingLight*=diffuseColor.a*GLASS_HAZE;
#endif
`+c.opaque_fragment;var L=e=>`{ float T=clamp(1.-gl_FragColor.a,0.,1.),share=sqrt(T);${e}
 share=mix(share,1.,smoothstep(${a(l[0])},${a(l[1])},T)); vec3 o=min(gl_FragColor.rgb,1.); gl_FragColor.a=1.-share*(1.-mix(dot(o,vec3(1./3.)),max(o.r,max(o.g,o.b)),GLASS_HAZE)); }`,_=e=>`{ vec3 own=rods(${e}); float T=clamp(1.-gl_FragColor.a,0.,1.),g=GLASS_BEHIND,b=g*mix(T,1.,smoothstep(${a(l[0])},${a(l[1])},T)); own*=max(0.,1.-(b-T*g)/max(dot(own,vec3(1./3.)),1e-5)); vec3 k=stored(vec3(b)); gl_FragColor.rgb=(stored(b+own)-k)/(1.-k); }`,G=L("");c.premultiplied_alpha_fragment+=`
#if defined( GLASS ) && ! defined( GLASS_CLEAR )
 ${L(`
 #if defined( GLASS_ROOM ) && defined( FINISH )
   float lit=GLASS_ROOM*exposed(); if(lit>0.) share=encode(keepOf(vec3(T*lit))).x/max(encode(keepOf(vec3(lit))).x,1e-4);
 #endif`)}
#endif
`;function v(e,{through:t=1-e.opacity,own:o=!1,room:n=null,on:r=!1,behind:i="OUTDOORS",haze:s=a(M(e.roughness??0)),clear:x=t>=l[1]&&!n}={}){if(!(t>=0&&t<=1))throw Error("glass: through "+t);return Object.assign(e,{transparent:!0,opacity:1-t,depthWrite:!1,forceSinglePass:!0,premultipliedAlpha:!1,blending:S,blendEquation:E,blendSrc:f,blendDst:x?m:u,blendSrcAlpha:h,blendDstAlpha:f}),e.defines={...e.defines,GLASS:o?2:1,GLASS_HAZE:s,GLASS_BEHIND:i,...x&&{GLASS_CLEAR:""},...n&&{GLASS_ROOM:`(.35*(${n}))`}},e.userData.layer=r?A.onGlass:A.glass,e}var O=1080/Math.tan(Math.PI/8),y={camera:null},T=(e,t)=>2/(Math.abs(e.projectionMatrix.elements[5])*Math.max(1,t)),D=(e,t,o)=>T(e,Math.min(1080,t))*O*.5*o;function w(e,t,o){return t>0&&Array.isArray(e)&&e.length===o.length&&e.every((r,i)=>Number.isFinite(r)&&r>0&&(!i||r<e[i-1]))?e.map(r=>t*O/(2*1080*r)):o}function $(e){return e.map((t,o)=>{let n=Math.min(.12*t,(t-(e[o-1]??0))/2,((e[o+1]??1/0)-t)/2);return[t-n,t+n]})}function q(e,t,o){let n=0;for(;n<e.length&&t>=e[n][1];)n++;if(o.index=n,o.blend=0,n<e.length&&t>e[n][0]){let[r,i]=e[n],s=(t-r)/(i-r);o.blend=s*s*(3-2*s)}return o}var k=`
  bool keepLevel(float t, float incoming){
    float q=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    return incoming>.5 ? q<t : q>=t;
  }`;var z=e=>e<60;export{A as a,l as b,F as c,H as d,_ as e,v as f,y as g,T as h,D as i,w as j,$ as k,q as l,k as m,z as n};
