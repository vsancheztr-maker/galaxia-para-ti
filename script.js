const messages=[
 ["Tu sonrisa ilumina hasta mis días más oscuros",-1.4,.65,.25],
 ["Eres mi lugar favorito en el universo",1.25,-.55,.5],
 ["Contigo, todo se siente más bonito",-.55,-1.05,-.9],
 ["Tienes una luz que no se parece a ninguna",.65,1.05,-.65],
 ["Qué suerte la mía de coincidir contigo",1.55,.28,-.15],
 ["Eres magia en forma de persona",-1.45,-.35,-.65],
 ["Hasta las estrellas se quedan cortas a tu lado",.25,-.8,1.25]
];
const canvas=document.querySelector('#galaxy'),ctx=canvas.getContext('2d');
const phraseBox=document.querySelector('#phrases');
const cards=messages.map(m=>{const el=document.createElement('div');el.className='phrase';el.innerHTML='<i>✦</i>'+m[0];phraseBox.appendChild(el);return el});
let ax=-.28,ay=0,zoom=1,drag=false,lastX=0,lastY=0,paused=false;
const random=n=>{const v=Math.sin(n*999.91)*43758.5453;return v-Math.floor(v)};
const stars=[];
for(let i=0;i<1800;i++){const arm=i%4,r=Math.pow(random(i+8),.62)*2.25,a=r*3.15+arm*Math.PI/2+(random(i+23)-.5)*(.48+r*.18);stars.push({x:Math.cos(a)*r,y:(random(i+41)-.5)*(.12+.24*(1-r/2.25)),z:Math.sin(a)*r,s:.45+random(i+74)*1.55,c:random(i+91),g:random(i+102)>.94})}
for(let i=0;i<150;i++){const r=Math.pow(random(i+2200),1.8)*.62,a=random(i+2300)*Math.PI*2;stars.push({x:Math.cos(a)*r,y:(random(i+2400)-.5)*.3,z:Math.sin(a)*r,s:1.1+random(i+2500)*2.2,c:.5,g:true})}
function rotate(x,y,z){const cy=Math.cos(ay),sy=Math.sin(ay),x1=x*cy+z*sy,z1=-x*sy+z*cy,cx=Math.cos(ax),sx=Math.sin(ax);return{x:x1,y:y*cx-z1*sx,z:y*sx+z1*cx}}
function draw(){const dpr=Math.min(devicePixelRatio,2),w=innerWidth,h=innerHeight;if(canvas.width!==w*dpr||canvas.height!==h*dpr){canvas.width=w*dpr;canvas.height=h*dpr}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);if(!paused&&!drag)ay+=.0012;const unit=Math.min(w,h)*.205*zoom,cx=w/2,cy=h/2+12,g=ctx.createRadialGradient(cx,cy,0,cx,cy,unit*1.3);g.addColorStop(0,'rgba(255,220,249,.2)');g.addColorStop(.18,'rgba(187,116,255,.1)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);stars.map(p=>({p,r:rotate(p.x,p.y,p.z)})).sort((a,b)=>a.r.z-b.r.z).forEach(({p,r})=>{const k=1/(1+r.z*.035),x=cx+r.x*unit*k,y=cy+r.y*unit*k,a=Math.max(.18,Math.min(.95,.58+r.z*.1)),s=p.s*k*(p.g?1.3:1),color=p.c<.32?`rgba(255,205,242,${a})`:p.c<.64?`rgba(191,174,255,${a})`:`rgba(151,204,255,${a})`;if(p.g){ctx.shadowBlur=9;ctx.shadowColor=color}ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,s,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0});const core=ctx.createRadialGradient(cx,cy,0,cx,cy,unit*.34);core.addColorStop(0,'rgba(255,255,255,.9)');core.addColorStop(.1,'rgba(255,209,248,.48)');core.addColorStop(1,'rgba(115,80,220,0)');ctx.fillStyle=core;ctx.beginPath();ctx.arc(cx,cy,unit*.34,0,Math.PI*2);ctx.fill();messages.forEach((m,i)=>{const r=rotate(m[1],m[2],m[3]),k=1/(1+r.z*.06),scale=(.82+(r.z+1.5)*.055)*Math.min(zoom,1.12),el=cards[i];el.style.left=cx+r.x*unit*k+'px';el.style.top=cy+r.y*unit*k+'px';el.style.opacity=Math.max(.38,Math.min(1,.74+r.z*.12));el.style.transform=`translate(-50%,-50%) scale(${scale})`;el.style.zIndex=Math.round(r.z*10+20)});requestAnimationFrame(draw)}
const space=document.querySelector('#space');space.addEventListener('pointerdown',e=>{if(e.target.id==='pause')return;drag=true;lastX=e.clientX;lastY=e.clientY;space.setPointerCapture(e.pointerId)});space.addEventListener('pointermove',e=>{if(!drag)return;ay+=(e.clientX-lastX)*.007;ax=Math.max(-1.25,Math.min(1.25,ax+(e.clientY-lastY)*.007));lastX=e.clientX;lastY=e.clientY});space.addEventListener('pointerup',()=>drag=false);space.addEventListener('pointercancel',()=>drag=false);space.addEventListener('wheel',e=>{zoom=Math.max(.68,Math.min(1.35,zoom-e.deltaY*.0007))},{passive:true});document.querySelector('#pause').onclick=e=>{e.stopPropagation();paused=!paused;e.currentTarget.textContent=paused?'▶':'Ⅱ';e.currentTarget.ariaLabel=paused?'Reanudar galaxia':'Pausar galaxia'};draw();
