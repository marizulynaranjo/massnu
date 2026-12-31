const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
function fill(el){const src=el.dataset.src;if(!src||el.dataset.loaded)return;el.dataset.loaded="1";const video=/\.mp4(?:\?|$)/i.test(src),m=document.createElement(video?"video":"img");if(video){Object.assign(m,{muted:true,loop:true,autoplay:!calm,playsInline:true,preload:"metadata"});m.setAttribute("aria-label",el.textContent.trim()||"Video Massnu");}else{m.alt=el.textContent.trim()||"Fotografía Massnu";m.loading="lazy";m.decoding="async";}m.onerror=()=>{m.remove();el.classList.add("media-missing")};m.src=src;el.append(m)}
const first=p=>Object.values(p.col||{}).flat()[0]||"",litres=p=>parseFloat(p.k)||0;
let cat=new URLSearchParams(location.search).get("cat")||"Todos";
function show(c=cat){if(!document.querySelector("#grid"))return;cat=c;const size=document.querySelector("#size")?.value.split("-").map(Number)||[0,0],query=(document.querySelector("#search")?.value||"").trim().toLocaleLowerCase("es");const list=PRODUCTS.filter(p=>(cat==="Todos"||p.c===cat)&&(!size[1]||(litres(p)>=size[0]&&litres(p)<size[1]))&&(!query||`${p.n} ${p.id} ${p.d||""}`.toLocaleLowerCase("es").includes(query)));const grid=document.querySelector("#grid");grid.innerHTML=list.map((p,i)=>`<article class="prod"><a href="producto.html?id=${encodeURIComponent(p.id)}"><div class="ph" data-src="${esc(first(p))}">${esc(p.n)}</div><h3>${esc(p.n)}</h3><p>${esc(p.k||p.c||"Massnu")}</p></a></article>`).join("")||'<p class="empty-state">No encontramos productos con esos filtros. Prueba otra búsqueda.</p>';grid.querySelectorAll(".ph").forEach(fill);const count=document.querySelector("#count");if(count)count.textContent=`${list.length} ${list.length===1?"producto":"productos"}`;document.querySelectorAll("#chips button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cat===cat));}
loadProducts().then(()=>{if(document.querySelector("#grid")){["Todos",...new Set(PRODUCTS.map(p=>p.c).filter(Boolean))].forEach(c=>{const b=document.createElement("button");b.textContent=c==="Todos"?"Todos":c;b.dataset.cat=c;b.setAttribute("aria-pressed",String(c===cat));b.onclick=()=>show(c);document.querySelector("#chips").append(b)});document.querySelector("#size").onchange=()=>show();document.querySelector("#search").oninput=()=>show();show()}document.querySelectorAll(".ph").forEach(fill);ring()});

if(document.querySelector("#bag")){document.querySelector("#bag").innerHTML='<div class="layer"></div>'.repeat(4);let ticking=false;function explode(){const section=document.querySelector("#interior"),r=section.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight))),open=Math.min(1,p*3),on=Math.min(3,Math.floor(p*4));document.querySelector("#bag").style.transform=`rotateY(${calm?-25:-10-open*40}deg) rotateX(6deg)`;document.querySelectorAll(".layer").forEach((l,i)=>{l.style.transform=`translateZ(${(1.5-i)*(calm?0:6+open*48)}px)`;l.style.opacity=i===on?1:.5});document.querySelectorAll("#parts li").forEach((l,i)=>l.classList.toggle("on",i===on));ticking=false}addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(explode);ticking=true}},{passive:true});explode()}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll(".rv,.image-card,.steps>div,.story-section>div,.engineering-copy li").forEach(e=>{e.classList.add("rv");io.observe(e)});
function ring(){
 const orbit=document.querySelector("#orbit");
 const el=document.querySelector("#ring");
 if(!orbit||!el)return;
 el.innerHTML="";
 const wanted=[
  ["Bolso","bolso"], ["Camping","camping"], ["Canguro","canguro"],
  ["Carriel","carriel"], ["Deportivo","deportivo"], ["Ejecutivo","ejecutivo"],
  ["Maletín","maletin"], ["Morral","morral"], ["Piernera","piernera"], ["Tula","tula"]
 ];
 const normalize=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es").trim();
 const getTypes=p=>{const raw=p.t??p.type??p.tipo??[];return (Array.isArray(raw)?raw:[raw]).map(normalize).filter(Boolean)};
 const selected=[];
 for(const [label,key] of wanted){
  const product=PRODUCTS.find(p=>getTypes(p).includes(key)&&first(p));
  if(product)selected.push({label,p:product,src:first(product)});
 }
 if(!selected.length){orbit.setAttribute("aria-label","La colección por tipos estará disponible cuando DistriNaranjos publique los tipos de producto en su catálogo.");return;}
 const cards=[];
 selected.forEach(({label,p,src},i)=>{
  const a=document.createElement("a");
  a.className="float-product";
  a.href=`producto.html?id=${encodeURIComponent(p.id)}`;
  a.setAttribute("aria-label",`Ver ${label}: ${p.n}`);
  a.title=`${label} · ${p.n}`;
  a.innerHTML='<span class="float-product-inner"><img alt="" draggable="false" loading="eager" decoding="async"><span class="float-label"></span></span>';
  const img=a.querySelector("img");img.src=src;img.alt=`${label} Massnu`;
  a.querySelector(".float-label").textContent=label;
  el.append(a);
  cards.push({el:a,x:0,y:0,vx:0,vy:0,phase:i*2.17,hover:false});
  a.addEventListener("pointerenter",()=>cards[i].hover=true);
  a.addEventListener("pointerleave",()=>cards[i].hover=false);
 });
 let raf=0,last=0,stageW=0,stageH=0;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const layout=()=>{
  stageW=orbit.clientWidth;stageH=orbit.clientHeight;
  if(!stageW||!stageH)return;
  // Start in a balanced grid spanning the whole display area.
  const cols=Math.min(cards.length,Math.max(2,Math.ceil(Math.sqrt(cards.length*stageW/stageH))));
  const rows=Math.ceil(cards.length/cols);
  cards.forEach((c,i)=>{
   const col=i%cols,row=Math.floor(i/cols);
   const cellW=stageW/cols,cellH=stageH/rows;
   const box=c.el.getBoundingClientRect();
   c.w=box.width;c.h=box.height;
   c.x=cellW*(col+.5);c.y=cellH*(row+.5);
   c.vx=(Math.sin(i*8.31)*8);c.vy=(Math.cos(i*5.73)*7);
   c.el.style.left=`${c.x}px`;c.el.style.top=`${c.y}px`;
  });
  // Resolve any tight initial spacing before movement begins.
  separate();
 };
 const separate=()=>{
  for(let pass=0;pass<14;pass++){
   for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){
    const a=cards[i],b=cards[j];
    const dx=b.x-a.x,dy=b.y-a.y;
    const needX=(a.w+b.w)/2+13,needY=(a.h+b.h)/2+15;
    const ox=needX-Math.abs(dx),oy=needY-Math.abs(dy);
    if(ox>0&&oy>0){
     if(ox<oy){const d=(dx<0?-1:1)*(ox/2+1);a.x-=d;b.x+=d;a.vx-=d*.5;b.vx+=d*.5;}
     else{const d=(dy<0?-1:1)*(oy/2+1);a.y-=d;b.y+=d;a.vy-=d*.5;b.vy+=d*.5;}
    }
   }
   cards.forEach(c=>{c.x=Math.max(c.w/2+5,Math.min(stageW-c.w/2-5,c.x));c.y=Math.max(c.h/2+18,Math.min(stageH-c.h/2-18,c.y));});
  }
 };
 const frame=now=>{
  if(!last)last=now;const dt=Math.min(.035,(now-last)/1000);last=now;
  if(!orbit.matches(":hover")&&!orbit.matches(":focus-within")){
   cards.forEach((c,i)=>{
    if(c.hover)return;
    // Slow, organic drift with changing direction; no self-spinning or shared orbit.
    c.phase+=dt*(.22+i*.009);
    c.vx+=Math.sin(c.phase*1.13+i)*5.2*dt;
    c.vy+=Math.cos(c.phase*.91+i*1.7)*5.2*dt;
    const speed=Math.hypot(c.vx,c.vy),max=18;
    if(speed>max){c.vx=c.vx/speed*max;c.vy=c.vy/speed*max;}
    c.x+=c.vx*dt;c.y+=c.vy*dt;
    const minX=c.w/2+5,maxX=stageW-c.w/2-5,minY=c.h/2+18,maxY=stageH-c.h/2-18;
    if(c.x<minX){c.x=minX;c.vx=Math.abs(c.vx)*.8;}
    if(c.x>maxX){c.x=maxX;c.vx=-Math.abs(c.vx)*.8;}
    if(c.y<minY){c.y=minY;c.vy=Math.abs(c.vy)*.8;}
    if(c.y>maxY){c.y=maxY;c.vy=-Math.abs(c.vy)*.8;}
   });
   // Collision-aware separation: cards gently deflect before they can overlap.
   for(let pass=0;pass<3;pass++)for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){
    const a=cards[i],b=cards[j],dx=b.x-a.x,dy=b.y-a.y;
    const gapX=(a.w+b.w)/2+15,gapY=(a.h+b.h)/2+17;
    const nx=Math.abs(dx)/gapX,ny=Math.abs(dy)/gapY;
    if(nx<1&&ny<1){
     if(nx<ny){const push=(1-nx)*.55*gapX*(dx<0?-1:1);a.x-=push/2;b.x+=push/2;a.vx-=push*.22;b.vx+=push*.22;}
     else{const push=(1-ny)*.55*gapY*(dy<0?-1:1);a.y-=push/2;b.y+=push/2;a.vy-=push*.22;b.vy+=push*.22;}
    }
   }
   cards.forEach(c=>{c.x=Math.max(c.w/2+5,Math.min(stageW-c.w/2-5,c.x));c.y=Math.max(c.h/2+18,Math.min(stageH-c.h/2-18,c.y));c.el.style.left=`${c.x}px`;c.el.style.top=`${c.y}px`;});
  }
  raf=requestAnimationFrame(frame);
 };
 layout();
 if("ResizeObserver" in window){const ro=new ResizeObserver(()=>{cancelAnimationFrame(raf);layout();last=0;});ro.observe(orbit);}
 else addEventListener("resize",layout,{passive:true});
 orbit.setAttribute("aria-label",`Colección Massnu: ${selected.length} productos flotan libremente, cambian lentamente de posición y mantienen separación para no superponerse. ${selected.map(x=>x.label).join(", ")}.`);
 if(!reduced)raf=requestAnimationFrame(frame);
}
