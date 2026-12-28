<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover"><title>Restaurante dos Dois 3D</title>
<style>
*{box-sizing:border-box;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;overflow:hidden;font-family:"Arial Rounded MT Bold",system-ui,sans-serif;color:#fff;font-weight:900}
canvas{display:block;touch-action:none}
.b{position:fixed;border:3px solid #fff;border-radius:22px;background:linear-gradient(#ffd84a,#ff9416);box-shadow:0 4px 0 #0003;padding:8px 14px;color:#fff;font:900 16px inherit;text-shadow:0 2px #0007;z-index:2}
button{cursor:pointer;font-family:inherit}
#hud{top:8px;left:8px}#bar{height:8px;background:#0005;border-radius:8px;margin-top:4px}#bar i{display:block;height:100%;background:#7cf2ff;border-radius:8px}
#pause{top:8px;right:8px;background:linear-gradient(#6fd0ff,#1b86e0)}#shop{top:8px;right:70px;background:linear-gradient(#ff8ac0,#e8357f)}
#dot{position:fixed;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:#fff;box-shadow:0 0 4px #000}
#dot.on{width:22px;height:22px;margin:-11px;background:#ffe23d88;border:3px solid #fff}
#msg{position:fixed;top:58%;left:0;right:0;text-align:center;text-shadow:0 2px 4px #000;pointer-events:none;padding:0 12px}
#toast{position:fixed;top:22%;left:0;right:0;text-align:center;font-size:24px;color:#ffe23d;text-shadow:0 3px #5a2e1c;pointer-events:none}
#fx{left:8px;top:124px;padding:6px 11px}#som{left:8px;top:72px;padding:6px 11px}.card .big{display:block;width:100%;font-size:21px;padding:16px;border-radius:20px;margin:10px 0}.card .alt{background:#2f8fe8;box-shadow:0 4px #1a5f9e}.code{font-size:38px;letter-spacing:3px}.card select{font:inherit;padding:6px;border-radius:10px}
#joy{position:fixed;left:18px;bottom:22px;width:120px;height:120px;border-radius:50%;background:#fff4;border:3px solid #fff;touch-action:none;display:none}
#joy i{position:absolute;left:32px;top:32px;width:50px;height:50px;border-radius:50%;background:#fff}
#act{right:16px;bottom:30px;width:104px;height:104px;border-radius:50%;display:none;touch-action:none}
#modal{position:fixed;inset:0;background:#2449;display:grid;place-items:center;z-index:5}
#cmd{position:fixed;right:8px;top:62px;width:min(235px,44vw);max-height:56vh;overflow:auto;font-size:12px;pointer-events:none;color:#5a2e1c}#cmd div{background:#fff8e6ee;border:3px solid #ffb52e;border-radius:12px;padding:5px 8px;margin-bottom:6px}input{font:inherit;padding:8px;border-radius:10px;border:2px solid #ffb52e;width:150px;user-select:text;-webkit-user-select:text}
.card{background:#fff8e6;color:#6a3b12;border:6px solid #ffb52e;border-radius:26px;padding:14px 18px;width:min(430px,94vw);max-height:94vh;overflow:auto;text-align:center}
.card button{border:0;border-radius:14px;background:#2fbf4a;color:#fff;font-weight:900;padding:10px 16px;box-shadow:0 4px #1d7a22;margin:4px}.card button:disabled{opacity:.45}
.it{display:flex;justify-content:space-between;align-items:center;margin:6px 0}
</style></head><body>
<div class="b" id="hud">💰 R$ <span id="money">60</span> · XP <span id="xp">0</span> · Nv. <span id="lv">1</span><span id="sala"></span><div id="bar"><i></i></div></div>
<button class="b" id="shop">🛒 Loja</button><button class="b" id="som">🔊</button><button class="b" id="fx">✨</button><button class="b" id="pause">❚❚</button>
<div id="dot"></div><div id="msg"></div><div id="toast"></div>
<div id="cmd"></div><div id="joy"><i></i></div><button class="b" id="act">PEGAR<br>SERVIR</button>
<div id="modal"><div class="card" id="card">Carregando o restaurante… (precisa de internet)</div></div>
<script src="/socket.io/socket.io.js"></script><script src="logic.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
const {Game,spot,ING,REC,TAB,ING_POS,ST,SLOT,plano,PAT}=window,T=THREE,$=i=>document.getElementById(i),touch=matchMedia('(pointer:coarse)').matches,rnd=a=>a[Math.random()*a.length|0];
const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,touch?1.5:2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.autoClear=false;document.body.prepend(R.domElement);
const S=new T.Scene();S.background=new T.Color('#aee4ff');const cam=new T.PerspectiveCamera(70,1,.1,60);cam.rotation.order='YXZ';
const hemi=new T.HemisphereLight('#fff6e0','#8a5a48',.56);S.add(hemi);
const sun=new T.DirectionalLight('#ffd59a',.6);sun.position.set(-10,12,4);sun.castShadow=true;sun.shadow.mapSize.set(touch?512:1024,touch?512:1024);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13});sun.shadow.bias=-.001;S.add(sun);
/* ---------- peças ---------- */
const mats={},M=c=>mats[c]||(mats[c]=new T.MeshLambertMaterial({color:c}));
function mesh(g,c,x,y,z,p=S,cast=true){const m=new T.Mesh(g,typeof c=='string'?M(c):c);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;p.add(m);return m}
const box=(w,h,d,c,x,y,z,p,s)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p,s);
const cyl=(a,b,h,c,x,y,z,p,s)=>mesh(new T.CylinderGeometry(a,b,h,20),c,x,y,z,p,s);
const sph=(r,c,x,y,z,p,part=Math.PI)=>mesh(new T.SphereGeometry(r,18,14,0,Math.PI*2,0,part),c,x,y,z,p);
function tex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
const solids=[],solid=(x,z,w,d)=>solids.push([x-w/2,x+w/2,z-d/2,z+d/2]);
function sign(text,bg,x,y,z,w=1.8){mesh(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map:tex(256,64,g=>{g.fillStyle=bg;g.fillRect(0,0,256,64);g.strokeStyle='#ffe27a';g.lineWidth=8;g.strokeRect(4,4,248,56);g.fillStyle='#fff';g.font='900 36px system-ui';g.textAlign='center';g.fillText(text,128,45)})}),x,y,z,S,false)}
/* ---------- salão ---------- */
const floor=tex(512,512,g=>{for(let i=0;i<8;i++)for(let j=-1;j<4;j++){const y=j*170+(i%3)*57;g.fillStyle=rnd(['#f2c478','#e9b766','#f7cd85','#e3ad5e']);g.fillRect(i*64,y,64,170);g.strokeStyle='#a86f35';g.lineWidth=2;g.strokeRect(i*64,y,64,170)}},4,4);
mesh(new T.PlaneGeometry(18,16),new T.MeshLambertMaterial({map:floor}),0,0,0,S,false).rotation.x=-Math.PI/2;
const tiles=tex(256,256,g=>{g.fillStyle='#fff3d6';g.fillRect(0,0,256,256);g.fillStyle='#35b7a4';g.fillRect(0,160,256,96);g.strokeStyle='#fff';g.lineWidth=3;for(let i=0;i<=256;i+=32){g.strokeRect(i,160,32,48);g.strokeRect(i,208,32,48)}g.fillStyle='#b9682f';g.fillRect(0,150,256,12)},6,1);
const wallM=new T.MeshLambertMaterial({map:tiles});
for(const[x,z,r,w]of[[0,-8,0,18],[0,8,Math.PI,18],[-9,0,Math.PI/2,16],[9,0,-Math.PI/2,16]]){mesh(new T.PlaneGeometry(w,4.2),wallM,x,2.1,z,S,false).rotation.y=r}
mesh(new T.PlaneGeometry(18,16),new T.MeshBasicMaterial({color:'#ffedc9'}),0,4.2,0,S,false).rotation.x=Math.PI/2;
for(const x of[-6,0,6])box(.3,.2,16,'#c9793a',x,4.1,0,S,false);
const sky=new T.MeshBasicMaterial({color:'#bdeeff'}),shaft=new T.MeshBasicMaterial({color:'#ffd27a',transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
for(const sx of[-1,1])for(const z of[-1,4]){box(.1,2,2.6,'#a85c2a',sx*8.97,2.3,z,S,false);box(.12,1.75,2.35,sky,sx*8.95,2.3,z,S,false);box(.15,1.8,.08,'#a85c2a',sx*8.93,2.3,z,S,false);box(.15,.08,2.4,'#a85c2a',sx*8.93,2.3,z,S,false);
 if(sx<0)for(let i=0;i<3;i++){const p=mesh(new T.PlaneGeometry(5,.55),shaft,-6.9,1.6,z-.7+i*.7,S,false);p.rotation.z=-.62;p.castShadow=p.receiveShadow=false}}
for(const x of[-.55,.55]){box(1,3,.12,'#a4562a',x,1.5,7.95);box(.7,1.3,.14,sky,x,2,7.94);sph(.07,'#ffd34d',x*.25,1.35,7.85)}
box(13,.02,7.4,'#ffcf5c',0,.011,2.2,S,false);box(12.6,.02,7,'#c9303a',0,.022,2.2,S,false);box(11.8,.02,6.2,'#df4a40',0,.033,2.2,S,false);
const lampM=new T.MeshBasicMaterial({color:'#fff3a8'});
const halo=new T.SpriteMaterial({map:tex(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff2b0cc');q.addColorStop(1,'#ffb02000');g.fillStyle=q;g.fillRect(0,0,64,64)}),blending:T.AdditiveBlending,depthWrite:false});
for(const x of[-5,0,5])for(const z of[0,4.3]){cyl(.015,.015,1,'#553322',x,3.7,z,S,false);cyl(.1,.38,.28,'#ff7a2e',x,3.1,z,S,false);sph(.13,lampM,x,2.95,z).castShadow=false;const h=new T.Sprite(halo);h.position.set(x,2.93,z);h.scale.set(1.3,1.3,1);S.add(h)}
for(const x of[-4,4]){const l=new T.PointLight('#ffb45a',.45,9);l.position.set(x,2.8,2);S.add(l)}
function plant(x,z){cyl(.28,.2,.5,'#e8713a',x,.25,z);for(let i=0;i<7;i++){const a=i*.9;const l=sph(.2,i%2?'#36b54a':'#249245',x+Math.cos(a)*.18,.72+(i%3)*.18,z+Math.sin(a)*.18);l.scale.y=1.6}solid(x,z,.6,.6)}
[[-8.4,7.4],[8.4,7.4],[-8.4,-2.8],[3,7.5]].forEach(p=>plant(...p));
/* junta peças estáticas iguais em InstancedMesh (menos chamadas de desenho) */
function instanciar(raiz,fora){raiz.updateMatrixWorld(true);const grupos=new Map,inv=raiz.matrixWorld.clone().invert();
 const ver=o=>{if(o===fora)return;const q=o.geometry;if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent&&o.material.visible&&/^(Box|Cylinder|Sphere|Torus|Cone)/.test(q.type)){const id=q.type+JSON.stringify(q.parameters)+o.material.uuid+o.castShadow;(grupos.get(id)||grupos.set(id,[]).get(id)).push(o)}o.children.forEach(ver)};ver(raiz);
 for(const l of grupos.values()){if(l.length<4)continue;const a=l[0],im=new T.InstancedMesh(a.geometry,a.material,l.length);im.castShadow=a.castShadow;im.receiveShadow=a.receiveShadow;im.frustumCulled=false;
  l.forEach((o,i)=>{im.setMatrixAt(i,inv.clone().multiply(o.matrixWorld));o.parent.remove(o)});raiz.add(im)}}
/* ---------- cozinha ---------- */
function counter(x,z,w,d,c){box(w,1,d,c,x,.5,z);box(w+.15,.1,d+.15,'#fff4e0',x,1.05,z);solid(x,z,w,d)} /* só o caixa usa */
/* colisões fora do construtor: recriar a cozinha não as duplica */
[[-1.8,-4,10,.8],[-3,-7.4,4,1],[1.6,-7.4,2.4,1],[4.4,-7.4,1.6,1],[-8.45,-5.7,.7,2.5],[7.1,-7.4,3.4,.8]].forEach(p=>solid(...p));
let coz=null;
function destruirCozinha(){if(!coz)return;const lixo=new Set;coz.g.traverse(o=>{if(o.geometry)lixo.add(o.geometry);if(o.material){lixo.add(o.material);if(o.material.map)lixo.add(o.material.map)}});S.remove(coz.g);lixo.forEach(x=>x.dispose());coz=null}
function construirCozinha(){destruirCozinha();
 const g=new T.Group();S.add(g);const geos=new Map(),ms=new Map(),k={g,chamas:[],vapor:[],luzes:[],farol:null,sino:null,
  prato:[{x:-3,y:.95,z:-7.05},{x:2.38,y:1.02,z:-7.08},{x:4.48,y:1.0,z:-7.1}]};
 const G_=(T_,...a)=>{const id=T_+a;if(!geos.has(id))geos.set(id,new T[T_](...a));return geos.get(id)};
 const mat=(c,s=20,o={})=>{const id=c+s+JSON.stringify(o);if(!ms.has(id))ms.set(id,new T.MeshPhongMaterial({color:c,shininess:s,...o}));return ms.get(id)};
 const luz=c=>new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false});
 const add=(geo,m,x,y,z,p=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=!m.transparent;p.add(o);return o};
 const cil=(a,b,h,m,x,y,z,p,n=24)=>add(G_('CylinderGeometry',a,b,h,n),m,x,y,z,p);
 const bola=(r,m,x,y,z,p)=>add(G_('SphereGeometry',r,18,12),m,x,y,z,p);
 const aro=(r,t,m,x,y,z,p)=>{const o=add(G_('TorusGeometry',r,t,8,32),m,x,y,z,p);o.rotation.x=Math.PI/2;return o};
 const lathe=(pts,m,x,y,z,p)=>add(new T.LatheGeometry(pts.map(q=>new T.Vector2(...q)),28),m,x,y,z,p);
 const contorno=(w,d,r,s=new T.Shape(),cx=0,cy=0)=>{const a=cx-w/2,b=cx+w/2,c=cy-d/2,e=cy+d/2;s.moveTo(a+r,c);s.lineTo(b-r,c);s.quadraticCurveTo(b,c,b,c+r);s.lineTo(b,e-r);s.quadraticCurveTo(b,e,b-r,e);s.lineTo(a+r,e);s.quadraticCurveTo(a,e,a,e-r);s.lineTo(a,c+r);s.quadraticCurveTo(a,c,a+r,c);return s};
 /* chapa arredondada: y é a face de baixo */
 const chapa=(s,h,m,x,y,z,p)=>{const q=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});q.rotateX(-Math.PI/2);return add(q,m,x,y,z,p)};
 const placa=(txt,bg,x,y,z,w)=>{const map=tex(256,64,c=>{c.fillStyle=bg;c.fillRect(0,0,256,64);c.strokeStyle='#ffe27a';c.lineWidth=8;c.strokeRect(4,4,248,56);c.fillStyle='#fff';c.font='900 34px system-ui';c.textAlign='center';c.fillText(txt,128,45)});add(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map}),x,y,z).castShadow=false};
 const inox=mat('#c9ced4',90),escuro=mat('#8d959e',60),preto=mat('#17181b',35),ferro=mat('#3a3d43',70),madeira=mat('#e3bd85'),madeira2=mat('#bd8a52'),branco=mat('#fbfbf7',80),rosa=mat('#f37aaa',50),ouro=mat('#e8b52e',120,{specular:'#fff2b0'});

 function salada(){const x=1.6,z=-7.4;
  for(const dx of[-1.13,0,1.13])for(const dz of[-.42,.42])cil(.045,.045,.94,inox,x+dx,.47,z+dz);
  chapa(contorno(2.34,.92,.08),.04,escuro,x,.28,z);
  /* tampo com dois furos de verdade = cubas rebaixadas */
  const t=contorno(2.45,1.04,.12),cubas=[-.82,-.19];for(const c of cubas)t.holes.push(contorno(.54,.62,.12,new T.Path(),c,0));
  chapa(t,.07,inox,x,.93,z);
  for(const c of cubas){const p=contorno(.58,.66,.13);p.holes.push(contorno(.52,.6,.11,new T.Path()));chapa(p,.22,escuro,x+c,.73,z);chapa(contorno(.56,.64,.12),.02,escuro,x+c,.72,z)}
  /* alface: camadas de abas onduladas */
  ['#3f9b32','#59b83c','#7fd04a','#b4e873'].forEach((cor,n)=>{const R_=.27-n*.045,q=new T.RingGeometry(.005,R_,40,5),p=q.attributes.position;
   for(let i=0;i<p.count;i++){const a=Math.atan2(p.getY(i),p.getX(i)),f=Math.hypot(p.getX(i),p.getY(i))/R_;p.setZ(i,f*f*(.07+n*.02)+f**3*.035*Math.sin(a*7+n*2))}
   q.computeVertexNormals();const o=add(q,mat(cor,10,{side:T.DoubleSide}),x+cubas[0],.9+n*.04,z);o.rotation.set(-Math.PI/2,0,n*.8)});
  for(const[dx,dz]of[[-.11,-.13],[.12,-.02],[-.05,.15]]){const tx=x+cubas[1]+dx,tz=z+dz;bola(.115,mat('#e23b2c',70),tx,.93,tz).scale.y=.85;
   const cabo=mat('#2f7d2a');cil(.012,.018,.07,cabo,tx,1.05,tz);for(let i=0;i<5;i++){const a=i*1.256,f=add(G_('ConeGeometry',.022,.09,6),cabo,tx+Math.cos(a)*.04,1.028,tz+Math.sin(a)*.04);f.rotation.set(Math.sin(a)*1.5,0,-Math.cos(a)*1.5)}}
  /* tábua e faca */
  const tb=contorno(.72,.48,.1);const furo=new T.Path();furo.absarc(.27,0,.04,0,Math.PI*2);tb.holes.push(furo);chapa(tb,.045,madeira,x+.52,1,z-.08);
  const lam=new T.Shape();lam.moveTo(-.22,0);lam.quadraticCurveTo(-.12,.075,.1,.06);lam.lineTo(.1,0);chapa(lam,.008,mat('#eef2f6',120),x+.45,1.048,z);
  cil(.025,.025,.17,preto,x+.635,1.067,z-.025).rotation.z=Math.PI/2;
  for(let i=0;i<3;i++)cil(.055,.055,.018,mat('#f0503e'),x+.34+i*.08,1.055,z-.2+i*.02);
  ['#f4c430','#c8332b','#f3ead2'].forEach((cor,i)=>{const px=x+.72+i*.19,pz=z-.36;lathe([[0,0],[.075,0],[.085,.03],[.085,.17],[.045,.22],[.045,.25]],mat(cor,60),px,1,pz);cil(.055,.055,.045,i?branco:preto,px,1.27,pz)});
  placa('SALAD','#6d7884',x,2.25,-7.9,1.8)}

 function fogao(){const x=-3,z=-7.4;
  for(const dx of[-1.85,1.85])for(const dz of[-.38,.38])cil(.07,.05,.18,inox,x+dx,.09,z+dz);
  chapa(contorno(3.96,.98,.14),.6,preto,x,.18,z);chapa(contorno(4.08,1.08,.16),.07,ferro,x,.78,z);
  const barra=(x1,y,z1,len,r,m,eixo)=>{cil(r,r,len,m,x1,y,z1,g,10).rotation[eixo]=Math.PI/2};
  barra(x,.7,z+.56,3.7,.025,inox,'z');
  for(let i=0;i<8;i++){const bx=x-1.75+i*.5;cil(.06,.06,.06,inox,bx,.55,z+.51).rotation.x=Math.PI/2}
  for(let i=0;i<4;i++){const bx=x-1.5+i;cil(.33,.33,.02,preto,bx,.86,z);
   const fora=aro(.21,.028,luz('#ff7a18'),bx,.885,z),dentro=aro(.11,.024,luz('#2f9dff'),bx,.89,z);k.chamas.push([fora,i],[dentro,i+.5]);
   for(let n=0;n<8;n++){const a=n*.785,c=add(G_('ConeGeometry',.025,.07,6),fora.material,bx+Math.cos(a)*.21,.91,z+Math.sin(a)*.21);k.chamas.push([c,i+n*.1])}
   /* grade */
   aro(.34,.018,ferro,bx,.94,z);barra(bx,.94,z,.68,.016,ferro,'z');barra(bx,.94,z,.68,.016,ferro,'x')}
  /* caldeirão fundo com alças */
  const cx=x-.5,cz=z-.03;lathe([[0,0],[.27,0],[.35,.07],[.37,.5],[.4,.54],[.37,.56],[.33,.52],[.32,.12],[0,.1]],mat('#9aa3ad',100,{side:T.DoubleSide}),cx,.95,cz);
  cil(.33,.33,.02,mat('#e8702a',40),cx,1.39,cz);for(let i=0;i<6;i++)bola(.035,mat(i%2?'#4cae3a':'#ffd23f'),cx+Math.cos(i)*.18,1.405,cz+Math.sin(i*2)*.18);
  for(const s of[-1,1]){const a=add(G_('TorusGeometry',.11,.025,8,20,Math.PI),ferro,cx+s*.37,1.34,cz);a.rotation.z=-s*Math.PI/2}
  for(let i=0;i<5;i++){const v=aro(.13,.022,luz('#ffffff'),cx,1.5,cz);v.castShadow=false;k.vapor.push([v,i/5])}
  /* coifa */
  const c=cil(.55,1.35,.55,preto,x,2.85,z-.05,g,4);c.rotation.y=Math.PI/4;c.scale.set(1.8,1,.6);cil(.3,.3,.8,ferro,x,3.5,z-.1)}

 function sorveteria(){const x=4.4,z=-7.4;
  for(const dx of[-.68,.68])for(const dz of[-.36,.36])cil(.07,.07,.12,escuro,x+dx,.06,z+dz);
  chapa(contorno(1.6,.98,.3),.8,branco,x,.12,z);chapa(contorno(1.66,1.04,.32),.08,rosa,x,.92,z);aro(.1,.025,rosa,x+.3,.55,z+.52).rotation.x=0;
  /* máquina vertical */
  const mx=x-.45,mz=z-.17;chapa(contorno(.66,.52,.18),1,branco,mx,1,mz);chapa(contorno(.7,.56,.2),.16,rosa,mx,2,mz);
  cil(.14,.2,.14,inox,mx,2.23,mz);bola(.09,rosa,mx,2.34,mz);
  cil(.075,.075,.14,inox,mx,1.66,mz+.32).rotation.x=Math.PI/2;cil(.055,.025,.14,inox,mx,1.57,mz+.37);
  cil(.018,.018,.22,inox,mx,1.8,mz+.37).rotation.x=.45;bola(.045,rosa,mx,1.9,mz+.42);
  cil(.17,.14,.03,escuro,mx,1.02,mz+.38);
  /* 3 cubas coloridas */
  ['#ff8cc0','#8a5232','#9fe3b4'].forEach((cor,i)=>{const px=x+.05+i*.29,pz=z-.22,m=mat(cor,30);cil(.135,.11,.12,inox,px,1.06,pz);
   bola(.11,m,px,1.11,pz).scale.y=.6;bola(.065,m,px+.02,1.18,pz-.01)});
  /* suporte de casquinhas */
  for(const dz of[0,.17]){const px=x+.6,pz=z+.12+dz;cil(.012,.012,.22,inox,px+.09,1.11,pz);aro(.08,.012,inox,px,1.22,pz);
   const c=add(G_('ConeGeometry',.085,.3,16),mat('#d99a45'),px,1.17,pz);c.rotation.x=Math.PI}
  placa('SORVETE','#e8357f',x,2.72,-7.9,1.5)}

 function passagem(){const x=-1.8,z=-4;
  chapa(contorno(9.8,.56,.2),.96,madeira2,x,.04,z);
  for(let i=0;i<40;i++)for(const s of[-1,1])cil(.085,.085,.94,madeira,x-4.72+i*.242,.51,z+s*.28,g,10);
  chapa(contorno(10.15,.95,.3),.1,madeira,x,1,z);
  for(const px of[-6.7,3.1]){cil(.065,.085,2,madeira2,px,2.1,z);bola(.11,ouro,px,3.18,z)}
  cil(.09,.09,9.9,madeira2,x,3.08,z).rotation.z=Math.PI/2;
  placa('PEDIDOS PRONTOS','#a8713d',-1.5,2.75,-4,3);
  for(const sx of SLOT){ /* prato de porcelana + luz do lugar */
   lathe([[0,.012],[.24,.012],[.34,.045],[.36,.052],[.33,.03],[.22,0],[0,0]],mat('#ffffff',140,{side:T.DoubleSide}),sx,1.1,z);aro(.35,.007,ouro,sx,1.152,z);
   cil(.06,.075,.04,ferro,sx+.55,1.12,z);const l=bola(.055,new T.MeshBasicMaterial({color:'#555'}),sx+.55,1.17,z);k.luzes.push(l)}
  const s=new T.Group();s.position.set(2.35,1.1,z);g.add(s);k.sino=s;
  cil(.24,.27,.05,madeira2,0,.025,0,s);lathe([[.23,0],[.22,.03],[.18,.14],[.12,.21],[0,.235]],ouro,0,.06,0,s);bola(.04,ouro,0,.32,0,s);
  k.farol=bola(.13,new T.MeshBasicMaterial({color:'#555'}),1.6,2.92,z);cil(.012,.012,.1,ferro,1.6,3.04,z)}

 function bancadasIngredientes(){for(const[x,z,w,d]of[[-8.45,-5.7,.7,2.5],[7.1,-7.4,3.4,.8]]){
  for(const a of[-1,1])for(const b of[-1,1])cil(.04,.04,1.02,inox,x+a*(w/2-.08),.51,z+b*(d/2-.08));
  chapa(contorno(w-.04,d-.04,.1),.04,inox,x,.35,z);chapa(contorno(w+.1,d+.1,.14),.09,madeira,x,1.01,z)}}

 salada();fogao();sorveteria();passagem();bancadasIngredientes();instanciar(g,k.sino);coz=k}
/* animação: chamas, vapor em anéis, luzes e sino */
function animarCozinha(t){const st=G.st,quente=st[0].dish!=null&&st[0].t<st[0].dur,pronto=st.some(s=>s.dish!=null&&s.t>=s.dur),noBalcao=G.slots.some(d=>d!=null);
 for(const[c,f]of coz.chamas){const p=Math.sin(t*9+f*4);c.scale.setScalar(1+p*(quente?.13:.06));c.material.opacity=(quente?.85:.6)+p*.15}
 for(const[v,o]of coz.vapor){const q=(t*(quente?.5:.25)+o)%1;v.position.y=1.48+q*.9;v.scale.setScalar(.5+q*1.4);v.material.opacity=(1-q)*(quente?.6:.25)}
 coz.luzes.forEach((l,i)=>l.material.color.set(G.slots[i]!=null?'#35ff5a':'#555'));
 coz.farol.material.color.set(noBalcao?'#35ff5a':pronto&&Math.sin(t*8)>0?'#ffd21f':'#555');
 coz.sino.rotation.z=noBalcao?Math.sin(t*10)*.07:0}
construirCozinha();
const fridge=()=>{box(1.3,2.4,1,'#eef7ff',-7.8,1.2,-7.3);box(.08,.8,.08,'#8899aa',-7.25,1.4,-6.76);solid(-7.8,-7.3,1.3,1)};fridge();
/* ---------- comida ---------- */
const DISH=[['🍔','Hambúrguer'],['🥗','Salada'],['🍨','Sorvete'],['🍲','Sopa']];
function food(t,p){const g=new T.Group();p.add(g);cyl(.23,.18,.035,'#fff',0,.02,0,g);
 if(t==0){cyl(.14,.13,.06,'#e59a3a',0,.07,0,g);cyl(.16,.16,.025,'#4cc43a',0,.11,0,g);cyl(.14,.14,.06,'#6e3216',0,.15,0,g);cyl(.15,.15,.015,'#ffd23f',0,.19,0,g);sph(.145,'#f2a234',0,.2,0,g,Math.PI/2)}
 if(t==1)for(let k=0;k<9;k++)sph(.065,['#4cc43a','#77d63f','#f0402e'][k%3],Math.cos(k*.8)*.12*(k<7),.08+(k>6)*.07,Math.sin(k*.8)*.12*(k<7),g);
 if(t==2){mesh(new T.CylinderGeometry(.13,.08,.12,16),'#8ce0ff',0,.1,0,g);sph(.09,'#ff8cc0',-.05,.2,0,g);sph(.09,'#fff1c0',.06,.2,0,g);sph(.08,'#8a4b2a',0,.28,0,g);sph(.03,'#e8213a',0,.37,0,g)}
 if(t==3){cyl(.18,.11,.13,'#e8453a',0,.1,0,g);cyl(.16,.16,.02,'#ffb52e',0,.17,0,g);sph(.04,'#4cc43a',.05,.19,.03,g)}
 return g}
/* ---------- mesas e pessoas ---------- */
const hits=[];function hit(o,x,y,z,w,h,d){const m=mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({visible:false}),x,y,z,S,false);m.userData=o;hits.push(m);return m}
const rounds=[];
const wood=tex(128,128,g=>{g.fillStyle='#b9773f';g.fillRect(0,0,128,128);g.strokeStyle='#8e5428';for(let i=4;i<128;i+=9){g.beginPath();g.moveTo(0,i);g.bezierCurveTo(40,i+6,80,i-6,128,i);g.stroke()}}),woodM=new T.MeshLambertMaterial({map:wood});
TAB.forEach(([x,z],i)=>{const c=['#c9333f','#2b74c4','#7d45b0'][i%3],g=new T.Group();g.position.set(x,0,z);S.add(g);
 cyl(.09,.12,.75,'#4a4f58',0,.38,0,g);cyl(.45,.5,.05,'#4a4f58',0,.03,0,g);
 box(1.3,.06,1.5,'#6e3f1f',0,.79,0,g);box(1.2,.05,1.4,woodM,0,.83,0,g);box(.34,.008,1.44,c,0,.858,0,g);for(const s of[-1,1])box(.025,.01,1.44,'#ffe9b0',s*.14,.861,0,g);
 box(.16,.07,.1,'#aab2bd',0,.9,-.06,g);box(.12,.1,.03,'#fff',0,.93,-.06,g);for(const[dz,k]of[[.07,'#fff'],[.14,'#333'],[-.17,'#d8352a']]){cyl(.028,.033,.1,k,0,.91,dz,g);sph(.022,'#c8ced6',0,.97,dz,g)}
 for(const s of[-1,1]){box(.55,.38,1.6,'#6e3f1f',s*1.12,.19,0,g);box(.58,.18,1.56,c,s*1.1,.47,0,g);box(.16,1.3,1.66,'#6e3f1f',s*1.52,.65,0,g);
  for(const k of[-.52,0,.52]){const e=cyl(.13,.13,.74,c,s*1.4,.93,k,g);e.scale.z=1.9;sph(.025,'#ffe27a',s*1.27,1,k,g)}cyl(.07,.07,1.66,c,s*1.5,1.33,0,g).rotation.x=Math.PI/2}
 solid(x,z,3.3,1.66)});
instanciar(S,coz.g);
const sombraM=new T.MeshBasicMaterial({map:tex(64,64,g=>{const q=g.createRadialGradient(32,32,4,32,32,32);q.addColorStop(0,'#0009');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,64,64)}),transparent:true,depthWrite:false}),chaoG=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function person(seed=1){let n=seed%2147483646+1;const pk=a=>a[(n=n*16807%2147483647)%a.length];const g=new T.Group(),shirt=pk(['#ffcc2e','#4aa6f0','#ff6f9f','#58c46a','#a56be8','#ff7a3a']),skin=pk(['#ffd2a8','#f2b688','#b97a4e']),hair=pk(['#5a2c14','#221a1a','#f2b632','#d9452c','#e4e4ee']),legs=[],arms=[];
 cyl(.2,.27,.6,shirt,0,.9,0,g);sph(.2,shirt,0,1.2,0,g);
 for(const s of[-1,1]){const l=new T.Group();l.position.set(s*.12,.62,0);g.add(l);cyl(.09,.08,.6,'#405a9a',0,-.28,0,l);box(.17,.1,.27,'#4a2b22',0,-.57,.06,l);legs.push(l);const a=new T.Group();a.position.set(s*.25,1.18,0);g.add(a);cyl(.065,.055,.5,shirt,s*.05,-.21,.03,a).rotation.z=s*.25;sph(.075,skin,s*.11,-.46,.03,a);arms.push(a)}
 const head=new T.Group();head.position.y=1.45;g.add(head);
 sph(.3,skin,0,.17,0,head);const h=sph(.325,hair,0,.21,-.035,head,Math.PI*.52);h.rotation.x=-.4;if(n%2)sph(.14,hair,0,.35,-.27,head);
 for(const s of[-1,1]){sph(.065,'#fff',s*.11,.18,.255,head);sph(.037,'#2b160e',s*.11,.18,.31,head);box(.11,.022,.02,hair,s*.11,.28,.285,head);sph(.045,'#ff8a8a',s*.18,.08,.235,head).scale.z=.3}
 sph(.035,skin,0,.1,.3,head);box(.11,.028,.02,'#a33a3a',0,.03,.285,head);const sm=new T.Mesh(chaoG,sombraM);sm.position.y=.046;sm.scale.set(.9,1,.9);g.add(sm);S.add(g);return{g,legs,arms,head,skin}}
/* cliente com celular */
function cliente(seed){const p=person(seed),f=new T.Group();p.g.add(f);
 const braco=cyl(.055,.05,.34,p.skin,.19,1.02,.2,f);braco.rotation.set(1.25,0,.45);sph(.07,p.skin,.11,.98,.36,f);
 const cel=new T.Group();cel.position.set(.09,1.08,.38);cel.rotation.x=.6;f.add(cel);box(.13,.22,.025,'#1c1f26',0,0,0,cel);mesh(new T.PlaneGeometry(.11,.19),new T.MeshBasicMaterial({color:'#9fd4ff'}),0,0,-.014,cel,false).rotation.y=Math.PI;
 const b=new T.Sprite(new T.SpriteMaterial({map:halo.map,color:'#4a90ff',blending:T.AdditiveBlending,depthWrite:false}));b.scale.set(.6,.6,1);b.position.set(.09,1.14,.34);f.add(b);
 if(touch)p.g.traverse(o=>o.castShadow=false);
 p.tel=on=>{f.visible=on;p.arms[1].visible=!on;p.head.rotation.x=on?.38:0};p.tel(false);return p}
function bubble(){const c=document.createElement('canvas');c.width=c.height=128;const t=new T.CanvasTexture(c),s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false}));s.renderOrder=5;s.scale.set(.75,.75,1);S.add(s);return{s,c,t}}
function paint(b,dish,p,n){const g=b.c.getContext('2d');g.clearRect(0,0,128,128);g.fillStyle='#fff';g.strokeStyle='#5a2e1c';g.lineWidth=5;g.beginPath();g.arc(64,54,48,0,7);g.fill();g.stroke();g.font='56px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(DISH[dish][0],64,58);g.font='900 24px system-ui';g.fillStyle='#5a2e1c';g.fillText('×'+n,96,82);g.fillStyle='#5a2e1c';g.fillRect(14,108,100,18);g.fillStyle=p>.5?'#3fd14a':p>.25?'#ffb52e':'#f0402e';g.fillRect(17,111,94*p,12);b.t.needsUpdate=true}
/* ---------- som ---------- */
let AC;function tone(f,d=.1,type='sine',v=.08,at=0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)}
const bell=()=>{tone(1320,.9,'sine',.12);tone(1980,.6,'sine',.06)},coin=()=>{tone(988,.1,'square',.05);tone(1319,.3,'square',.05,.09)},click=()=>tone(500,.06,'triangle',.1),audio=()=>{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()};
/* ---------- estações ---------- */
function label(text,x,y,z,w=.6){const t=tex(256,64,g=>{g.fillStyle='#fff8e6';g.fillRect(0,0,256,64);g.fillStyle='#5a2e1c';g.font='900 34px system-ui';g.textAlign='center';g.fillText(text,128,44)});const s=new T.Sprite(new T.SpriteMaterial({map:t}));s.position.set(x,y,z);s.scale.set(w,w/4,1);S.add(s);return s}
const COL=['#e8a44a','#c9333a','#ffd23f','#4cc43a','#f0402e','#d9933a','#fff6e0','#ff8a2e','#dfe4ee'];
ING_POS.forEach(([x,z],i)=>{box(.46,.16,.46,'#b9682f',x,1.18,z);for(let k=0;k<4;k++)sph(.1,COL[i],x+(k%2-.5)*.2,1.3,z+((k>>1)-.5)*.2);label(ING[i].join(' '),x,1.65,z);});
ST.forEach(([x,z],i)=>hit({k:'st',i},x,1.4,z,[3.4,2.4,1.6][i],1,1.2));
SLOT.forEach((x,i)=>{hit({k:'slot',i},x,1.3,-4,1,.6,.9)});
TAB.forEach(([x,z],i)=>hit({k:'table',i},x,.9,z,3.3,1.3,1.66));
counter(7.6,-2.1,1.4,.7,'#e8357f');box(.45,.3,.35,'#55606e',7.6,1.25,-2.15);box(.3,.2,.04,'#9ff0c0',7.6,1.5,-2);sign('CAIXA','#e8357f',7.6,2.2,-2.1,1.4);hit({k:'cash'},7.6,1.3,-2.1,1.5,1,.9);
cyl(.3,.24,.8,'#6b7a8c',4.1,.4,-4.2);solid(4.1,-4.2,.6,.6);hit({k:'trash'},4.1,.8,-4.2,.7,1,.7);label('🗑️ Lixo',4.1,1.05,-4.2);
const ring=mesh(new T.TorusGeometry(.4,.035,8,32),new T.MeshBasicMaterial({color:'#ffe23d'}),0,0,0,S,false);ring.rotation.x=Math.PI/2;
/* ---------- atendente do caixa ---------- */
const atd=person(4242);atd.g.position.set(7.6,0,-2.8);solid(7.6,-2.8,.6,.5);
box(.36,.62,.04,'#1f6f78',0,.82,.27,atd.g);box(.16,.12,.02,'#ffd34d',0,.85,.3,atd.g);sph(.33,'#1f6f78',0,.24,-.02,atd.head,Math.PI*.42);box(.34,.04,.22,'#1f6f78',0,.34,.32,atd.head);
const moedas=[];let festa=0;
function kaching(){festa=1.4;[1568,2093,2637].forEach((f,i)=>tone(f,.35,'triangle',.08,i*.07));tone(180,.08,'square',.05);
 for(let i=0;i<10;i++){const m=mesh(new T.CylinderGeometry(.07,.07,.018,12),'#ffd12e',7.6,1.45,-2.1,S,false);moedas.push({m,vx:(Math.random()-.5)*1.2,vy:1.6+Math.random()*1.4,t:0})}}
function caixa(dt){festa=Math.max(0,festa-dt);atd.g.scale.y=1+Math.sin(now*2.2)*.012;atd.head.rotation.y=festa?0:Math.sin(now*.7)*.5;
 atd.arms[0].rotation.z=festa?-2.5+Math.sin(now*14)*.35:0;atd.arms[1].rotation.x=festa?-1.1+Math.sin(now*18)*.3:0;
 for(let i=moedas.length-1;i>=0;i--){const c=moedas[i];c.t+=dt;c.vy-=3*dt;c.m.position.x+=c.vx*dt;c.m.position.y+=c.vy*dt;c.m.rotation.x+=9*dt;if(c.t>1){S.remove(c.m);c.m.geometry.dispose();moedas.splice(i,1)}}}
/* ---------- música e ambiente ---------- */
let bus,vol=1,passo=0,prox=0;
function nota(f,t,d,v,type='triangle'){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.02)}
function musica(){if(bus)return;bus=AC.createGain();bus.gain.value=vol;bus.connect(AC.destination);
 const buf=AC.createBuffer(1,AC.sampleRate*4,AC.sampleRate),d=buf.getChannelData(0);let u=0;for(let i=0;i<d.length;i++){u=(u+.02*(Math.random()*2-1))/1.02;d[i]=u*3.5}
 const ruido=(tipo,f,q,v)=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;s.loop=true;b.type=tipo;b.frequency.value=f;b.Q.value=q;g.gain.value=v;s.connect(b);b.connect(g);g.connect(bus);s.start(0,Math.random()*3);return{b,g}};
 ruido('lowpass',500,.5,.05);const vozes=[320,520,760,430].map(f=>({f,...ruido('bandpass',f,6,0)}));
 /* Dm7 G7 Cmaj7 A7 */
 const AC4=[[293.7,349.2,440,523.3],[246.9,349.2,392,493.9],[261.6,329.6,392,493.9],[277.2,329.6,392,440]],BX=[[73.4,110],[98,73.4],[65.4,98],[110,82.4]],col=.214;prox=AC.currentTime+.1;
 setInterval(()=>{if(prox<AC.currentTime)prox=AC.currentTime+.05;while(prox<AC.currentTime+.4){const c=passo>>3&3,s=passo&7,t=prox;
  if(s==0||s==4)nota(BX[c][s?1:0],t,.6,.09,'sine');if(s==3||s==7)nota(BX[c][s==3?1:0],t,.18,.05,'sine');
  if([0,3,6].includes(s))AC4[c].forEach((f,i)=>nota(f,t+i*.012,.3,.018));
  if([1,4,6].includes(s)&&passo%64>15&&Math.random()<.6)nota(rnd(AC4[c])*2,t,.5,.022,'sine');
  nota(s%2?5200:6400,t,.03,s%2?.006:.003,'square');
  for(const v of vozes){v.g.gain.setTargetAtTime(Math.random()<.55?Math.random()*.09:0,t,.07);v.b.frequency.setTargetAtTime(v.f*(.8+Math.random()*.5),t,.05)}
  passo++;prox+=col}},100)}
$('som').onclick=()=>{audio();musica();vol=vol==1?.4:vol?0:1;bus.gain.value=vol;$('som').textContent=vol==1?'🔊':vol?'🔉':'🔇'};
/* ---------- mão e bandeja ---------- */
const V=new T.Scene(),vc=new T.PerspectiveCamera(55,1,.05,10);V.add(new T.HemisphereLight('#fff6e0','#c98a5a',.9));const vl=new T.DirectionalLight('#fff',.35);vl.position.set(-1,2,1);V.add(vl);
const hand=new T.Group();V.add(hand);const arm=cyl(.07,.1,.6,'#fff8f0',.13,-.17,.24,hand);arm.rotation.set(-1.05,0,-.4);sph(.075,'#f2b688',0,-.045,.03,hand).scale.set(1.3,.6,1.2);
cyl(.29,.26,.025,'#cfd9e6',0,0,0,hand);const dome=new T.Group();hand.add(dome);sph(.22,'#e6eef8',0,.015,0,dome,Math.PI/2);sph(.035,'#ffd34d',0,.25,0,dome);
/* ---------- rede ---------- */
let role,G,send=()=>{},run=false,joined=false,yaw=0,pitch=-.15,target=null,bob=0,toastT=0,now=0,sent=0,handKey='',handObj=new T.Group();hand.add(handObj);
const pos=new T.Vector3(),keys={},seen=new Map(),ray=new T.Raycaster();ray.far=3.3;
const toast=t=>{$('toast').textContent=t;toastT=2};
function receive(m){if(m.t=='state'){G=m.s;return}if(m.t!='ev'||(m.to&&m.to!=role))return;toast(m.msg);if(m.fx)voar(m.fx);if(m.snd=='pop')click();else if(m.snd=='bell')bell();else if(m.snd=='kaching')kaching();else if(m.snd=='coin')coin();else tone(180,.2,'sawtooth',.05)}
function start(){joined=true;const c=role=='cook';pos.set(c?-1:0,1.65,c?-5.7:6.6);$('cmd').style.display=c?'':'none';modal();lock()}
const tique=fn=>{new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),66)']))).onmessage=fn};
function online(room,create){const so=io(window.location.origin);so.on('msg',receive);so.on('disconnect',r=>{if(r=='io client disconnect')return;joined=false;modal('<h2>Conexão perdida</h2><button data-reload>Recarregar</button>')});send=m=>so.emit('msg',m);so.emit('join',{room,role,create},err=>err?(so.disconnect(),lobby(err)):start())}
function local(room,create){const ch=new BroadcastChannel('rest-'+room),me=Math.random().toString(36).slice(2);let game=null,found=false;const peers={};
 const out=m=>{ch.postMessage({from:'host',m});receive(m)};
 ch.onmessage=({data:d})=>{if(game){if(d.who)ch.postMessage({host:1});else if(d.join){const ok=game.join(d.join);if(ok)peers[d.id]=d.join;ch.postMessage({to:d.id,ok})}else if(d.bye&&peers[d.id]){game.leave(peers[d.id]);delete peers[d.id]}else if(peers[d.id]&&d.m){const e=game.handle(peers[d.id],d.m);if(e)out(e)}return}
  if(d.host&&!found){found=true;if(create){ch.close();lobby('Esse código já está em uso.')}else ch.postMessage({join:role,id:me})}else if(d.to==me){if(d.ok)start();else{ch.close();lobby('Esse papel já está ocupado nessa sala.')}}else if(d.from=='host'&&joined)receive(d.m);else if(d.closed){joined=false;modal('<h2>A janela anfitriã foi fechada</h2><button data-reload>Recarregar</button>')}};
 send=m=>game?(e=>e&&out(e))(game.handle(role,m)):ch.postMessage({id:me,m});
 addEventListener('pagehide',()=>{try{ch.postMessage(game?{closed:1}:{bye:1,id:me})}catch(e){}});ch.postMessage({who:1});
 setTimeout(()=>{if(found)return;if(!create){ch.close();return lobby('Sala não encontrada. Quem criou precisa entrar primeiro.')}game=new Game();game.join(role);start();tique(()=>{game.tick(.066).forEach(out);out({t:'state',s:JSON.parse(JSON.stringify(game.snap()))})})},500)}
/* solo: a partida roda nesta aba e a IA assume o outro papel */
function solo(){const game=new Game(),bot=role=='cook'?'waiter':'cook';game.join(role);game.join(bot);let espera=0;
 send=m=>{const e=game.handle(role,m);if(e)receive(e)};start();
 tique(()=>{if(!run)return;game.tick(.066).forEach(receive);espera=ia(game,bot,espera);receive({t:'state',s:JSON.parse(JSON.stringify(game.snap()))})})}
function ia(g,r,espera){const p=g.p[r],o=plano(g);let a=null;
 if(r=='cook'){const q=o.find(q=>!q.status&&g.st[q.st].dish==null);if(q)a={k:'st',i:q.st,x:ST[q.st][0],z:-5.7}}
 else{const h=g.hand.waiter[0],mesa=i=>({k:'table',i,x:TAB[i][0]+(TAB[i][0]<0?2.2:-2.2),z:TAB[i][1]}),balcao=i=>({k:'slot',i,x:SLOT[i],z:-3.2});
  if(h){const c=g.c.find(c=>c.state=='wait'&&c.dish===h.d),vaga=g.slots.indexOf(null);a=c?mesa(c.tab):vaga>=0?balcao(vaga):{k:'trash',x:4.1,z:-3.4}}
  else{const q=o.find(q=>q.status=='balcao'&&q.c.state=='wait');if(q)a=balcao(q.slot)}}
 if(!a)return 0;
 /* garçom anda pelo corredor central para não atravessar os sofás */
 let x=a.x,z=a.z;if(r=='waiter'&&Math.abs(p.z-a.z)>.15){z=Math.abs(p.x)>.15?p.z:a.z;x=0}
 const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);
 if(d>.05){const n=Math.min(d,.18);p.x+=dx/d*n;p.z+=dz/d*n;p.yaw=Math.atan2(-dx,-dz);return 0}
 if(Math.hypot(a.x-p.x,a.z-p.z)>.2)return 0;
 if((espera+=.066)<.7)return espera;const e=g.handle(r,{t:'act',k:a.k,i:a.i});if(e)receive(e);return 0}
/* ---------- controles ---------- */
let jx=0,jy=0,look=null;const cv=R.domElement,turn=(x,y,s)=>{yaw-=x*s;pitch=Math.max(-1.1,Math.min(1,pitch-y*s))};
const lock=()=>{if(!touch&&cv.requestPointerLock){const p=cv.requestPointerLock();p&&p.catch&&p.catch(()=>{})}};
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code=='KeyE'&&!e.repeat)act()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
cv.addEventListener('pointerdown',e=>{if(!run)return;look={id:e.pointerId,x:e.clientX,y:e.clientY};if(!touch){if(document.pointerLockElement)act();else lock()}});
addEventListener('pointermove',e=>{if(!run)return;if(document.pointerLockElement)turn(e.movementX,e.movementY,.0024);else if(look&&e.pointerId==look.id){turn(e.clientX-look.x,e.clientY-look.y,.006);look.x=e.clientX;look.y=e.clientY}});
const end=e=>{if(look&&e.pointerId==look.id)look=null};addEventListener('pointerup',end);addEventListener('pointercancel',end);
const joy=$('joy');let jid=null;const stick=e=>{if(e.pointerId!==jid)return;const r=joy.getBoundingClientRect();let x=(e.clientX-r.left-60)/45,y=(e.clientY-r.top-60)/45;const l=Math.max(1,Math.hypot(x,y));jx=x/l;jy=y/l;joy.firstChild.style.transform=`translate(${jx*35}px,${jy*35}px)`};
const unstick=e=>{if(e.pointerId!==jid)return;jid=null;jx=jy=0;joy.firstChild.style.transform=''};
joy.onpointerdown=e=>{jid=e.pointerId;joy.setPointerCapture(jid);stick(e)};joy.onpointermove=stick;joy.onpointerup=joy.onpointercancel=unstick;
$('act').onpointerdown=e=>{e.preventDefault();audio();act()};
if(touch){joy.style.display=$('act').style.display='block'}
function act(){if(run&&target)send({t:'act',...target.userData})}
/* ---------- sincronização visual ---------- */
const avatar={};
function sync(dt){const k=Math.min(1,dt*12),ids=new Set;
 for(const c of G.c){ids.add(c.id);let v=seen.get(c.id);
  if(!v){v={m:c.m.map((_,i)=>cliente(c.id*7919+i*131)),b:bubble(),food:[]};v.m.forEach((p,i)=>p.g.position.set(c.m[i].x,0,c.m[i].z));seen.set(c.id,v)}
  const[tx,tz]=TAB[c.tab];
  v.m.forEach((q,i)=>{const m=c.m[i],p=q.g.position;q.g.visible=m.vis;p.x+=(m.x-p.x)*k;p.z+=(m.z-p.z)*k;q.g.rotation.y=m.ry;
   q.legs.forEach((o,j)=>o.rotation.x=m.sit?-1.5:m.moving?Math.sin(now*9+(i+j)*Math.PI)*.6:0);
   q.tel((c.state=='wait'||c.state=='pay'&&!m.moving)&&(c.id+i)%2==0);if(c.state=='eat')q.head.rotation.x=Math.max(0,Math.sin(now*6+i))*.25});
  v.b.s.visible=c.state=='wait';const nivel=Math.ceil(c.pat*20);if(nivel!==v.q){v.q=nivel;paint(v.b,c.dish,c.pat,c.n)}v.b.s.position.set(tx,2.3,tz);
  if(c.state=='eat'&&!v.food.length)v.food=v.m.map((_,i)=>{const f=food(c.dish,S);f.position.set(tx+(i<2?-.4:.4),.86,tz+(i%2?.4:-.4));f.scale.setScalar(.85);return f});
  if(c.state!='eat'&&v.food.length){S.remove(...v.food);v.food=[]}}
 for(const[id,v]of seen)if(!ids.has(id)){S.remove(v.b.s,...v.m.map(p=>p.g),...v.food);seen.delete(id)}
 slotV.forEach((o,i)=>put(o,G.slots[i],SLOT[i],1.13,-4));
 stV.forEach((o,i)=>{const s=G.st[i],{x,y,z}=coz.prato[i],done=s.dish!=null&&s.t>=s.dur;put(o,done?s.dish:null,x,y,z);
  o.bar.visible=s.dish!=null&&!done;o.bar.position.set(x,y+.75,z);o.bar.scale.set(Math.max(.01,s.t/s.dur),.09,1)});
 for(const r of['waiter','cook']){const d=G.p[r];let a=avatar[r];if(!a){a=avatar[r]=person(r=='cook'?11:23);if(r=='cook'){cyl(.2,.18,.28,'#fff',0,2,0,a.g);sph(.25,'#fff',0,2.17,0,a.g)}}
  a.g.visible=!!d&&r!=role;if(!d)continue;const p=a.g.position,m=Math.hypot(d.x-p.x,d.z-p.z)>.04;p.x+=(d.x-p.x)*k;p.z+=(d.z-p.z)*k;a.g.rotation.y=d.yaw+Math.PI;a.legs.forEach((l,i)=>l.rotation.x=m?Math.sin(now*9+i*Math.PI)*.6:0)}
 const h=G.hand[role],key=JSON.stringify(h);if(key!=handKey){handKey=key;hand.remove(handObj);handObj=new T.Group();hand.add(handObj);h.forEach((it,i)=>it.d!=null?food(it.d,handObj):sph(.08,COL[it.i],(i-(h.length-1)/2)*.18,.09,0,handObj));dome.visible=!h.length&&role=='waiter'}}
function put(o,d,x,y,z){if(o.d!==d){if(o.m)S.remove(o.m);o.d=d;o.m=d==null?null:food(d,S)}if(o.m)o.m.position.set(x,y,z)}
const slotV=[0,1,2,3].map(()=>({d:null})),stV=[0,1,2].map(()=>{const bar=new T.Sprite(new T.SpriteMaterial({color:'#3fd14a'}));bar.visible=false;S.add(bar);return{d:null,bar}});
const NOME=['Fogão','Salada','Sorveteira'];
function comandas(){const o=plano(G),txt={balcao:'✅ NO BALCÃO',garcom:'🏃 com o garçom',fazendo:'⏳ preparando',pronto:'✅ PRONTO'};
 $('cmd').innerHTML=o.map((q,n)=>`<div${n?'':' style="border-color:#f0402e;box-shadow:0 0 12px #ffd21f"'}><b>Mesa ${q.c.tab+1}</b> · 👥${q.c.n} · ⏱ ${Math.ceil(q.c.pat*PAT(G))}s<br>${DISH[q.dish].join(' ')}<br>${txt[q.status]||'👉 '+(touch?'Toque':'E / Clique')+': '+NOME[q.st]}</div>`).join('')||'<div>Sem comandas</div>'}
const livre=i=>G.st[i].dish==null&&plano(G).some(q=>q.st==i&&!q.status);
function describe(u){const h=G.hand[role],c=role=='cook';
 if(u.k=='st'){if(!c)return'';const s=G.st[u.i];if(s.dish!=null)return s.t<s.dur?'Preparando…':'Balcão cheio';const q=plano(G).find(q=>q.st==u.i&&!q.status);return q?'Preparar '+DISH[q.dish][1]:''}
 if(c)return'';
 if(u.k=='slot'){const d=G.slots[u.i];if(h.length)return d==null?'Devolver ao balcão':'';if(d==null)return'';const q=plano(G).find(q=>q.slot==u.i);return'Pegar '+DISH[d][1]+(q?' · Mesa '+(q.c.tab+1):'')}
 if(u.k=='table'){const q=G.c.find(q=>q.tab==u.i&&q.state=='wait');return q?'Mesa '+(u.i+1)+': '+DISH[q.dish][1]:''}
 if(u.k=='cash')return G.c.some(q=>q.state=='pay'&&q.front)?'Cobrar cliente':'';
 return h.length?'Jogar fora':''}
/* cozinheiro perto da estação certa nem precisa mirar */
function perto(){let best=null,min=2.5;[2,1.2,.8].forEach((m,i)=>{const d=Math.hypot(Math.max(0,Math.abs(pos.x-ST[i][0])-m),pos.z-ST[i][1]);if(d<min&&livre(i)){min=d;best=i}});return best==null?null:hits.find(o=>o.userData.k=='st'&&o.userData.i===best)}
/* ---------- destaques ---------- */
function cartaz(w,h){const c=document.createElement('canvas');c.width=256;c.height=128;const t=new T.CanvasTexture(c),s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false}));s.scale.set(w,h,1);s.renderOrder=6;s.visible=false;S.add(s);let last;
 return{s,escreve(a,b,cor){const key=a+b+cor;if(key==last)return;last=key;const g=c.getContext('2d');g.clearRect(0,0,256,128);g.fillStyle=cor;g.fillRect(4,4,248,120);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(4,4,248,120);g.fillStyle='#fff';g.textAlign='center';g.font='900 56px system-ui';g.fillText(a,128,66);g.font='900 26px system-ui';g.fillText(b,128,108);t.needsUpdate=true}}}
const brilho=new T.MeshBasicMaterial({color:'#ffe23d',transparent:true});
const marcas=[[4.15,1.16,.88],[2.55,1.14,1.02],[1.74,1.14,1.02]].map(([w,d,y],i)=>{const g=new T.Group();g.position.set(ST[i][0],y,-7.4);S.add(g);
 for(const s of[-1,1]){mesh(new T.CylinderGeometry(.035,.035,w,8),brilho,0,0,s*d/2,g,false).rotation.z=Math.PI/2;mesh(new T.CylinderGeometry(.035,.035,d,8),brilho,s*w/2,0,0,g,false).rotation.x=Math.PI/2}
 const c=cartaz(1,.5);c.s.position.set(ST[i][0],2.15,-6.95);return{g,c}});
const passes=SLOT.map(x=>{const luz=new T.Sprite(halo);luz.position.set(x,1.3,-4);S.add(luz);const aro=mesh(new T.TorusGeometry(.42,.035,8,32),brilho,x,1.16,-4,S,false);aro.rotation.x=Math.PI/2;const c=cartaz(.7,.35);c.s.position.set(x,1.8,-4);return{luz,aro,c}});
function destaques(){const o=plano(G),urg=o.find(q=>q.status!='balcao'&&q.status!='garcom'),p=1+Math.sin(now*7)*.15;brilho.opacity=.75+Math.sin(now*7)*.25;
 marcas.forEach((m,i)=>{const s=G.st[i],l=o.filter(q=>q.st==i),feitos=l.filter(q=>q.status).length,pronto=l.length&&l.every(q=>q.status&&q.status!='fazendo');
  m.g.visible=role=='cook'&&!!urg&&urg.st==i;m.c.s.visible=role=='cook'&&(l.length>0||s.dish!=null);
  const fazendo=s.dish!=null&&s.t<s.dur;
  m.c.escreve(pronto?'PRONTO':feitos+'/'+l.length,fazendo?'preparando…':livre(i)?(touch?'👆 Toque':'[E] / Clique'):'',pronto?'#1f9d3a':livre(i)?'#e8761a':'#55606e')});
 passes.forEach((v,i)=>{const d=G.slots[i],q=o.find(q=>q.slot==i);v.luz.visible=v.aro.visible=v.c.s.visible=d!=null;if(d==null)return;v.luz.scale.setScalar(1.2*p);v.aro.scale.setScalar(p);
  v.c.escreve(q?'MESA '+(q.c.tab+1):'SOBRA',DISH[d][1],q?'#1f9d3a':'#55606e')})}
/* ímã: ingredientes 3D voam do estoque até a estação */
const voando=[];
function voar({st,ing}){ing.forEach((n,j)=>{const m=mesh(new T.SphereGeometry(.11,12,10),COL[n],ING_POS[n][0],1.3,ING_POS[n][1],S,false);voando.push({m,de:m.position.clone(),para:coz.prato[st],t:-j*.12})})}
function voo(dt){for(let i=voando.length-1;i>=0;i--){const v=voando[i];v.t+=dt*1.8;const q=Math.max(0,Math.min(1,v.t));v.m.position.lerpVectors(v.de,v.para,q);v.m.position.y+=Math.sin(q*Math.PI)*1.1;if(q==1){S.remove(v.m);v.m.geometry.dispose();voando.splice(i,1)}}}
let cmdT=0;
function update(dt){now+=dt;if((toastT-=dt)<0)$('toast').textContent='';if(!G||!joined)return;
 let mx=(keys.KeyD?1:0)-(keys.KeyA?1:0)+jx,mz=(keys.KeyS?1:0)-(keys.KeyW?1:0)+jy;const len=Math.hypot(mx,mz),mov=run&&len>.08;
 if(mov){const v=3.4*dt*Math.min(1,len)/len,dx=(mx*Math.cos(yaw)+mz*Math.sin(yaw))*v,dz=(mz*Math.cos(yaw)-mx*Math.sin(yaw))*v,free=(x,z)=>Math.abs(x)<8.6&&(role=='cook'?z>-7.6&&z<-4.45:z>-3.5&&z<7.6)&&!rounds.some(r=>Math.hypot(x-r[0],z-r[1])<r[2]+.25)&&!solids.some(s=>x>s[0]-.25&&x<s[1]+.25&&z>s[2]-.25&&z<s[3]+.25);
  if(free(pos.x+dx,pos.z))pos.x+=dx;if(free(pos.x,pos.z+dz))pos.z+=dz;const o=Math.floor(bob/Math.PI);bob+=dt*9;if(Math.floor(bob/Math.PI)!=o)tone(95,.07,'triangle',.07)}
 if((sent+=dt)>.066){sent=0;send({t:'move',x:pos.x,z:pos.z,yaw})}
 const by=mov?Math.sin(bob*2)*.035:0;cam.position.set(pos.x,1.65+by,pos.z);cam.rotation.set(pitch,yaw,0);const a=Math.min(1,cam.aspect/1.4);hand.position.set(.34*a+Math.sin(bob)*.018,-.33+by*.5,-.85);hand.scale.setScalar(.6+.4*a);
 sync(dt);destaques();voo(dt);caixa(dt);$('money').textContent=G.money;$('xp').textContent=G.xp;$('lv').textContent=G.level;document.querySelector('#bar i').style.width=G.xp/(G.level*75)*100+'%';
 if(role=='cook'&&(cmdT+=dt)>.25){cmdT=0;comandas()}
 ray.setFromCamera({x:0,y:0},cam);const t=ray.intersectObjects(hits).find(h=>describe(h.object.userData));target=t?t.object:role=='cook'?perto():null;ring.visible=!!target;if(target)ring.position.set(target.position.x,target.userData.k=='table'?.9:1.14,target.position.z);
 $('dot').className=target?'on':'';$('msg').textContent=target?describe(target.userData)+(touch?'':'  [E / clique]'):'';
 animarCozinha(now)}
/* ---------- luzes práticas ---------- */
const solta=(geo,m,l)=>{const im=new T.InstancedMesh(geo,m,l.length),o=new T.Object3D;l.forEach(([x,y,z,sx=1,sz=sx],i)=>{o.position.set(x,y,z);o.scale.set(sx,1,sz);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.frustumCulled=false;S.add(im);return im};
const aditivo=(cor,op)=>new T.MeshBasicMaterial({map:halo.map,color:cor,opacity:op,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
solta(chaoG,sombraM,[...TAB.map(([x,z])=>[x,.047,z,4.2,2.6]),[-3,.012,-7.3,5,2],[1.6,.012,-7.3,3.2,2],[4.4,.012,-7.3,2.4,2],[-1.8,.012,-4,11.5,1.8]]);
const pocas=[];for(const x of[-5,0,5])for(const z of[0,4.3])pocas.push([x,.052,z,3.6]);solta(chaoG,aditivo('#ffb45a',.3),pocas);
solta(chaoG,aditivo('#ffc46a',.45),TAB.map(([x,z])=>[x,.868,z,1.3]));
/* velas nas mesas */
solta(new T.CylinderGeometry(.035,.04,.09,10),M('#fff3d6'),TAB.map(([x,z])=>[x+.14,.91,z+.3]));
const velas=solta(new T.SphereGeometry(.025,8,8),new T.MeshBasicMaterial({color:'#fff6b0'}),TAB.map(([x,z])=>[x+.14,.99,z+.3]));
/* varal de lâmpadas nas paredes laterais */
const bulbos=[];for(const x of[-8.8,8.8])for(let i=0;i<30;i++)bulbos.push([x,3.55-Math.abs(Math.sin(i*Math.PI/5))*.22,-3.5+i*.38]);
const varal=solta(new T.SphereGeometry(.055,8,8),new T.MeshBasicMaterial({color:'#fff'}),bulbos);bulbos.forEach((_,i)=>varal.setColorAt(i,new T.Color(['#fff1a8','#ffb070','#ff8fb0','#a8e4ff'][i%4])));
const pontual=(cor,i,d,x,y,z)=>{const l=new T.PointLight(cor,i,d);l.position.set(x,y,z);S.add(l);return l};
const luzFogo=pontual('#ff7a22',.5,4,-3,1.7,-6.8);pontual('#ffd9a0',.3,5,-1.8,2.4,-4.4);if(!touch)pontual('#ff8ac0',.35,3.5,4.4,2,-6.7);
/* ---------- partículas ---------- */
function nuvem(n,cor,tam,nasce){const a=new Float32Array(n*3),g=new T.BufferGeometry;for(let i=0;i<n;i++)a.set(nasce(i),i*3);g.setAttribute('position',new T.BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({color:cor,size:tam,map:halo.map,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;S.add(p);return{p,a,n}}
const acaso=(a,b)=>a+Math.random()*(b-a);
const poeira=nuvem(touch?120:280,'#ffe2a8',.045,()=>[acaso(-8.5,8.5),acaso(.3,3.6),acaso(-3.5,7.5)]);
const faiscas=nuvem(40,'#ff9a2e',.07,()=>[acaso(-4.6,-1.4),acaso(.9,1.9),acaso(-7.6,-7.2)]);
const estrelas=nuvem(48,'#fff27a',.09,i=>[SLOT[i%4],-9,-4]);
function efeitos(t,dt){const mexe=(c,fn)=>{for(let i=0;i<c.n;i++)fn(i*3,c.a,i);c.p.geometry.attributes.position.needsUpdate=true};
 mexe(poeira,(j,a,i)=>{a[j]+=Math.sin(t*.4+i)*dt*.08;a[j+1]-=dt*.05;if(a[j+1]<.2)a[j+1]=3.6});
 faiscas.p.visible=!!G&&G.st[0].dish!=null;mexe(faiscas,(j,a,i)=>{a[j+1]+=dt*(.4+i%5*.12);if(a[j+1]>2){a[j+1]=.9;a[j]=acaso(-4.6,-1.4)}});
 mexe(estrelas,(j,a,i)=>{const s=i%4,f=(t*.7+i*.137)%1,ang=i*2.4+t;a[j]=SLOT[s]+Math.cos(ang)*.36;a[j+1]=G&&G.slots[s]!=null?1.15+f*.6:-9;a[j+2]=-4+Math.sin(ang)*.36});
 luzFogo.intensity=(faiscas.p.visible?.85:.4)+Math.sin(t*17)*.08+Math.sin(t*29)*.05;velas.material.color.setHSL(.13,1,.74+Math.sin(t*11)*.07)}
/* ---------- bloom e cor ---------- */
const Alvo=R.capabilities.isWebGL2?T.WebGLMultisampleRenderTarget:T.WebGLRenderTarget,cena=new Alvo(2,2),ba=new T.WebGLRenderTarget(2,2),bb=ba.clone();
const tela2=new T.Scene,orto=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2));tela2.add(quad);
const passe=(corpo,u)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t,b;uniform vec2 d;varying vec2 v;void main(){'+corpo+'}'});
const claro=passe('vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c*smoothstep(.8,1.,dot(c,vec3(.3,.55,.15))),1.);',{t:{value:cena.texture}});
const borra=passe('vec3 c=texture2D(t,v).rgb*.227;for(int i=1;i<5;i++){float w=i==1?.195:i==2?.122:i==3?.054:.016;c+=(texture2D(t,v+d*float(i)).rgb+texture2D(t,v-d*float(i)).rgb)*w;}gl_FragColor=vec4(c,1.);',{t:{value:null},d:{value:new T.Vector2}});
/* brilho + contraste, saturação, tom quente e vinheta */
const final=passe('vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*.75;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.14);c=(c-.5)*1.07+.5;c*=vec3(1.04,1.,.94);c*=1.-.45*dot(v-.5,v-.5);gl_FragColor=vec4(c,1.);',{t:{value:cena.texture},b:{value:ba.texture}});
function redim(){const s=R.getDrawingBufferSize(new T.Vector2);cena.setSize(s.x,s.y);ba.setSize(s.x>>2,s.y>>2);bb.setSize(s.x>>2,s.y>>2)}
let fxOn=true;$('fx').onclick=()=>{fxOn=!fxOn;$('fx').style.opacity=fxOn?1:.5};
function pinta(m,alvo){quad.material=m;R.setRenderTarget(alvo);R.render(tela2,orto)}
function desenhar(){R.setRenderTarget(fxOn?cena:null);R.clear();R.render(S,cam);if(!fxOn)return;pinta(claro,ba);
 for(const r of[1,2]){borra.uniforms.t.value=ba.texture;borra.uniforms.d.value.set(r/ba.width,0);pinta(borra,bb);borra.uniforms.t.value=bb.texture;borra.uniforms.d.value.set(0,r/ba.height);pinta(borra,ba)}
 pinta(final,null)}
/* ---------- menus ---------- */
function modal(h){run=!h;$('modal').style.display=h?'grid':'none';$('card').innerHTML=h||'';if(h){for(const k in keys)keys[k]=0;jx=jy=0;look=null;document.exitPointerLock&&document.exitPointerLock()}}
let codigo='';
const papeis=(acao)=>`<button data-acao="${acao}" data-role="waiter">🧑‍💼 Garçom</button><button data-acao="${acao}" data-role="cook">👩‍🍳 Cozinheiro</button>`;
function lobby(err=''){modal(`<h1>🍔 Restaurante dos Dois</h1><p style="color:#c22">${err}</p><button class="big" data-acao="solo">🎮 Jogar Sozinho</button><p>Meu papel: <select id="meu"><option value="waiter">Garçom</option><option value="cook">Cozinheiro</option></select></p><button class="big alt" data-go2="amigo">🤝 Jogar com Amigo</button>`)}
function tela(t){const teste=`<p><label><input type="checkbox" id="loc" style="width:auto" ${window.io?'':'checked disabled'}> Teste local (2 abas no mesmo navegador)</label></p>`;
 if(t=='amigo')modal('<h2>Jogar com Amigo</h2><button class="big" data-go2="criar">➕ Criar Sala</button><button class="big alt" data-go2="entrar">🔑 Entrar na Sala</button><button data-go2="inicio">Voltar</button>');
 else if(t=='criar'){codigo=String(1000+Math.random()*9000|0);modal(`<h2>Sua sala</h2><div class="code">#${codigo}</div><button data-copiar>📋 Copiar ID</button><p>Escolha seu papel e entre. Depois seu amigo entra com esse ID.</p>${teste}${papeis('criar')}<br><button data-go2="amigo">Voltar</button>`)}
 else if(t=='entrar')modal(`<h2>Entrar na Sala</h2><p>ID <input id="room" inputmode="numeric" placeholder="#4821" maxlength="6"></p>${teste}${papeis('entrar')}<br><button data-go2="amigo">Voltar</button>`);
 else lobby()}
function copiar(txt){const velho=()=>{const a=document.createElement('textarea');a.value=txt;document.body.append(a);a.select();document.execCommand('copy');a.remove()};navigator.clipboard?navigator.clipboard.writeText(txt).catch(velho):velho();}
const menu=()=>joined&&modal('<h2>Menu</h2><p>A partida continua para o outro jogador.</p><button data-go>▶ Voltar</button>');
const shop=()=>joined&&G&&modal('<h2>🛒 Loja</h2>'+[['cook','🔥 Fogão rápido',80],['calm','🌸 Clientes pacientes',70],['tip','💝 Gorjetas',100]].map(([id,n,p])=>`<div class="it">${n} (${G.up[id]}/3)<button data-buy="${id}" ${G.up[id]>=3||G.money<p*(G.up[id]+1)?'disabled':''}>R$ ${p*(G.up[id]+1)}</button></div>`).join('')+'<button data-go>Voltar</button>');
$('pause').onclick=menu;$('shop').onclick=shop;
$('card').onclick=e=>{const b=e.target.closest('button');if(!b)return;audio();musica();click();const d=b.dataset;
 if(d.go2)tela(d.go2);
 else if('copiar'in d){copiar(codigo);b.textContent='✅ Copiado!'}
 else if(d.acao=='solo'){role=$('meu').value;solo()}
 else if(d.acao){role=d.role;const criar=d.acao=='criar',sala=criar?codigo:$('room').value.replace(/\D/g,'');if(!sala)return toast('Digite o ID da sala');const loc=$('loc').checked;$('sala').textContent=' · Sala #'+sala;modal('Entrando…');loc?local(sala,criar):online(sala,criar)}
 else if(d.buy){send({t:'buy',id:d.buy});modal();lock()}else if('reload'in d)location.reload();else{modal();lock()}};
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&run&&!touch)menu()});
function size(){R.setSize(innerWidth,innerHeight);cam.aspect=vc.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?82:70;cam.updateProjectionMatrix();vc.updateProjectionMatrix();redim()}
addEventListener('resize',size);size();lobby();
let last=0;R.setAnimationLoop(ms=>{const dt=Math.min(.05,(ms-last)/1000);last=ms;update(dt);efeitos(ms/1000,dt);desenhar();R.clearDepth();R.render(V,vc)});
</script></body></html>
