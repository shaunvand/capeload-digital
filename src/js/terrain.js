import {WebGLRenderer,Scene,PerspectiveCamera,InstancedBufferGeometry,InstancedBufferAttribute,BoxGeometry,ShaderMaterial,NoBlending,Mesh,Color,Vector3,Raycaster,Plane,Vector2} from 'three';
const V=`
attribute vec4 a;uniform float uT,uLoad,uEx,uMap,uW;uniform vec3 uM;uniform vec4 uF;
varying vec3 vN;varying float vY,vH,vB,vS,vR,vK;varying float vD;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 float land=step(.002,a.z);float k=1.-a.x/uW+(a.w-.5)*.07;float f=uLoad*1.3-.08;
 float b=smoothstep(k,k+.13,f);
 float q=floor(uT*8.);vec2 bl=floor(a.xy/vec2(7.,4.));float n=hs(bl+q*.37)*step(.45,hs(bl*1.7+floor(uT*3.)));
 float bad=.4+(n*n*13.+a.w*.8)*smoothstep(-4.,34.,a.y);
 float sea=.35+.22*sin(a.x*.35+uT*1.3)+.18*sin(a.y*.5-uT*1.7+a.x*.2);
 float good=land>.5?.3+a.z*uEx:max(.08,sea);
 float h=mix(bad,good,b)+sin(b*3.14159)*2.6*(.4+a.w);
 float d=distance(a.xy,uM.xy);float bump=uM.z*exp(-d*d/26.);h+=bump*(2.4+1.2*sin(uT*4.-d*.9));
 float ring=0.;
 if(uF.w>.01){float fd=distance(a.xy,uF.xy);float r=fract(uT*.42)*uF.z;ring=exp(-pow((fd-r)*.75,2.))*(1.-r/uF.z)*uF.w;float core=exp(-fd*fd/2.2)*uF.w;h+=ring*2.2+core*1.2;ring=max(ring,core*1.3);}
 vec3 p=vec3(position.x*.92+a.x,position.y*h,position.z*.92+a.y);
 vN=normal;vY=position.y;vH=h/uEx;vB=b;vS=1.-land;vR=a.w;vK=max(ring,bump*.9);
 vec4 mv=modelViewMatrix*vec4(p,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`;
const F=`precision highp float;
varying vec3 vN;varying float vY,vH,vB,vS,vR,vK,vD;uniform float uT,uMap;uniform vec2 uFog;
void main(){
 float top=step(.5,vN.y);float side=abs(vN.x);float hh=clamp(vH,0.,1.);
 vec3 c;
 if(uMap>.5){
  vec3 t=mix(vec3(1.),vec3(.52,.61,.98),pow(hh,.7));vec3 s=mix(vec3(.62,.69,.95),vec3(.10,.20,.78),pow(hh,.6));
  c=mix(s*(.86+.14*side),t,top);c=mix(c,vec3(1.,.353,.04),clamp(vK*1.6,0.,1.));
 }else{
  vec3 t=mix(vec3(.80,.17,0.),vec3(1.,.90,.80),pow(hh,.75));vec3 s=mix(vec3(.05,.035,.14),vec3(.40,.07,.03),pow(hh,.9)*vY);
  s=mix(s,vec3(.62,.13,.02),step(.5,vN.x)*.55*vY);
  vec3 g=mix(s,t,top);
  float tw=step(.86,vR)*step(hh,.16)*(1.-vS);g=mix(g,vec3(1.,.93,.82),tw*top*(.55+.45*sin(uT*2.+vR*90.)));
  vec3 st=vec3(.07,.06,.24),ss=vec3(.03,.03,.13);st+=vec3(.95,.34,.08)*smoothstep(.5,.62,vH*17.)*.55;g=mix(g,mix(ss,st,top),vS);
  vec3 bt=mix(vec3(.05,.13,.85),vec3(.80,.86,1.),clamp(hh*1.5,0.,1.)),bs=mix(vec3(.02,.05,.42),vec3(.10,.22,1.),vY*.7);
  c=mix(mix(bs,bt,top),g,smoothstep(.0,.75,vB));
  c=mix(c,vec3(1.),smoothstep(0.,.35,vB)*(1.-smoothstep(.35,1.,vB))*.75);
  c=mix(c,vec3(1.,.95,.88),clamp(vK,0.,1.)*top*.7);
 }
 float al=1.-smoothstep(uFog.x,uFog.y,vD);
 gl_FragColor=vec4(c*al,al);
 #include <colorspace_fragment>
 gl_FragColor=vec4(c*al,al);}`;
const cfg={bowl:{w:132,h:130,ex:18,fog:[104,150]},metro:{w:116,h:140,ex:8.5,fog:[400,500]}};
const mercY=l=>Math.asinh(Math.tan(l*Math.PI/180));
export const project=(lat,lon)=>{const x=(lon-18.2)/1*116,t=mercY(-33.42),b=mercY(-34.42);return[x,(t-mercY(lat))/(t-b)*140]};
export async function terrain(canvas,kind,opt={}){
 const c=cfg[kind],map=kind==='metro';
 const buf=new Uint8Array(await (await fetch(opt.url)).arrayBuffer());
 const R=new WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 const small=matchMedia('(max-width:760px)').matches;R.setPixelRatio(Math.min(devicePixelRatio,small?1.6:1.5));R.setClearColor(0,0);
 const S=new Scene(),cam=new PerspectiveCamera(34,1,1,600),A=[];
 for(let y=map?0:-36;y<c.h;y++)for(let x=0;x<c.w;x++){const v=y<0?0:buf[y*c.w+x];if(map&&!v)continue;if(!map&&!v&&y>62)continue;A.push(x,y,v/255,Math.abs(Math.sin(x*127.1+y*311.7)*43758.5)%1)}
 const g0=new BoxGeometry(1,1,1);g0.translate(0,.5,0);const g=new InstancedBufferGeometry();
 const keep=[];for(let i=0;i<g0.index.count;i+=6){if(g0.attributes.normal.getY(g0.index.array[i])<-.5)continue;for(let j=0;j<6;j++)keep.push(g0.index.array[i+j])}
 g.setIndex(keep);g.attributes.position=g0.attributes.position;g.attributes.normal=g0.attributes.normal;
 g.setAttribute('a',new InstancedBufferAttribute(new Float32Array(A),4));g.instanceCount=A.length/4;
 const U={uT:{value:0},uLoad:{value:map?2:0},uEx:{value:c.ex},uMap:{value:map?1:0},uW:{value:c.w},uM:{value:new Vector3(-99,-99,0)},uF:{value:{x:0,y:0,z:26,w:0}},uFog:{value:new Vector2(...c.fog)}};
 U.uF.value=new (class{constructor(){this.x=0;this.y=0;this.z=26;this.w=0;this.isVector4=true}toArray(a,o=0){a[o]=this.x;a[o+1]=this.y;a[o+2]=this.z;a[o+3]=this.w;return a}})();
 const m=new Mesh(g,new ShaderMaterial({vertexShader:V,fragmentShader:F,uniforms:U,blending:NoBlending}));m.frustumCulled=false;S.add(m);
 const st={px:0,py:0,scroll:0,live:false,on:true,tx:map?52:66,tz:map?72:74,dist:1,foc:0};
 const cur={x:st.tx,z:st.tz,d:1,px:0,py:0,mx:0,mz:0,ms:0};
 const ray=new Raycaster(),pl=new Plane(new Vector3(0,1,0),map?-1:-4),v2=new Vector2(),hit=new Vector3();
 let W=0,H=0,mt=0,ox=-99,oz=-99;
 const size=()=>{const r=canvas.parentElement.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()};
 const place=()=>{const as=W/H;
  if(map){const D=(as<1?205/Math.max(as,.62)*.72:186)*cur.d;cam.fov=30;const tilt=.98-(1-cur.d)*.22;cam.position.set(cur.x+cur.px*6,Math.sin(tilt)*D,cur.z+Math.cos(tilt)*D);cam.lookAt(cur.x,0,cur.z)}
  else{const wide=Math.min(1,as/1.6);const s=st.scroll;cam.fov=as<1?Math.min(66,34/Math.max(.45,as)*.92):34;
   cam.position.set(cur.x+cur.px*9,13+s*42+cur.py*3,-16-(1-wide)*22+s*10);cam.lookAt(cur.x-cur.px*2,(opt.lookY??15)-s*8+(as<1?10:0),74)}
  cam.updateProjectionMatrix()};
 const draw=t=>{U.uT.value=t;place();R.render(S,cam)};
 const tick=ms=>{if(!st.live)return;requestAnimationFrame(tick);const t=ms/1000,k=.07;
  cur.px+=(st.px-cur.px)*k;cur.py+=(st.py-cur.py)*k;cur.x+=(st.tx-cur.x)*.055;cur.z+=(st.tz-cur.z)*.055;cur.d+=(st.dist-cur.d)*.05;
  U.uF.value.w+=(st.foc-U.uF.value.w)*.08;mt*=.965;U.uM.value.z+=(Math.min(1,mt)-U.uM.value.z)*.1;U.uM.value.x+=(ox-U.uM.value.x)*.25;U.uM.value.y+=(oz-U.uM.value.y)*.25;draw(t)};
 new ResizeObserver(()=>{size();if(!st.live)draw(U.uT.value)}).observe(canvas.parentElement);size();
 const api={U,st,cur,draw,
  start(){if(!st.live){st.live=true;requestAnimationFrame(tick)}},stop(){st.live=false},
  still(){U.uLoad.value=map?2:1.2;cur.x=st.tx;cur.z=st.tz;cur.d=st.dist;U.uF.value.w=st.foc;draw(2.3)},
  pointer(e){const r=canvas.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);st.px=map?v2.x*.4:-v2.x;st.py=v2.y;ray.setFromCamera(v2,cam);if(ray.ray.intersectPlane(pl,hit)&&hit.z<130){if(ox<-50){U.uM.value.x=hit.x;U.uM.value.y=hit.z}ox=hit.x;oz=hit.z;mt=Math.min(1.4,mt+.12)}},
  focus(lat,lon,zoom=.42){const[x,z]=project(lat,lon);const inside=x>0&&x<116&&z>0&&z<140;if(inside){U.uF.value.x=x;U.uF.value.y=z;st.tx=x;st.tz=z;st.dist=zoom;st.foc=1}else{st.foc=0;st.tx=Math.max(38,Math.min(66,x));st.tz=72;st.dist=1}return inside},
  home(){st.tx=52;st.tz=72;st.dist=1;st.foc=0},
  screen(lat,lon){const[x,z]=project(lat,lon);const p=new Vector3(x,2.4,z).project(cam);return[(p.x+1)/2*W,(1-p.y)/2*H,p.z<1]}};
 return api}
