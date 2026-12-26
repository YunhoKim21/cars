import{Dd as d,ae as l,bf as s,dg as p,mf as h,pd as r,ya as o}from"./part-LBC2TK5V.js";import"./part-AJJ3ULMT.js";function v(e){let t=new r(512,512,{depthBuffer:!1,generateMipmaps:!0,minFilter:o}),a=new h({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 v;
      vec4 hash4(vec4 p){ return fract(sin(p)*43758.5453); }
      float noise(vec3 p){
        vec3 f=fract(p); f=f*f*(3.-2.*f);
        vec4 a=dot(floor(p),vec3(1.,71.,157.))+vec4(0.,1.,71.,72.);
        vec4 b=mix(hash4(a),hash4(a+157.),f.z);
        return mix(mix(b.x,b.y,f.x),mix(b.z,b.w,f.x),f.y)-.5;
      }
      float cloud(vec3 p){
        float d=max(.40-length(p-vec3(-.10,.09,0.)),.34-length(p-vec3(.26,.01,-.02)));
        d=max(d,.25-length(p-vec3(-.44,-.06,.03)));
        d=max(d,.19-length(p-vec3(.58,-.12,.04)));
        d=max(d,.23-length(p-vec3(.06,.31,0.)));
        d=max(d,.25-length((p-vec3(.0,-.16,.03))*vec3(.34,1.45,1.)));
        d=min(d,p.y+.31);
        if(d<-.24) return 0.;
        vec3 q=p*5.8+13.31;
        float n=noise(q)+.52*noise(q*2.11)+.27*noise(q*4.32)+.14*noise(q*8.7)+.07*noise(q*17.6);
        return smoothstep(-.052,.065,d+.23*n);
      }
      void main(){
        float density=0.,front=0.;
        for(int i=0;i<28;i++){
          float z=(float(i)+.5)/28.-.5;
          float a=cloud(vec3(v,z));
          front+=a*(.5-z); density+=a;
        }
        float depth=density*.43, trans=exp(-depth);
        float edge=exp(-depth*.42), height=clamp(.5+v.y,0.,1.);
        float light=.48+.4*height+.25*front/max(1.,density)+2.5*edge;
        vec3 shade=mix(vec3(.82,.88,1.),vec3(1.,.985,.94),min(1.,edge*2.+height*.65));
        float alpha=(1.-trans)*(1.-smoothstep(.84,.98,length(v)));
        gl_FragColor=vec4(shade*light*alpha*.25,alpha);
      }`}),n=new s(2,2),i=new d;i.add(new l(n,a));let c=e.getRenderTarget();try{e.setRenderTarget(t),e.render(i,new p(-1,1,1,-1,0,1))}finally{e.setRenderTarget(c),a.dispose(),n.dispose()}return t.texture}export{v as sunCloud};
