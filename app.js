
const hd=document.getElementById('hd');addEventListener('scroll',()=>hd.classList.toggle('s',scrollY>20));
document.getElementById('y').textContent=new Date().getFullYear();
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(document.getElementById('core')){// AI core
const cv=document.getElementById('core'),cx=cv.getContext('2d');
const N=[['Automation',0],['Chatbot',1],['Content',2],['Analytics',3],['Apps',4]];let S=600,t=0;
function fit(){const d=devicePixelRatio||1,r=cv.getBoundingClientRect();S=r.width;cv.width=S*d;cv.height=S*d;cx.setTransform(d,0,0,d,0,0)}
function draw(){cx.clearRect(0,0,S,S);const c=S/2,R=S*.36;
 const g=cx.createRadialGradient(c,c,0,c,c,S*.5);g.addColorStop(0,'rgba(139,92,246,.28)');g.addColorStop(1,'rgba(7,11,20,0)');cx.fillStyle=g;cx.fillRect(0,0,S,S);
 cx.strokeStyle='rgba(155,168,189,.14)';cx.beginPath();cx.arc(c,c,R,0,7);cx.stroke();
 N.forEach(([l,i])=>{const a=i/5*6.283-1.57+t*.05,x=c+Math.cos(a)*R,y=c+Math.sin(a)*R;
  cx.strokeStyle='rgba(0,229,255,.35)';cx.beginPath();cx.moveTo(c,c);cx.lineTo(x,y);cx.stroke();
  const p=((t*.4+i*.2)%1),px=c+(x-c)*p,py=c+(y-c)*p;cx.fillStyle='#00E5FF';cx.beginPath();cx.arc(px,py,3,0,7);cx.fill();
  cx.fillStyle='#0D1424';cx.strokeStyle='rgba(0,229,255,.6)';const w=S*.19,h=S*.075;cx.beginPath();cx.roundRect(x-w/2,y-h/2,w,h,10);cx.fill();cx.stroke();
  cx.fillStyle='#F5F7FF';cx.font=`${Math.max(11,S*.028)}px Space Grotesk,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(l,x,y)});
 const k=S*.085+Math.sin(t*2)*3,cg=cx.createRadialGradient(c,c,0,c,c,k*2);cg.addColorStop(0,'#fff');cg.addColorStop(.25,'#00E5FF');cg.addColorStop(.6,'rgba(139,92,246,.5)');cg.addColorStop(1,'rgba(139,92,246,0)');
 cx.fillStyle=cg;cx.beginPath();cx.arc(c,c,k*2,0,7);cx.fill()}
function loop(){t+=.012;draw();if(!rm)requestAnimationFrame(loop)}
fit();addEventListener('resize',()=>{fit();draw()});loop();
}
if(document.getElementById('run')){// Demo
const st=[...document.querySelectorAll('.st')],stat=document.getElementById('stat');let tm=[];
function reset(){tm.forEach(clearTimeout);st.forEach(s=>s.classList.remove('on'));stat.textContent='Ready. This is an interactive demonstration using sample data, not a live system.'}
document.getElementById('rst').onclick=reset;
document.getElementById('run').onclick=()=>{reset();st.forEach((s,i)=>tm.push(setTimeout(()=>{s.classList.add('on');stat.textContent=`Step ${i+1} of 6 complete: ${s.firstChild.nextSibling.textContent}`;if(i==5)stat.textContent='Done. Sample lead processed in six steps (demo data).'},(rm?0:i*900)+200)))};
}
if(document.getElementById('f')){// Form
document.getElementById('f').onsubmit=e=>{e.preventDefault();const f=e.target,m=document.getElementById('msg');
 if(!f.n.value.trim()||!/\S+@\S+\.\S+/.test(f.e.value)||!f.m.value.trim()){m.style.color='#ff8a8a';m.textContent='Please enter your name, a valid email and a short message.';return}
 m.style.color='';m.textContent='Form looks good. Development mode: nothing was sent because no backend is connected yet.'};
}
if(document.getElementById('bg')){// Wow layer
const bg=document.getElementById('bg'),bx=bg.getContext('2d'),hero=document.querySelector('.hero'),stg=document.querySelector('.stage');let W,H,P=[],mx=-999,my=-999;
function bfit(){const r=bg.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;bg.width=W*d;bg.height=H*d;bx.setTransform(d,0,0,d,0,0);P=Array.from({length:Math.min(95,W/11|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
function bd(){bx.clearRect(0,0,W,H);P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;bx.fillStyle='rgba(0,229,255,.75)';bx.fillRect(p.x,p.y,2,2);for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<115){bx.strokeStyle=`rgba(0,229,255,${.18*(1-d/115)})`;bx.beginPath();bx.moveTo(p.x,p.y);bx.lineTo(q.x,q.y);bx.stroke()}}const m=Math.hypot(p.x-mx,p.y-my);if(m<170){bx.strokeStyle=`rgba(139,92,246,${.6*(1-m/170)})`;bx.beginPath();bx.moveTo(p.x,p.y);bx.lineTo(mx,my);bx.stroke()}});if(!rm)requestAnimationFrame(bd)}
bfit();addEventListener('resize',bfit);bd();
hero.addEventListener('mousemove',e=>{const r=bg.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;if(!rm)stg.style.transform=`perspective(900px) rotateY(${(e.clientX/innerWidth-.5)*12}deg) rotateX(${(.5-e.clientY/innerHeight)*12}deg)`});
hero.addEventListener('mouseleave',()=>{mx=my=-999;stg.style.transform=''});
}
const cur=document.createElement('div');cur.className='cur';document.body.appendChild(cur);const pg=document.createElement('div');pg.id='pg';document.body.appendChild(pg);
addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
addEventListener('scroll',()=>{pg.style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'});
if(!rm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>t.classList.remove('rv','in'),1300)}}),{threshold:.12});
document.querySelectorAll('section h2,section .lead,.card,.st,.tl div,details,.prob li,form,.demo').forEach((el,i)=>{el.style.setProperty('--d',(i%4)*.09+'s');el.classList.add('rv');io.observe(el)});
document.querySelectorAll('.card').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');c.style.transform=`perspective(800px) rotateX(${(.5-y/r.height)*8}deg) rotateY(${(x/r.width-.5)*8}deg) translateY(-4px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')})}
