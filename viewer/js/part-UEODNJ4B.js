import{f as he,m as me}from"./part-DMD4KG2B.js";import{Aa as ie,Pa as le,eh as ue,gd as se,n as oe,nd as H,oa as ae,pf as fe,qd as ce,va as re,ya as ne}from"./part-LBC2TK5V.js";var de=(e,n)=>2*Math.round(64*e)+Math.min(.999,Math.max(0,n*.5+.5));var ve=`
#ifdef USE_INSTANCING
  if(extra.y>1.5) { mat3 m=mat3(modelMatrix)*mat3(instanceMatrix); vLabel=vec4(normalize(m*vec3(1.,0.,0.)),(m*vec3(0.,position.yz)).y*length(puv)/max(length(position.yz),1e-4)); vPaint.w=.33*(1.+vLabel.w); } /* a wheel bears no plate: there its axle stands, outwards, in the world, and how high over it the point is, in radii */
#endif
`,pe=`
#ifdef USE_INSTANCING
  if(abs(look.x-${16 .toFixed(1)})<.5&&instanceStyle.y<.004) transformed=vec3(0.);
#endif
`,xe=`
bool onWheel=false; float wheelRough=.8,wheelMetal=0.,wheelDeep=0.,wheelThere=1.,wheelHouse=1.; // wheelHouse: what the arch leaves of the light: the tread and the inner side sit in it, the face and what one sees through it hardly (rays on two cars: .45 of the light on the tread below, .1 from the axle up, .8 to .95 on the face)
const float SKIN_ROWS=1./2048.,TREAD_AT=160.;
/** rows: from, how many; at: x round (turns of the picture), y 0..1 down the part; the two rows of the picture (height, tone) in one go. smear: the turning takes the mean along the way round */
vec2 skin(vec2 at,vec2 dx,vec2 dy,float from,float rows,float smear){
  vec2 k=vec2(1.,rows*SKIN_ROWS); dx*=k; dy*=k; float x=fract(at.x),y=clamp(at.y*rows,.6,rows-.6); dx.x+=smear*.12;
  return vec2(textureGrad(uGlyph,vec2(x,(from+y)*SKIN_ROWS),dx,dy).b,textureGrad(uGlyph,vec2(x,(264.+from+y)*SKIN_ROWS),dx,dy).b)*255.-128.; }
void wheel(float role,inout vec3 colour,float px){
  vec2 q=vPuv; float r=length(q),k=floor(vExtra.y*.5),h=k/64.,across=(vExtra.y-2.*k)*2.-1.,smear=vOpt.y; onWheel=true; wheelHouse=mix(mix(.48,.12,smoothstep(-.7,.15,vLabel.w)),.9,r<h?smoothstep(-.9,-.3,across):smoothstep(.70,.90,across));
  vec2 dx=dFdx(q),dy=dFdy(q),turn=vec2(q.y,-q.x)/max(r*r,1e-3)*.3183; /* a step in q as a share of half the way round */ float tx=dFdx(across),ty=dFdy(across);
  if(role==8.||role==9.&&r>h){ // the tyre
    float s=clamp((r-h)/(1.-h),0.,1.),u=atan(-q.y,q.x)*.3183*(across<0.?-1.:1.),on=smoothstep(.74,.86,abs(across)); /* 1 on the sidewall, 0 on the tread */
    vec2 ax=vec2(-dot(dx,turn),0.),ay=vec2(-dot(dy,turn),0.); float sx=dot(dx,q)/r/(1.-h),sy=dot(dy,q)/r/(1.-h);
    vec2 side=skin(vec2(u,1.-s),vec2(ax.x,-sx),vec2(ay.x,-sy),0.,TREAD_AT,smear),tread=skin(vec2(u,across*.6+.5),vec2(ax.x,tx*.6),vec2(ay.x,ty*.6),TREAD_AT,96.,smear),both=mix(tread,side,on);
    float dust=max(1.-on,smoothstep(.55,1.,s)*.45)+.16*(1.-smoothstep(0.,.2,s)); labelRise=both.x/16.*(1.-smoothstep(.7,2.2,px*1e3))*(1.-smear);
    colour=mix(vec3(.034,.034,.035),vec3(.074,.069,.062),dust)*max(.12,1.+both.y/128.)/max(vColor.rgb,vec3(.004)); /* the colour of the vertex comes on top of it (color_fragment) and is that of rubber already: a tyre was rubber times rubber, .002, a black hole */ wheelRough=.88; wheelMetal=0.; wheelDeep=(1.-across)*.5; return; }
  if(role==${16 .toFixed(1)}){ wheelThere=smear; wheelDeep=.1; wheelMetal=vLook.w; wheelRough=vLook.z; return; }
  // the rim, its bolts and what lies behind it
  wheelDeep=clamp((1.-across)*.5,0.,1.); float brake=max(smoothstep(.80*h,.97*h,r)*.55,1.-smoothstep(.0,.34*h,r))*smoothstep(.02,.2,wheelDeep);
  float metal=vLook.w; colour=mix(colour,vec3(.10,.085,.07),.42*brake); wheelMetal=metal*(1.-.5*brake);
  wheelRough=mix(vLook.z,max(vLook.z,.62),brake); }
`,ge=`
vec3 wheelMirrors(vec3 r,float rough){ float a=dot(r,vLabel.xyz),out_=a/sqrt(max(1.-a*a,.01)),need=(.03+.2*wheelDeep)/.25,sees=smoothstep(need-.35,need+.35,out_); return coatedEnvironment(r,min(1.,rough*1.35))*mix(.10,1.,sees); }
`;function Xe(e,{tyre:n}){let a=e.attributes.position,i=e.attributes.look,t=e.attributes.puv,p=e.attributes.extra,s=a.count,f=0,u=0,l=0,m=!1;for(let o=0;o<s;o++)f=Math.max(f,Math.hypot(a.getY(o),a.getZ(o))),u=Math.max(u,Math.abs(a.getX(o))),i.getX(o)===n&&(m=!0);if(m)for(let o=0;o<s;o++)i.getX(o)!==n&&(l=Math.max(l,Math.hypot(a.getY(o),a.getZ(o))/f));l>.45&&l<.85||(l=.7);for(let o=0;o<s;o++)t.setXY(o,a.getY(o)/f,a.getZ(o)/f),p.setY(o,de(l,a.getX(o)/u));return l}var D=9,G=180,O=28,Te=.035;function qe(e,{tyre:n,rim:a}){let i=e.attributes,t=i.position,p=i.look,s=i.color,f=e.index,u=t.count,l=0,m=0;for(let r=0;r<u;r++)l=Math.max(l,Math.hypot(t.getY(r),t.getZ(r))),m=Math.max(m,Math.abs(t.getX(r)));let o=.05*l,h=a*l*.97,c=Array.from({length:D*G},()=>null),b=(h-o)/(D-1);for(let r=0;r<f.count;r+=3){let g=[0,1,2].map(y=>f.getX(r+y));if(p.getX(g[0])===n)continue;let[v,z,L]=g.map(y=>[t.getX(y),t.getY(y),t.getZ(y)]),M=Math.max(...[[v,z],[z,L],[L,v]].map(([y,C])=>Math.hypot(y[1]-C[1],y[2]-C[2]))),_=Math.min(64,Math.ceil(M/(l*.018))),W=p.getY(g[0])>.5,F=W?[.4,.4,.41]:[0,1,2].map(y=>s.getComponent(g[0],y)),N=p.getW(g[0]),k=s.itemSize>3?(s.getW(g[0])+s.getW(g[1])+s.getW(g[2]))/3:1;for(let y=0;y<=_;y++)for(let C=0;C<=_-y;C++){let Le=_-y-C,Z=J=>(v[J]*y+z[J]*C+L[J]*Le)/_,Q=Z(1),ee=Z(2),_e=Math.hypot(Q,ee),K=Math.round((_e-o)/b);if(K<0||K>=D)continue;let j=K*G+Math.floor((Math.atan2(Q,ee)/(2*Math.PI)+1)*G)%G,te=Z(0);(!c[j]||te>c[j].x)&&(c[j]={x:te,tint:F,metal:N,open:k})}}let w=Array.from({length:D},(r,g)=>{let v=c.slice(g*G,(g+1)*G),z=Math.max(-m,...v.map(M=>M?.x??-m)),L={x:z+.0015,colour:[0,0,0],metal:0,share:0,open:0};for(let M of v){let _=M&&M.x>z-Te,W=(_?1:.22)/G;_&&(L.share+=1/G),M&&(M.tint.forEach((F,N)=>L.colour[N]+=F*W),_&&(L.metal+=M.metal/G),L.open+=M.open/G)}return L}),E={},T=D*O;for(let[r,g]of Object.entries(i)){let v=new Float32Array((u+T)*g.itemSize);v.set(g.array.subarray(0,u*g.itemSize)),E[r]=v}let A=(r,g,v)=>E[r]?.set(v,g*v.length);w.forEach((r,g)=>{let v=w[Math.max(0,g-1)],z=w[Math.min(D-1,g+1)],L=(z.x-v.x)/(b*(Math.min(D-1,g+1)-Math.max(0,g-1))),M=1/Math.hypot(1,L),_=o+b*g;for(let W=0;W<O;W++){let F=W/O*2*Math.PI,N=Math.sin(F),k=Math.cos(F),y=u+g*O+W;A("position",y,[r.x,N*_,k*_]),A("normal",y,[M,-L*M*N,-L*M*k]),A("color",y,s.itemSize>3?[...r.colour,r.open]:r.colour),A("look",y,[16,0,.45,r.metal*.8]),A("far",y,[...r.colour,0]),A("extra",y,[1,de(a,r.x/m)]),A("puv",y,[N*_/l,k*_/l])}});let I=Array.from(f.array);for(let r=0;r<D-1;r++)for(let g=0;g<O;g++){let v=u+r*O+g,z=u+r*O+(g+1)%O;I.push(v,v+O,z,z,v+O,z+O)}let d=e.clone();for(let r in E)d.setAttribute(r,new i[r].constructor(E[r],i[r].itemSize));return d.setIndex(I),d.userData.rows=w,d.computeBoundingSphere(),d}var x={tail:1,low:2,high:4,brake:8,left:16,right:32,reverse:64,day:128,red:262144,blue:524288,leftWorks:1048576,rightWorks:2097152},Ke=e=>{let n=0;for(let a in x)e[a]&&(n|=x[a]);return n},je=e=>e>0?x.tail|x.low:x.day,be=256,ye=8192,q=31,Je=e=>({turn:e&48?1-(e/be|0)%32/q:0,brake:e&8?1-(e/ye|0)%32/q:0}),Ne=.5;function Qe(e,n,a,i){let t=e.burning??={turn:0,brake:0,side:0,hush:0},p=n&48,s=n&8;p?(t.side=p,t.hush=Ne):t.hush-=a;let f=(l,m)=>l+((m?1:0)-l)*(1-Math.exp(-a/(m?.045:.075)));i?(t.turn=p?Math.min(1,t.turn+a/.17):0,t.brake=s?1:0):(t.turn=f(t.turn,p),t.brake=f(t.brake,s));let u=n&-57;return t.hush>0&&(u+=(t.side&16?x.leftWorks:0)+(t.side&32?x.rightWorks:0)),t.turn>.04&&(u+=t.side+be*Math.round(q*(1-t.turn))),t.brake>.04&&(u+=8+ye*Math.round(q*(1-t.brake))),u}var et=(e,n=0)=>{let a=(e*1.6+n)%1,i=a<.5,t=a%.5*2;return t<.3||t>.4&&t<.7?i?x.red:x.blue:0},tt=(e,n=0)=>(e*1.5+n)%1<.5,B=[1,.05,.03],$=[1,.36,.03],P=[1,.93,.82],Y=10,R=[-99,99,-99,99],X=.3,V=(e,n,a,i)=>[Y-1-n,Y-1-e,a,i],ot=[{role:7,bit:x.tail,side:0,zone:V(-1,99,X,9),colour:B,day:.35,night:2.2},{role:7,bit:x.brake,side:0,zone:V(-1,99,X,99),colour:B,day:2.6,night:5},{role:7,bit:x.reverse,side:0,zone:V(.6,1.02,-.5,X),colour:P,day:2,night:4},{role:6,bit:x.tail,side:0,zone:V(.2,99,-9,9),colour:P,day:0,night:6},{role:6,bit:x.low,side:0,zone:V(.2,.65,-9,9),colour:P,day:2.2,night:3},{role:6,bit:x.high,side:0,zone:V(.65,99,-9,9),colour:P,day:4,night:10},{role:-3,bit:x.tail,side:0,zone:R,colour:P,day:.25,night:1.6},{role:-4,bit:x.red,side:0,zone:R,colour:[1,.04,.03],day:9,night:12},{role:-5,bit:x.blue,side:0,zone:R,colour:[.05,.16,1],day:11,night:14},{role:-2,bit:x.reverse,side:0,zone:R,colour:P,day:2,night:4},...[[x.left,1],[x.right,-1]].flatMap(([e,n])=>[{role:7,bit:e,side:n,zone:V(-1,.6,-.5,X),colour:$,day:3,night:4},{role:6,bit:e,side:n,zone:V(-1,.2,-9,9),colour:$,day:3,night:4},{role:-1,bit:e,side:n,zone:R,colour:$,day:3,night:4}])],ke=x.day|x.tail|x.low,at=[...[[x.left,x.leftWorks,1],[x.right,x.rightWorks,-1]].flatMap(([e,n,a])=>[{role:-6,bit:ke,unless:e|n,side:a,zone:R,colour:P,day:3,night:1.8},{role:-6,bit:e,side:a,zone:R,colour:$,day:3,night:2.4},{role:-10,bit:e,side:a,zone:R,colour:$,day:3.3,night:2.5}]),{role:-7,bit:x.low,side:0,zone:R,colour:P,day:4.6,night:6},{role:-8,bit:x.high,side:0,zone:R,colour:P,day:6.6,night:9},{role:-9,bit:x.tail,side:0,zone:R,colour:B,day:.45,night:.55},{role:-9,bit:x.brake,side:0,zone:R,colour:B,day:3.7,night:4.2},{role:-10,bit:x.reverse,side:0,zone:R,colour:P,day:3.5,night:2.9},{role:-2,bit:x.reverse,side:0,zone:R,colour:P,day:3.5,night:2.9},...[[x.left,1],[x.right,-1]].map(([e,n])=>({role:-1,bit:e,side:n,zone:R,colour:$,day:3.3,night:2.5})),{role:-11,bit:x.tail,side:0,zone:R,colour:B,day:.1,night:.1}],Ce={};function rt(e,n){let a={};for(let i of["lamp","tail"]){let t=(e[i]||[]).filter(c=>Math.abs(c[0])>c[3]*.35&&(i!=="tail"||c[1]>(Ce[n]??0)));if(!t.length)continue;i==="lamp"&&Fe(t);let p=c=>{let b=t.map(T=>[c?T[1]:Math.abs(T[0]),T[2]]).sort((T,A)=>T[0]-A[0]),w=b.reduce((T,A)=>T+A[1],0),E=T=>{let A=0;for(let I of b)if((A+=I[1])>=T*w)return I[0];return b.at(-1)[0]};return[E(c?.1:.03),E(c?.9:.97)]},[s,f]=p(0),[u,l]=p(1),m=(l-u)*.12,o=a[i]={inner:s,outer:f+.01,low:u-m,high:l+m},h=(l-u)*.35;o.edge=Pe(t.filter(c=>c[1]>=u-h&&c[1]<=l+h),o,n),o.cover=Ie(t.filter(c=>c[1]>=u-h&&c[1]<=l+h),o,i==="lamp"?1:-1)}return a}function Ie(e,n,a){let p=new Map;for(let o of e){if(o.length<5)continue;let[h,c]=Ee(n,Math.abs(o[0]),o[1]),b=Y-h;if(b<0||b>1||c<0||c>1)continue;let w=Math.min(8,b*9|0)+9*Math.min(4,c*5|0),E=o[4]*a;p.get(w)?.[2]>=E||p.set(w,[b,c,E])}if(p.size<6)return[0,0,0,0,0,0];let s=6,f=Array.from({length:s},(o,h)=>Array.from({length:s+1},(c,b)=>h===b?h>2?.15:1e-4:0)),u=[...p.values()],l=u.reduce((o,h)=>o+h[2],0)/u.length;for(let[o,h,c]of u){let b=[1,o,h,o*o,h*h,o*h];for(let w=0;w<s;w++){for(let E=0;E<s;E++)f[w][E]+=b[w]*b[E];f[w][s]+=b[w]*(c-l)}}for(let o=0;o<s;o++){let h=o;for(let c=o+1;c<s;c++)Math.abs(f[c][o])>Math.abs(f[h][o])&&(h=c);[f[o],f[h]]=[f[h],f[o]];for(let c=0;c<s;c++)if(c!==o){let b=f[c][o]/f[o][o];for(let w=o;w<=s;w++)f[c][w]-=b*f[o][w]}}let m=f.map((o,h)=>o[s]/o[h]);return m[0]+=l,m}function Fe(e){let n=e.sort((t,p)=>t[1]-p[1]),a=[[]];for(let t of n){let p=a.at(-1);p.length&&t[1]-p.at(-1)[1]>.04?a.push([t]):p.push(t)}let i=a.sort((t,p)=>p.reduce((s,f)=>s+f[2],0)-t.reduce((s,f)=>s+f[2],0))[0].slice();e.length=0,e.push(...i)}var U=10,Oe=new Set([]);function Pe(e,n,a){let i=Array.from({length:U},()=>[]);for(let s of e){let f=(n.outer-Math.abs(s[0]))/Math.max(.05,n.outer-n.inner);f>=0&&f<=1&&i[Math.min(U-1,Math.floor(f*U))].push(s)}let t=i.map(s=>{if(!s.length)return null;let f=s.sort((m,o)=>m[1]-o[1]),u=f.reduce((m,o)=>m+o[2],0),l=m=>{let o=0;for(let h of f)if((o+=h[2])>=m*u)return h[1];return f.at(-1)[1]};return[l(.05),l(.95)]});if(Oe.has(a)){let s=t.flatMap((m,o)=>m?[o]:[]),f=s.length,u=s.reduce((m,o)=>m+o,0)/f,l=[0,1].map(m=>{let o=s.reduce((c,b)=>c+t[b][m],0)/f,h=s.reduce((c,b)=>c+(b-u)*(t[b][m]-o),0)/Math.max(1e-6,s.reduce((c,b)=>c+(b-u)**2,0));return c=>o+h*(c-u)});return t.map((m,o)=>[l[0](o),Math.max(l[0](o)+.04,l[1](o))])}let p=t.map((s,f)=>{if(s)return s;for(let u=1;u<U;u++)for(let l of[f-u,f+u])if(t[l])return t[l];return[n.low,n.high]});return p.map((s,f)=>[0,1].map(u=>{let l=m=>p[Math.max(0,Math.min(U-1,m))][u];return(l(f-1)+2*l(f)+l(f+1))/4}))}var we=(e,n)=>{if(!e.edge)return[e.low,e.high];let a=Math.max(0,Math.min(U-1,n*U-.5)),i=Math.min(U-2,Math.floor(a));return[0,1].map(t=>e.edge[i][t]+(e.edge[i+1][t]-e.edge[i][t])*(a-i))},nt=(e,n,a,i)=>{let t=e.cover,p=Math.max(0,Math.min(1,(e.outer-n)/Math.max(.05,e.outer-e.inner))),s=Math.max(0,Math.min(1,Ee(e,n,a)[1]));return t?t[0]+t[1]*p+t[2]*s+t[3]*p*p+t[4]*s*s+t[5]*p*s-i:1/0},it=(e,n,a)=>{let[i,t]=we(e,n);return[e.outer-n*(e.outer-e.inner),i+a*(t-i)]},Ee=(e,n,a)=>{let i=(e.outer-Math.abs(n))/Math.max(.05,e.outer-e.inner),[t,p]=we(e,i);return[(n<0?-1:1)*(Y-Math.min(Y-1,i)),(a-t)/Math.max(.03,p-t)]};var He=3,Ge=256,De=128;function st(e,n){let a=new ce(e,Ge,De,n);return a.format=le,a.type=ie,a.minFilter=ne,a.magFilter=re,a.wrapS=a.wrapT=ae,a.anisotropy=4,a.generateMipmaps=!0,a.needsUpdate=!0,a.onUpdate=()=>{a.image.data=null,a.onUpdate=null},a}function ze(e){let n=i=>new H(...i),a=i=>new se(...i);return{lensMap:{value:e.pictures},lensRole:{value:new H(...e.roles,e.runs?1:0,e.sunk)},lensSize:{value:e.size.map(n)},lensCover:{value:e.cover.flatMap(i=>[a(i.slice(0,3)),a(i.slice(3))])},lensShine:{value:e.shine.flatMap(i=>i.map(t=>n([t[0]*t[3],t[1]*t[3],t[2]*t[3],t[4]/Math.max(t[3],.001)])))}}}var Se=`varying vec4 vCarX; varying vec3 vCarY;
`,Me=`{ mat3 M=mat3(modelViewMatrix);
#ifdef USE_INSTANCING
  M=M*mat3(instanceMatrix);
#endif
  vCarX=vec4(normalize(M[0]),position.z); vCarY=normalize(M[1]); }`,Re=`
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
  vec2 near=vec2(u,v)+(own?vec2(-e.x/size.x,e.y/size.y)*clamp(depth-lensRole.w,-.12,.25)*n.z/max(dot(e,n),.25):go*.22),deep=vec2(u,v)+go; float layer=float(k*${He});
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
`;var Ve=`
vec3 coatedEnvironment(vec3 r,float rough,vec3 ground){ // what the surroundings give a glossy surface along the reflected ray r (world), blurred by roughness
  float az=atan(r.z,r.x),soft=.012+rough*.3;
  float rim=.04+.018*sin(az*3.+1.3)+.012*sin(az*7.+.4)+.007*sin(az*17.+2.1)+.004*sin(az*41.+.7)-max(litHigh-2.,0.)*.003; // trees and roofs along the horizon (from higher up they lie lower)
  vec3 sky=skyAt(normalize(vec3(r.x,max(r.y,.02),r.z)),rough*8.)*litOpen;
  vec3 band=mix(vec3(.085,.10,.07),vec3(.15,.155,.15),.5+.5*sin(az*11.+.9))*(.55+.6*litOpen)*(1.-.97*NIGHT);
  return mix(mix(ground,band,smoothstep(-.06-soft,0.,r.y)),sky,smoothstep(rim-soft,rim+soft,r.y)); }
vec3 coatedEnvironment(vec3 r,float rough){ return coatedEnvironment(r,rough,vec3(.075,.075,.07)*(.45+.7*litOpen)*(1.-.97*NIGHT)); }
`,Ue=`
vec3 streetSees(vec3 r,float rough,float up){
  const float AWAY=12.; float flat_=max(length(r.xz),1e-3),lean=r.y/flat_,tall=lean*AWAY,blur=AWAY*(.012+rough*rough*1.7),day=1.-.97*NIGHT;
  vec2 q=litWorld().xz+r.xz*(AWAY/flat_),grow=fwidth(q),w=vec2(dot(q,vec2(.23,.31)),dot(q,vec2(-.41,.19))); float px=max(max(grow.x,grow.y),blur),calm=1.-smoothstep(1.,3.5,px),soft=blur*(1.+min(lean*lean,4.))+2.5*(1.-calm);
  float a=sin(w.x)*sin(w.y*.77+1.3),b=sin(w.x*2.3+w.y*1.1),s=min(1.-litField.a,.93),c=1.-s*s,
    top=AWAY*max(s/sqrt(c)-dot(litField.xz*2.-1.,r.xz/flat_)*.5/max(c*c,.25),.09)*(1.+calm*(.37*a+.19*b)+.07*sin(q.x*2.1+q.y*.6)*sin(q.y*1.9-1.)*(1.-smoothstep(.3,1.2,px)));
  float d=max(up,0.)/max(-r.y,.02)*flat_,k=clamp(1.-d,0.,1.); vec3 road=LIT_GROUND*(.35+.65*litOpen)*(1.-.5*k*k)*day;
  vec3 band=LIT_GROUND*mix(vec3(.26,.31,.22)*(1.+.35*b*calm),vec3(.85,.84,.80),smoothstep(-.1,.7,calm*(b*.6+a*.5))*(1.-smoothstep(2.4-soft,3.+soft,tall)))*(.2+.8*litOpen)*day;
  vec3 sky=skyAt(normalize(vec3(r.x,max(r.y,.02),r.z)),rough*8.)*litOpen;
  return mix(mix(road,band,smoothstep(-.02*AWAY-soft,.012*AWAY+soft*.4,tall)),sky,smoothstep(top-soft,top+soft,tall)); }
`,$e=`
uniform vec4 surfaceRoles;
#ifdef SIGNALS
uniform vec4 signalWhere[SIGNALS]; // role, bits (any of them), side, bits of which none may be on
uniform vec4 signalZone[SIGNALS]; // from, to outwards in; from, to upwards
uniform vec4 signalDay[SIGNALS]; // light by day; w: how many times that by night
/** what a lamp gives off: bits, which are on; at, where in its cluster (x: side and distance from the outer end) */
vec3 signalling(float role,int bits,vec2 at){
  vec3 sum=vec3(0.); float side=sign(at.x),u=abs(at.x)-1.;
  for(int i=0;i<SIGNALS;++i){ vec4 w=signalWhere[i],z=signalZone[i],c=signalDay[i];
    if(w.x==role&&(bits&int(w.y))!=0&&(bits&int(w.w))==0&&(w.z==0.||w.z==side)&&u>=z.x&&u<z.y&&at.y>=z.z&&at.y<z.w) sum+=mix(max(c.rgb,vec3(0.)),abs(c.rgb)*c.w,NIGHT); }
  return sum; }
#endif
#ifdef OWN_LAMPS
uniform vec4 ownTone[OWN_LAMPS]; // light; how far it is lit
uniform vec4 ownFlow[OWN_LAMPS]; // w 1: it runs: its head, how soft, how long (0: it fills); w -1: a car of the street: how far each switch lights it, six bits each
vec3 ownLamp(int i,int bits,float at){
  vec4 c=ownTone[i],f=ownFlow[i]; float on=c.w;
  if(f.w<0.){ ivec4 a=(ivec4(int(f.x))>>ivec4(0,6,12,18))&63,b=(ivec4(int(f.y))>>ivec4(0,6,12,18))&63; float turn=1.-float((bits/256)%32)/31.,brake=1.-float((bits/8192)%32)/31.;
    vec4 p=vec4(a)*vec4(notEqual(ivec4(bits)&ivec4(128,1,2,4),ivec4(0))),q=vec4(b)*vec4(notEqual(ivec4(bits)&ivec4(8,64,16,32),ivec4(0)))*vec4(brake,1.,turn,turn); p=max(p,q); on=max(max(p.x,p.y),max(p.z,p.w))/63.; }
  else if(f.w>0.) on*=(1.-smoothstep(f.x-f.y,f.x,at))*(f.z>0.?smoothstep(f.x-f.z-f.y,f.x-f.z,at):1.);
  return c.rgb*on; }
#endif
#ifdef INSTANCE_MARKING
uniform sampler2D uGlyph;
uniform vec4 labelSize; // the label, a character's cell
uniform vec4 labelAtlas; // characters a row, a cell's share of the atlas, how far the characters stand out
uniform vec4 labelPaper[LABELS]; // the picture's place in the atlas: from, size
uniform vec4 labelInk[LABELS]; // colour, top of the bands
uniform vec4 labelBands[LABELS*3];
float labelRise=0.;
vec4 marking(vec2 uv,vec4 codes){
  int design=clamp(int(codes.w+.5),0,LABELS-1);
  vec2 dx=dFdx(uv),dy=dFdy(uv),at=uv*labelSize.xy;
  vec4 place=labelPaper[design],ink=labelInk[design];
  vec4 paper=textureGrad(uGlyph,place.xy+clamp(uv,0.,1.)*place.zw,dx*place.zw,dy*place.zw);
  vec3 colour=mix(paper.rgb/12.92,pow((paper.rgb+.055)/1.055,vec3(2.4)),step(.04045,paper.rgb));
  vec2 dmx=dx*labelSize.xy,dmy=dy*labelSize.xy;
  float px=max(sqrt(max(dot(dmx,dmx),dot(dmy,dmy))),1e-4),y=at.y-ink.w;
  if(y<0.||y>labelSize.w) return vec4(colour,paper.a);
  for(int i=0;i<3;++i){
    vec4 band=labelBands[design*3+i];
    float column=(at.x-band.x)/max(band.y,1e-3);
    if(band.y<=0.||column<0.||column>=max(1.,band.z)) continue;
    float g=band.w+(band.z==0.?codes[i]:mod(floor(codes[i]/pow(10.,band.z-1.-floor(column))+.001),10.));
    vec2 scale=labelAtlas.yz/labelSize.zw;
    vec2 cell=vec2(mod(g,labelAtlas.x),floor(g/labelAtlas.x)),pos=vec2(fract(column)*band.y,y)*scale;
    vec4 mark=textureGrad(uGlyph,cell*labelAtlas.yz+pos,dmx*scale,dmy*scale);
    float d=(mark.g*255.-128.)/16.;
    labelRise=smoothstep(-.8,.6,d)*labelAtlas.w*(1.-smoothstep(.6,1.6,px));
    return vec4(mix(colour,ink.rgb,mix(clamp(d/px+.5,0.,1.),mark.r,smoothstep(1.5,3.,px))),paper.a);
  }
  return vec4(colour,paper.a);
}
#endif
`,Be=`
void lampLevels(int bits,bool rear,float a,out vec4 l,out float run){ bool left=a>0.,turn=left?(bits&16)!=0:(bits&32)!=0; float t=1.-float((bits>>8)&31)/31.,b=1.-float((bits>>13)&31)/31.; run=lensRole.z>.5?t:1.; t=turn?(lensRole.z>.5?1.:t*t):0.;
  l=rear?vec4((bits&1)!=0?1.:0.,(bits&8)!=0?b*b:0.,t,(bits&64)!=0?1.:0.):vec4((bits&129)!=0?1.:0.,(bits&2)!=0?1.:0.,(bits&4)!=0?1.:0.,t); }
`,Ye=`
vec3 openDiffuse(float o,vec3 c){ vec3 a=2.0404*c-.3324,b=-4.7951*c+.6417,k=2.7552*c+.6903; return max(vec3(o),((o*a+b)*o+k)*o); }
float openMirror(float o,float nv,float rough){ return saturate(pow(nv+o,exp2(-16.*rough-1.))-1.+o); }
`,S=(e,n,a)=>{if(!e.includes(n))throw new Error("three.js shader changed: "+n);return e.replace(n,a)},Ae=".04*(1.+(1.-diffuseColor.a)*(1.-diffuseColor.a))";function dt({label:e,map:n=null,normalMap:a=null,glass:i=!1,through:t=0,film:p=1,shut:s=0,roles:f={},signals:u=[],marking:l,lens:m=null,seams:o=0,wheels:h=!1,own:c=null}){let{tint:b=-1,mask:w=-1,print:E=-1,far:T=1e6,pane:A=-1}=f;if(u.some(d=>!Number.isInteger(d.role)||!(d.bit>0)||d.zone.length!==4||!(d.night>=0)||!(d.day>=0))||![b,w,E,T,t].every(Number.isFinite))throw Error("Invalid surface roles");if(l&&(!l.designs.length||![...l.size,...l.cell,...l.share,l.columns].every(d=>d>0)||l.designs.some(d=>d.bands.length>3||d.bands.some(r=>!(r.width>0)||!Number.isInteger(r.digits)||r.digits<0))))throw Error("Invalid label layout");if(h&&(!l||i))throw Error("Wheels read the picture of the label");let I=new fe({color:16777215,roughness:.5,metalness:0,clearcoat:i?0:1,clearcoatRoughness:.05,vertexColors:!0,map:n,normalMap:a,side:oe});return I.name=e,I.customProgramCacheKey=()=>"coated-instance"+(l?"l"+l.designs.length:"")+(u.length&&!i?"s"+u.length:"")+(n?"m":"")+(a?"n":"")+(i?"g":"")+(m?"c":"")+(o?"e"+o:"")+(h?"w":"")+(c?"o"+c.tone.length/4:""),i?Object.assign(he(I,{through:1,own:!0,clear:!1}),{forceSinglePass:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}):I.defines={COVER:""},I.onBeforeCompile=d=>{if(i&&(d.defines={...d.defines,INSTANCE_GLASS:t.toFixed(4),INSTANCE_FILM:p.toFixed(2)}),d.uniforms.surfaceRoles={value:new H(b,w,E,T)},u.length&&!i&&(d.defines={...d.defines,SIGNALS:u.length},d.uniforms.signalWhere={value:u.map(v=>new H(v.role,v.bit,v.side??0,v.unless??0))},d.uniforms.signalZone={value:u.map(v=>new H(...v.zone))},d.uniforms.signalDay={value:u.map(v=>v.day>0?new H(...v.colour.map(z=>z*v.day),v.night/v.day):new H(...v.colour.map(z=>-z),v.night))}),c&&(d.defines={...d.defines,OWN_LAMPS:c.tone.length/4},d.uniforms.ownTone={value:c.tone},d.uniforms.ownFlow={value:c.flow}),m&&Object.assign(d.uniforms,ze(m)),l){let{texture:v,size:z,cell:L,columns:M,share:_,rise:W=0,designs:F}=l,N=k=>new H(...k);d.defines={...d.defines,INSTANCE_MARKING:"",LABELS:F.length},d.uniforms.uGlyph={value:v()},d.uniforms.labelSize={value:N([...z,...L])},d.uniforms.labelAtlas={value:N([M,..._,W])},d.uniforms.labelPaper={value:F.map(k=>N(k.paper))},d.uniforms.labelInk={value:F.map(k=>N([...k.ink,k.top]))},d.uniforms.labelBands={value:F.flatMap(k=>[0,1,2].map(y=>{let C=k.bands[y];return N(C?[C.x,C.width,C.digits,C.offset??0]:[0,0,0,0])}))}}d.vertexShader=(m?Se:"")+`attribute vec4 look;
attribute vec4 instanceStyle;
attribute vec4 far;
attribute vec2 extra;
attribute vec4 instanceLabel;
attribute vec2 puv;
varying vec2 vPuv;
varying vec4 vLook;
varying vec4 vOpt;
varying vec4 vFar;
varying vec2 vExtra;
varying vec4 vLabel;
varying vec4 vPaint;
`+S(d.vertexShader,"#include <color_vertex>",`vColor=vec4(1.);
#ifdef USE_COLOR
  vColor.rgb*=color.rgb;
#endif
#ifdef USE_COLOR_ALPHA
  vColor.a=color.a; // how much light from all round gets there (baked)
#endif
  vPaint=vec4(1.,1.,1.,position.y); // w: m over the ground the car stands on
#ifdef USE_INSTANCING_COLOR
  vPaint.rgb=instanceColor.rgb;
#endif
  vLook=look; vOpt=instanceStyle; vFar=far; vExtra=extra; vLabel=instanceLabel; vPuv=puv;${h?ve:""}${m?Me:""}`),h&&(d.vertexShader=S(d.vertexShader,"#include <begin_vertex>","#include <begin_vertex>"+pe));let r=me+`
varying vec4 vLook;
varying vec4 vOpt;
varying vec4 vFar;
varying vec2 vExtra;
varying vec4 vLabel;
varying vec2 vPuv;
varying vec4 vPaint;
`+d.fragmentShader;r=S(r,"#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+Ve+Ue+Ye+$e+(h?xe+ge:"")+(m?Re+Be:"")),r=S(r,"#include <map_fragment>",`if(!keepLevel(vOpt.w,1.-vOpt.x)) discard;
  float surfaceRole=floor(vLook.x+.5); vec4 coatTex=vec4(1.,1.,1.,0.); float coatPx=length(fwidth(vViewPosition)),coatMin=sqrt(clamp(coatPx/1.5,0.,.36)),coatFar=max(smoothstep(.03,.12,coatPx),step(surfaceRoles.w,surfaceRole)),coatThin=vExtra.x<0.?1.-min(1.,-vExtra.x/max(coatPx,1e-4)):vExtra.x<.25?1.-smoothstep(.7,2.2,vExtra.x/max(coatPx,1e-4)):0.; /* below nothing: what is seen in a gap so wide. Its share of the pixel is dark, the rest is the paint beside it, which carries the same line (seams): so the line is even whichever of the two a sample hits */ coatFar=max(coatFar,coatThin); // role far (LOD3) is only ever seen from afar
#ifdef USE_MAP
  coatTex=mix(coatTex,texture2D(map,vMapUv),step(.5,vLook.y)); diffuseColor.rgb*=coatTex.rgb;
#endif
  float coatAmount=surfaceRole==surfaceRoles.x?1.:surfaceRole==surfaceRoles.y?coatTex.a:0.;
#ifdef INSTANCE_MARKING
  ${h?`if(vExtra.y>1.5) wheel(surfaceRole,diffuseColor.rgb,coatPx);
  `:""}vec4 label=${h?"onWheel?vec4(1.):":""}marking(vPuv,floor(vLabel+.5)); /* a whole number again: interpolated, 4568 may come as 4567.99 */
  if(surfaceRole==surfaceRoles.z){ if(label.a<.5) discard; diffuseColor.rgb=label.rgb; } else ${h?"if(!onWheel) ":""}labelRise=0.;
#endif
#ifndef INSTANCE_GLASS
  ${h?`if(wheelThere<1.) cover(wheelThere,fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))));
  `:""}if(vExtra.x>=0.&&vExtra.x<.25) cover(smoothstep(.15,.5,vExtra.x/max(coatPx,1e-4)),fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))); // a strip thinner than a pixel or two takes the colour of what is round it (coatThin): a fainter line, where it broke into dots before. Only what is far thinner still goes
#endif`),r=S(r,"#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(mix(diffuseColor.rgb,diffuseColor.rgb*vPaint.rgb,coatAmount),vFar.rgb+vFar.a*vPaint.rgb,coatFar); coatAmount=mix(coatAmount,vFar.a,coatFar); diffuseColor.a=1.;
${o?`{ vec2 gx=dFdx(vPuv),gy=dFdy(vPuv),px=max(sqrt(gx*gx+gy*gy),1e-5),on=max(min(vPuv+px*.5,${o.toFixed(5)})-max(vPuv-px*.5,-${o.toFixed(5)}),0.)/px; float seam=vLook.y<-.5?1.-min(1.,on.x+on.y):1.; diffuseColor.rgb*=mix(.04,1.,seam); coatAmount*=seam; }
`:""}#ifdef INSTANCE_GLASS
  diffuseColor.rgb+=INSTANCE_GLASS*vOpt.z*(1.-coatAmount); diffuseColor.a=mix(1.-pow(1.-vExtra.y,INSTANCE_FILM),1.,vOpt.z);
#else
 if(surfaceRole==${A.toFixed(1)}) diffuseColor.rgb-=${s.toFixed(4)}*(1.-coatFar);
#endif
 /* from afar the colour of the surroundings of the point (vFar): windows, pillars and trims finer than a pixel do not glitter */`),r=S(r,"#include <roughnessmap_fragment>",`// coatPx: a pixel's footprint (m). Over a body curved with a radius of about 1.5 m the normal turns by px/1.5 across the pixel: a mirror finer than that glitters as the eye moves (coatMin)
  float roughnessFactor=max(mix(mix(vLook.z,.5,coatThin),mix(.42,.40,vOpt.y),coatAmount),coatMin);${h?" if(onWheel) roughnessFactor=max(wheelRough,coatMin);":""}`),r=S(r,"#include <metalnessmap_fragment>",`float metalnessFactor=mix(vLook.w*(1.-coatThin),vOpt.y*.92,coatAmount);${h?" if(onWheel) metalnessFactor=wheelMetal;":""}`),r=S(r,"#include <normal_fragment_maps>",`#ifdef USE_NORMALMAP_TANGENTSPACE
  { vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.; mapN.xy*=normalScale; normal=normalize(tbn*mix(vec3(0.,0.,1.),mapN,step(.5,vLook.y)*(1.-smoothstep(.006,.03,coatPx))${h?"*(onWheel&&wheelMetal==0.?0.:1.)":""})); } // the bumps of a normal map average out where a pixel covers several of them (they would glitter)
#endif`),l&&(r=S(r,"#include <clearcoat_normal_fragment_begin>",`{ // raised characters: the slope of their edges turns the normal (heights in mm, the view in metres)
    vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx); float det=dot(sx,r1),hx=dFdx(labelRise)*.001,hy=dFdy(labelRise)*.001;
    if(hx!=0.||hy!=0.) normal=normalize(abs(det)*normal+sign(det)*(hx*r1+hy*r2)); }
  #include <clearcoat_normal_fragment_begin>`)),m&&(r=S(r,"#include <clearcoat_normal_fragment_begin>",`#include <clearcoat_normal_fragment_begin>
  if(surfaceRole==lensRole.x||surfaceRole==lensRole.y){ int z=int(vOpt.z+.5); vec4 lv; float run; lampLevels(z,surfaceRole==lensRole.y,vPuv.x,lv,run); lens(surfaceRole,vPuv,lv,run,normalize(vViewPosition),normal,diffuseColor.rgb); clearcoatNormal=lensN; coatAmount=1.; roughnessFactor=.8; metalnessFactor=0.; }`)),r=S(r,"#include <lights_physical_fragment>",S(S(S(ue.lights_physical_fragment,"#ifdef USE_CLEARCOAT",`${i?`material.specularColor=material.specularColorBlended=vec3(${Ae});
`:`{ // under a clear coat the paint has no shine of its own: the light passes from varnish to paint, not from air. What is left are the metal flakes. A second, dull shine there lay over every dark car like fog
	float bare=1.-coatAmount; material.specularColor*=bare; material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor); material.specularF90=mix(bare,1.,metalnessFactor); }
`}#ifdef USE_CLEARCOAT`),"material.clearcoat = clearcoat;","material.clearcoat = clearcoat*coatAmount;"),"material.clearcoatRoughness = clearcoatRoughness;","material.clearcoatRoughness = max(clearcoatRoughness,coatMin);")),r=S(r,"#include <lights_fragment_maps>",`#if defined( RE_IndirectSpecular )
  { vec3 r=transformNormalByInverseViewMatrix(reflect(-geometryViewDir,geometryNormal),viewMatrix); radiance+=${h?"onWheel?wheelMirrors(r,material.roughness):":""}streetSees(r,material.roughness,vPaint.w);
  #ifdef USE_CLEARCOAT
    vec3 rc=transformNormalByInverseViewMatrix(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix); clearcoatRadiance+=streetSees(rc,material.clearcoatRoughness,vPaint.w);
  #endif
    iblIrradiance+=irradiance*.3183; }
#endif`),r=S(r,"#include <aomap_fragment>",`{ float open=mix(vColor.a,1.,vExtra.x<0.?coatThin:0.)${h?"*(onWheel?wheelHouse:1.)":""},nv=saturate(dot(geometryNormal,geometryViewDir)),sun=min(1.,open*1.6);
    reflectedLight.indirectDiffuse*=openDiffuse(open,material.diffuseColor); reflectedLight.indirectSpecular*=openMirror(open,nv,material.roughness); reflectedLight.directDiffuse*=sun; reflectedLight.directSpecular*=sun;
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect*=openMirror(open,saturate(dot(geometryClearcoatNormal,geometryViewDir)),material.clearcoatRoughness); clearcoatSpecularDirect*=sun;
  #endif
  }`);let g=[...new Set(u.map(v=>v.role))].map(v=>`surfaceRole==${v.toFixed(1)}`).join("||")||"false";r=S(r,"#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 
#ifdef SIGNALS
 if(vOpt.z>.5&&(${g})${m?"&&!lensOn":""}) totalEmissiveRadiance+=signalling(surfaceRole,int(vOpt.z+.5),vPuv)*(.3+.7*dot(diffuseColor.rgb,vec3(.333)));
#endif${c?`
 if(surfaceRole<-31.5) totalEmissiveRadiance+=ownLamp(int(-31.5-surfaceRole),int(vOpt.z+.5),vPuv.x)*(.3+.7*dot(diffuseColor.rgb,vec3(.333)));`:""}`),r=S(r,"vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;",`vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
#ifdef INSTANCE_GLASS
  { float a=diffuseColor.a,F=${Ae}; F+=(1.-F)*pow(1.-saturate(dot(geometryNormal,geometryViewDir)),5.); outgoingLight=totalDiffuse*a+totalSpecular+totalEmissiveRadiance; diffuseColor.a=min(1.,a+(1.-a)*F);
    if(!gl_FrontFacing){ outgoingLight*=1.-vOpt.z; diffuseColor.a*=1.-vOpt.z; } } // the pane on the far side goes as those before it close: glass writes no depth and it would come out on top
#else
  ${m?"if(lensOn) outgoingLight+=lensLit+lensMirror*(1.-.05)*streetSees(transformNormalByInverseViewMatrix(reflect(-normalize(vViewPosition),lensBack),viewMatrix),lensRough,vPaint.w);":""}
  ${m&&l?"{ if(NIGHT>0.&&surfaceRole==surfaceRoles.z&&vCarX.w<0.&&(int(vOpt.z+.5)&1)!=0){ vec2 q=(vPuv-vec2(.5,-.1))*vec2(4.7,1.); q.x=abs(q.x)-1.1; outgoingLight+=diffuseColor.rgb*vec3(1.,.93,.8)*NIGHT*.34*exp(-q.y*1.1)/(1.+dot(q,q)*1.3); } }":""} // two small lamps above the rear plate
#endif`),d.fragmentShader=r},I}export{He as a,Ge as b,De as c,st as d,Xe as e,qe as f,Ve as g,dt as h,x as i,Ke as j,je as k,Je as l,Qe as m,et as n,tt as o,ot as p,at as q,rt as r,nt as s,it as t,Ee as u};
