import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,BoxGeometry,CylinderGeometry,TorusGeometry,PlaneGeometry,MeshStandardMaterial,MeshBasicMaterial,MeshPhysicalMaterial,Color,PMREMGenerator,DirectionalLight,PointLight,CanvasTexture,AdditiveBlending,ACESFilmicToneMapping,TubeGeometry,CatmullRomCurve3,Vector3,SRGBColorSpace,DoubleSide,EdgesGeometry,LineSegments,LineBasicMaterial,ExtrudeGeometry,Shape} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export function pc(canvas){
 const R=new WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});R.toneMapping=ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.setPixelRatio(Math.min(devicePixelRatio,1.5));
 const S=new Scene(),cam=new PerspectiveCamera(30,1,.1,100);const pm=new PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.85;
 const key=new DirectionalLight(0xffffff,3.4);key.position.set(4,6,7);S.add(key);const rim=new DirectionalLight(0x7d97ff,4);rim.position.set(-6,3,-4);S.add(rim);
 const M=(c,r=.5,m=.4)=>new MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const dark=M(0x1d2550,.4,.65),darker=M(0x10163a,.6,.4),steel=M(0xb9c1da,.32,.95),white=M(0xe8ecfa,.45,.15),board=M(0x101a44,.6,.25),gold=M(0xd9a441,.35,.9),org=M(0xff5a0a,.5,.1);
 const glow=[];const L=()=>{const m=new MeshBasicMaterial({color:0x222a50,toneMapped:false});glow.push(m);return m};
 const box=(w,h,d,m,x=0,y=0,z=0,r=0)=>{const o=new Mesh(r?new RoundedBoxGeometry(w,h,d,3,r):new BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o};
 const tx=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.35,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return new CanvasTexture(c)})();
 const halos=[];const halo=(s,x,y,z)=>{const m=new MeshBasicMaterial({map:tx,transparent:true,opacity:0,blending:AdditiveBlending,depthWrite:false,toneMapped:false});halos.push(m);const o=new Mesh(new PlaneGeometry(s,s),m);o.position.set(x,y,z);return o};
 const spin=[];
 const bladeG=(()=>{const s=new Shape();s.moveTo(.1,-.05);s.quadraticCurveTo(.3,.02,.44,.16);s.quadraticCurveTo(.42,.27,.33,.3);s.quadraticCurveTo(.22,.12,.06,.08);return new ExtrudeGeometry(s,{depth:.02,bevelEnabled:false})})();
 const fan=(sz,frame=dark)=>{const g=new Group(),k=sz;const t=new Mesh(new TorusGeometry(.47*k,.035*k,8,48),L());const rt=new Group();for(let i=0;i<9;i++){const b=new Mesh(bladeG,M(0x2a325c,.5,.3));b.scale.setScalar(k*.98);b.rotation.set(0,0,i/9*6.283);b.rotateX(.35);rt.add(b)}
  const hub=new Mesh(new CylinderGeometry(.13*k,.13*k,.1*k,24),darker);hub.rotation.x=1.5708;rt.add(hub);const hb=new Mesh(new CylinderGeometry(.06*k,.06*k,.11*k,20),L());hb.rotation.x=1.5708;rt.add(hb);spin.push(rt);
  const f=new Group();[[0,.5],[0,-.5],[.5,0],[-.5,0]].forEach(([x,y])=>f.add(box(x?.05*k:k*1.05,y?.05*k:k*1.05,.16*k,frame,x*k,y*k,0)));g.add(f,rt,t,halo(1.9*k,0,0,.05*k));return g};
 const root=new Group();S.add(root);const parts=[];
 const add=(g,off,rot=[0,0,0])=>{root.add(g);parts.push({g,home:g.position.clone(),off:new Vector3(...off),rot});return g};
 // case
 const cs=new Group();const W=4.6,H=4.5,D=2.1;
 [[0,H/2,0,W,.1,D],[0,-H/2,0,W,.1,D]].forEach(a=>cs.add(box(a[3],a[4],a[5],dark,a[0],a[1],a[2],.03)));
 cs.add(box(W,H,.06,darker,0,0,-D/2));[-1,1].forEach(x=>[-1,1].forEach(z=>cs.add(box(.1,H,.1,dark,x*(W/2-.05),0,z*(D/2-.05),.03))));
 cs.add(box(W-.1,.05,1.9,dark,0,-1.25,0));cs.add(box(W-.2,.85,.04,dark,0,-1.7,D/2-.06));const lg=box(.9,.05,.02,L(),-1.5,-1.7,D/2-.02);cs.add(lg);
 [-1,1].forEach(x=>[-1,1].forEach(z=>cs.add(box(.5,.14,.3,darker,x*1.8,-H/2-.11,z*.75,.04))));root.add(cs);
 // motherboard
 let g=new Group();g.position.set(-.75,.42,-.9);g.add(box(2.5,2.95,.07,board,0,0,0));
 for(let i=0;i<7;i++)g.add(box(.16,.2,.16,steel,-1.02+(i%2)*.0,1.2-i*.24,.1));g.add(box(.34,1.7,.26,white,-1.08,.62,.16,.04));g.add(box(.8,.26,.22,white,-.35,1.3,.14,.04));g.add(box(.8,.7,.12,white,.55,-1.0,.1,.04));g.add(box(.5,.05,.02,L(),.55,-1,.17));
 for(let i=0;i<3;i++)g.add(box(1.5,.07,.1,i?darker:steel,-.35,-.35-i*.42,.09));for(let i=0;i<26;i++)g.add(box(.05,.05,.05,i%3?gold:steel,-.8+(i*.37%1.9),-1.35+(i*.53%2.6),.06));
 g.add(box(.62,.62,.06,steel,-.25,.62,.07));add(g,[-3.4,1.1,3.4],[.1,-.5,.05]);
 // cpu
 g=new Group();g.position.set(-1,1.04,-.79);g.add(box(.52,.52,.03,M(0x1d6b3f,.6,.2)));g.add(box(.42,.42,.06,steel,0,0,.03,.03));add(g,[-1.7,2.6,4.6],[.6,.6,.3]);
 // ram
 g=new Group();g.position.set(-.33,1.04,-.72);for(let i=0;i<4;i++){g.add(box(.075,1.35,.3,i%2?dark:white,i*.13,0,0,.02));g.add(box(.078,1.3,.07,L(),i*.13,0,.17))}g.add(halo(1.6,.2,0,.25));add(g,[1.5,3.2,2.6],[0,.7,.35]);
 // ssd
 g=new Group();g.position.set(-1.05,-.02,-.8);g.add(box(1,.26,.035,darker));g.add(box(.26,.2,.03,M(0x20253d,.3,.5),-.22,0,.025));g.add(box(.26,.2,.03,M(0x20253d,.3,.5),.12,0,.025));g.add(box(.18,.26,.036,gold,.5,0,0));g.add(box(.5,.05,.036,org,-.1,-.1,.012));add(g,[-3.2,-1.9,4.4],[.3,.9,-.5]);
 // cooler pump + tubes
 g=new Group();g.position.set(-1,1.04,-.55);const pu=new Mesh(new CylinderGeometry(.36,.38,.34,40),dark);pu.rotation.x=1.5708;g.add(pu);const ring=new Mesh(new TorusGeometry(.3,.028,10,48),L());ring.position.z=.18;g.add(ring);const cap=new Mesh(new CylinderGeometry(.25,.25,.02,40),M(0x05070f,.15,.6));cap.rotation.x=1.5708;cap.position.z=.18;g.add(cap);g.add(halo(1.3,0,0,.22));
 [[.22,.12,1.5],[.22,-.1,1.85]].forEach(([x,y,e])=>{const c=new CatmullRomCurve3([new Vector3(x,y,.05),new Vector3(x+.45,y+.02,.35),new Vector3(e*.75,.45,.45),new Vector3(e,.83,.35)]);g.add(new Mesh(new TubeGeometry(c,40,.065,10),darker))});add(g,[.4,1.2,5.4],[.2,.5,0]);
 // radiator + fans top
 g=new Group();g.position.set(.1,2.02,0);g.add(box(4,.16,1.15,darker,0,0,0,.03));for(let i=0;i<38;i++)g.add(box(.02,.17,1.05,steel,-1.85+i*.1,0,0));[-1.3,0,1.3].forEach(x=>{const f=fan(1.15);f.rotation.x=1.5708;f.position.set(x,-.18,0);g.add(f)});add(g,[.4,3,.4],[.25,0,.08]);
 // gpu
 g=new Group();g.position.set(-.35,-.42,-.12);g.add(box(3,.66,.95,white,0,0,0,.08));g.add(box(3.02,.12,.5,dark,0,.1,.24,.03));g.add(box(2.6,.05,.02,L(),0,-.12,.485));g.add(box(.7,.12,.02,L(),-1,.12,.487));g.add(box(.06,.95,1,steel,-1.52,0,0));[-.95,0,.95].forEach(x=>{const f=fan(.84);f.rotation.x=1.5708;f.position.set(x,-.36,0);g.add(f)});g.add(box(2.7,.03,.8,darker,0,.345,0));add(g,[.9,-1.4,5.6],[-.75,.35,.12]);
 // psu
 g=new Group();g.position.set(-1.35,-1.75,-.15);g.add(box(1.5,.78,1.4,dark,0,0,0,.05));g.add(box(.7,.3,.02,org,0,0,.71));const pf=fan(.7);pf.rotation.x=-1.5708;pf.position.y=.42;g.add(pf);add(g,[-3.8,-1.9,1.6],[0,.8,.1]);
 // front fans
 g=new Group();g.position.set(2.05,.42,0);[-1.02,0,1.02].forEach(y=>{const f=fan(.98,white);f.rotation.y=-1.5708;f.position.y=y;g.add(f)});const g2=g;add(g,[3.4,.3,.8],[0,-.9,0]);
 // glass
 g=new Group();g.position.set(0,.45,D/2);const gl=new Mesh(new BoxGeometry(W-.1,H-1,.05),new MeshPhysicalMaterial({color:0xaebcff,transparent:true,opacity:.13,roughness:.04,metalness:0,envMapIntensity:2.2,depthWrite:false}));g.add(gl);g.add(new LineSegments(new EdgesGeometry(gl.geometry),new LineBasicMaterial({color:0x9fb0ff,transparent:true,opacity:.6})));add(g,[1.2,.6,6.4],[0,-.7,0]);
 const pls=[new PointLight(0xffffff,0,9,1.6),new PointLight(0xffffff,0,9,1.6)];pls[0].position.set(1.2,1,1.1);pls[1].position.set(-1,-.5,1.3);root.add(...pls);
 const T=[2,0,3,1,4,6,5,7,8,9].map(x=>x);const order=[0,1,2,3,4,5,6,7,8,9];const N=parts.length;
 const st={p:0,live:false,hue:0,mode:1,px:0,py:0,power:0},cur={p:0,px:0,py:0,pw:0};
 const pal=[new Color('#2f6bff'),new Color('#ff5a0a'),new Color('#ff2fb0')],off=new Color('#1b2247'),tmp=new Color(),tm2=new Color();
 const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3);let Wd=1,Hd=1;
 const size=()=>{const r=canvas.parentElement.getBoundingClientRect();Wd=r.width;Hd=r.height;if(!Wd||!Hd)return;R.setSize(Wd,Hd,false);cam.aspect=Wd/Hd;cam.updateProjectionMatrix()};
 const draw=t=>{const p=cur.p,seg=.74/N;
  parts.forEach((o,i)=>{const k=ease((p-i*seg)/(seg*2.6)),u=1-k;o.g.position.copy(o.home).addScaledVector(o.off,u*(Wd<Hd?.5:.6));o.g.position.y+=Math.sin(t*1.1+i*1.7)*.07*u;o.g.rotation.set(o.rot[0]*u+Math.sin(t*.7+i)*.06*u,o.rot[1]*u+Math.cos(t*.6+i*2)*.08*u,o.rot[2]*u)});
  const pw=cur.pw;glow.forEach((m,i)=>{const c=pal[st.mode];tmp.copy(c);if(st.mode===2)tmp.setHSL((t*.12+i*.045)%1,1,.55);const fl=.78+.22*Math.sin(t*2.4-i*.35);tm2.copy(off).lerp(tmp,pw*fl);m.color.copy(tm2)});
  halos.forEach((m,i)=>{m.color.copy(glow[(i*2)%glow.length].color);m.opacity=pw*.5});pls.forEach((l,i)=>{l.color.copy(glow[i*5].color);l.intensity=pw*26});
  spin.forEach((r,i)=>r.rotation.z=t*(1.2+pw*11)*(i%2?1:-1));
  const as=Wd/Hd,D=as<1?17.5/Math.max(as,.55)*.72:Math.max(13.2,13.4/Math.min(1,as/1.05));root.rotation.y=-.52+p*.18+cur.px*.28+Math.sin(t*.3)*.05;root.rotation.x=.12+cur.py*.1;root.position.y=as<1?.2:0;cam.position.set(0,.5,D+(1-p)*2.2);cam.lookAt(0,.05,0);R.render(S,cam)};
 const tick=ms=>{if(!st.live)return;requestAnimationFrame(tick);cur.p+=(st.p-cur.p)*.12;cur.px+=(st.px-cur.px)*.06;cur.py+=(st.py-cur.py)*.06;const w=cur.p>.93?1:0;cur.pw+=(w-cur.pw)*.06;draw(ms/1000)};
 new ResizeObserver(()=>{size();if(!st.live)draw(1)}).observe(canvas.parentElement);size();
 return{st,cur,N,start(){if(!st.live){st.live=true;requestAnimationFrame(tick)}},stop(){st.live=false},still(){cur.p=1;cur.pw=1;st.p=1;draw(1.4)}}}
