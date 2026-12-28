/* Regras do jogo: rodam no servidor (ou na aba anfitriã, no teste local) */
(function(E){
const ING=[['🍞','Pão'],['🥩','Carne'],['🧀','Queijo'],['🥬','Alface'],['🍅','Tomate'],['🔻','Casquinha'],['🥛','Creme'],['🥕','Legumes'],['🧂','Tempero']];
const REC=[{st:0,ing:[0,1,2],dur:3},{st:1,ing:[3,3,4],dur:2},{st:2,ing:[5,6],dur:2},{st:0,ing:[7,7,8],dur:3}];
/* [x, z, rotação]: esquerda abre em leque para o corredor; direita é espelhada */
const TAB=[[-5.2,-1.5,0],[-5.2,1.8,0],[-5.2,5.1,0],[5,-.3,0],[5,2.8,0],[5,5.9,0]];
const spot=(i,lx,lz)=>[TAB[i][0]+lx,TAB[i][1]+lz];
/* o grupo entra e sai pela ponta da mesa */
const seatPos=i=>spot(i,0,1.25),seatRot=()=>0,out=i=>[seatPos(i),[0,seatPos(i)[1]]];
const ING_POS=[0,1,2,3].map(i=>[-8.45,-4.8-i*.6]).concat([0,1,2,3,4].map(i=>[5.7+i*.65,-7.4]));
const ST=[[-3,-7.3],[1.6,-7.3],[4.4,-7.3]],SLOT=[-5,-3,-1,1],CASH=[7.6,-2.1];
/* paciência maior com os dois jogadores na sala */
const PAT=g=>(g.p.waiter&&g.p.cook?165:130)+g.up.calm*40;
/* comandas da mais urgente para a menos, cada uma ligada ao prato que já a atende (servidor e telas usam a mesma conta) */
const plano=g=>{const o=g.c.filter(c=>c.state=='wait'||c.state=='in').sort((a,b)=>a.pat-b.pat).map(c=>({c,dish:c.dish,st:REC[c.dish].st,status:null,slot:-1}));
 const dar=(d,status,slot=-1)=>{const q=o.find(q=>!q.status&&q.dish===d);if(q){q.status=status;q.slot=slot}};
 g.slots.forEach((d,i)=>d!=null&&dar(d,'balcao',i));g.hand.waiter.forEach(x=>dar(x.d,'garcom'));g.st.forEach(s=>s.dish!=null&&dar(s.dish,s.t<s.dur?'fazendo':'pronto'));return o};
/* movimento: cada cliente tem posição, assento (0 a 3) e lugar na fila próprios */
const RAIO=.75,ATEND=[7.6,-2.8];
/* 0 e 1 ficam no fundo dos sofás e entram primeiro; 2 e 3 na ponta: ninguém cruza ninguém */
const assento=(tab,i)=>spot(tab,i<2?-1.07:1.07,i%2?.4:-.4);
const fila=k=>k<10?[7.25,-1+k*.9]:[8.25,-1+(Math.min(k,19)-10)*.9];
/* do lugar até a ponta da própria mesa */
const levantar=(tab,i)=>[[assento(tab,i)[0],seatPos(tab)[1]],seatPos(tab)];
class Game{
 constructor(){Object.assign(this,{money:60,xp:0,level:1,c:[],id:0,spawn:3,slots:[null,null,null,null],st:[0,1,2].map(()=>({items:[],dish:null,t:0,dur:1})),hand:{waiter:[],cook:[]},p:{waiter:null,cook:null},up:{cook:0,calm:0,tip:0},ev:[]})}
 join(r){if(!(r in this.p)||this.p[r])return false;this.p[r]=r=='cook'?{x:-1,z:-5.7,yaw:0}:{x:0,z:6.6,yaw:0};return true}
 leave(r){this.p[r]=null;this.hand[r]=[]}
 say(msg,snd,to){return{t:'ev',msg,snd,to}}
 handle(r,m){const p=this.p[r];if(!p)return;
  if(m.t=='move'){if(![m.x,m.z,m.yaw].every(Number.isFinite))return;p.x=Math.max(-8.6,Math.min(8.6,m.x));p.z=r=='cook'?Math.max(-7.6,Math.min(-4.45,m.z)):Math.max(-3.5,Math.min(7.6,m.z));p.yaw=m.yaw;return}
  if(m.t=='buy'){const price={cook:80,calm:70,tip:100}[m.id];if(!price)return;const c=price*(this.up[m.id]+1);if(this.up[m.id]>=3||this.money<c)return;this.money-=c;this.up[m.id]++;return this.say('Melhoria comprada!','coin')}
  if(m.t!='act')return;const{k,i}=m,h=this.hand[r],dish=h[0]&&h[0].d!=null?h[0].d:null;
  const pos=k=='st'?ST[i]:k=='slot'?[SLOT[i],-4]:k=='table'?TAB[i]:k=='cash'?CASH:k=='trash'?[4.1,-4.2]:null;
  if(!pos||Math.hypot(p.x-pos[0],p.z-pos[1])>4.2)return;const bad=t=>this.say(t,'bad',r);
  if(k=='st'){if(r!='cook')return;const s=this.st[i];if(s.dish!=null)return bad(s.t<s.dur?'Já está preparando':'Balcão cheio');
   const q=plano(this).find(q=>q.st==i&&!q.status);if(!q)return bad('Nenhuma comanda para esta estação');
   s.dish=q.dish;s.t=0;s.dur=REC[q.dish].dur*(1-.2*this.up.cook);return{...this.say('Preparando para a mesa '+(q.c.tab+1),'pop'),fx:{st:i,ing:REC[q.dish].ing}}}
  if(r!='waiter')return;
  if(k=='trash'){this.hand[r]=[];return}
  if(k=='slot'){if(dish!=null&&this.slots[i]==null){this.slots[i]=dish;this.hand[r]=[]}else if(!h.length&&this.slots[i]!=null){h.push({d:this.slots[i]});this.slots[i]=null}return}
  if(k=='table'){const c=this.c.find(c=>c.tab==i&&c.state=='wait');if(!c)return;if(dish!==c.dish)return bad('Prato errado');this.hand[r]=[];c.state='eat';c.time=7;return this.say('Bom apetite!','coin')}
  if(k=='cash'){const c=this.c.find(c=>c.state=='pay'&&c.front);return c?this.pagar(c):bad('Ninguém no caixa')}}
 pagar(c){const n=10*c.n+this.up.tip*5+Math.round(c.pat*10);this.money+=n;this.xp+=25;let msg='+R$ '+n+'  +25 XP';
  if(this.xp>=this.level*75){this.xp-=this.level*75;this.level++;msg='🏆 Nível '+this.level+'!'}this.sair(c);return this.say(msg,'kaching')}
 andar(m,dt){if(m.espera>0){m.espera-=dt;return}m.vis=true;if(!m.path.length)return;m.sit=false;
  const[x,z]=m.path[0],dx=x-m.x,dz=z-m.z,d=Math.hypot(dx,dz),n=2.2*dt;if(d>.01)m.ry=Math.atan2(dx,dz);
  if(d<=n){m.x=x;m.z=z;m.path.shift()}else{m.x+=dx/d*n;m.z+=dz/d*n;if(m.path.length>1&&d<.35)m.path.shift()}}
 /* saída: quem está na ponta do sofá levanta primeiro; a volta usa o lado direito do corredor */
 sair(c){const daMesa=c.state=='wait'||c.state=='eat';c.state='out';c.front=false;
  c.m.forEach((m,i)=>{m.espera=(daMesa?c.n-1-i:i)*.45;m.path=daMesa?[...levantar(c.tab,i),[.45,seatPos(c.tab)[1]],[.45,7.5]]:[[6.9,.9],[.45,.9],[.45,7.5]]})}
 separar(dt){const todos=this.c.flatMap(c=>c.m).filter(m=>m.vis&&!m.sit),fixos=[{x:ATEND[0],z:ATEND[1]}];if(this.p.waiter)fixos.push(this.p.waiter);
  todos.forEach((m,i)=>{let px=0,pz=0;for(const o of[...todos,...fixos]){if(o===m)continue;let dx=m.x-o.x,dz=m.z-o.z,d=Math.hypot(dx,dz);if(d>=RAIO)continue;
     if(d<.001){dx=Math.cos(i*2.4);dz=Math.sin(i*2.4);d=1}const f=(RAIO-Math.min(d,RAIO))*Math.min(.5,dt*6)/Math.hypot(dx,dz);
     px+=(dx-dz*.6)*f;pz+=(dz+dx*.6)*f} /* o desvio lateral evita travar de frente */
   const x=Math.max(-8.7,Math.min(8.7,m.x+px)),z=Math.max(-3.5,Math.min(7.7,m.z+pz));
   if(!TAB.some(([tx,tz])=>Math.abs(x-tx)<1.65&&Math.abs(z-tz)<.83&&!(Math.abs(m.x-tx)<1.65&&Math.abs(m.z-tz)<.83))){m.x=x;m.z=z}})}
 tick(dt){const ev=this.ev=[];if(!this.p.waiter&&!this.p.cook)return ev;
  if((this.spawn-=dt)<=0){this.spawn=Math.max(9,18-this.level);const free=TAB.map((_,i)=>i).filter(i=>!this.c.some(c=>c.tab==i&&c.state!='pay'&&c.state!='out'));
   if(free.length){const tab=free[Math.random()*free.length|0],n=3+(Math.random()*2|0);
    const m=Array.from({length:n},(_,i)=>({seat:i,x:-.45,z:7.4,ry:Math.PI,espera:i*.45,vis:false,sit:false,
     path:[[-.45,6.6],[-.45,seatPos(tab)[1]],seatPos(tab),[assento(tab,i)[0],seatPos(tab)[1]],assento(tab,i)]}));
    this.c.push({id:++this.id,tab,n,m,dish:Math.random()*4|0,state:'in',pat:1,wait:0,front:false});ev.push(this.say('🛎️ Cliente chegando','bell'))}}
  for(const s of this.st)if(s.dish!=null&&s.t<s.dur&&(s.t+=dt)>=s.dur)s.t=s.dur;
  /* prato pronto vai sozinho para a passagem; se estiver cheia, sai um prato que ninguém pediu */
  for(const s of this.st){if(s.dish==null||s.t<s.dur)continue;let j=this.slots.indexOf(null);if(j<0){const usados=plano(this).map(q=>q.slot);j=this.slots.findIndex((_,n)=>!usados.includes(n))}
   if(j>=0){this.slots[j]=s.dish;s.dish=null;ev.push(this.say('🔔 Prato pronto no balcão!','bell'))}}
  for(const c of this.c){for(const m of c.m)this.andar(m,dt);
   if(c.state=='in'||c.state=='wait'||c.state=='eat')c.m.forEach(m=>{if(!m.path.length&&!m.sit&&m.espera<=0){m.sit=true;[m.x,m.z]=assento(c.tab,m.seat);m.ry=m.seat<2?Math.PI/2:-Math.PI/2}});
   if(c.state=='in'){if(c.m.every(m=>m.sit))c.state='wait'}
   else if(c.state=='wait'){c.pat-=dt/PAT(this);if(c.pat<=0){this.sair(c);ev.push(this.say('Um cliente desistiu 😢','bad'))}}
   else if(c.state=='eat'){if((c.time-=dt)<0){c.state='pay';c.turno=this.turno=(this.turno||0)+1;
     c.m.forEach((m,i)=>{m.espera=(c.n-1-i)*.45;m.path=[...levantar(c.tab,i),[.45,seatPos(c.tab)[1]],[.45,.9],[6.9,.9],[7.25,.9]]})}}
   else if(c.state=='out')for(const m of c.m)if(!m.path.length&&m.espera<=0){m.vis=false;m.saiu=true}}
  /* fila do caixa: um slot por pessoa, na ordem de chegada dos grupos */
  let k=0;for(const c of this.c.filter(c=>c.state=='pay').sort((a,b)=>a.turno-b.turno)){const primeiro=k;
   for(const m of c.m){const s=fila(k++);if(m.espera<=0&&m.path.length<=1){const d=Math.hypot(m.x-s[0],m.z-s[1]);m.path=d>.08?[s]:[];if(!m.path.length)m.ry=Math.PI}}
   const l=c.m[0];c.front=!primeiro&&Math.hypot(l.x-7.25,l.z+1)<.3;
   if(c.front&&(c.wait+=dt)>4)ev.push(this.pagar(c))}
  this.separar(dt);
  this.c=this.c.filter(c=>c.state!='out'||!c.m.every(m=>m.saiu));return ev}
 snap(){const{money,xp,level,c,slots,st,hand,p,up}=this;return{money,xp,level,slots,st,hand,p,up,c:c.map(({m,...o})=>({...o,m:m.map(({path,...p})=>({...p,moving:path.length>0}))}))}}
}
Object.assign(E,{Game,plano,PAT,spot,ING,REC,TAB,ING_POS,ST,SLOT,CASH});
})(typeof module!='undefined'?module.exports:window);
