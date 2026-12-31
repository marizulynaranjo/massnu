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

 // Exactly one representative photograph per catalogue product type/category.
 // The first product with a usable image in each category is selected.
 const byType=new Map();
 for(const p of PRODUCTS){
  const src=first(p);
  const type=(p.c||"Otros").trim();
  if(src&&!byType.has(type))byType.set(type,p);
 }
 const products=[...byType.entries()].map(([type,p])=>({type,p,src:first(p)}));
 if(!products.length)return;

 // A calm, balanced showroom composition. Current catalogue: three categories.
 const count=products.length;
 const positions=count===1
  ? [{x:50,y:50,size:1.2}]
  : count===2
   ? [{x:28,y:50,size:1.08},{x:72,y:50,size:1.08}]
   : products.map((_,i)=>({
      x:count<=3?[18,50,82][i]:12+(i%3)*38,
      y:count<=3?[52,42,52][i]:30+Math.floor(i/3)*38,
      size:count<=3?[1.02,1.18,1.02][i]:.92
     }));

 products.forEach(({type,p,src},i)=>{
  const pos=positions[i]||{x:50,y:50,size:1};
  const a=document.createElement("a");
  a.className="float-product";
  a.href=`producto.html?id=${encodeURIComponent(p.id)}`;
  a.setAttribute("aria-label",`Ver ${p.n}, categoría ${type}`);
  a.title=`${type} · ${p.n}`;
  a.style.setProperty("--x",`${pos.x}%`);
  a.style.setProperty("--y",`${pos.y}%`);
  a.style.setProperty("--size",pos.size);
  a.style.setProperty("--duration",`${12+(i*2.5)}s`);
  a.style.setProperty("--delay",`${-i*2.1}s`);
  a.style.setProperty("--sway",`${i%2===0?2.2:-2.2}deg`);
  a.style.setProperty("--lift",`${12+i*2}px`);
  a.innerHTML='<span class="float-product-inner"><img alt="" draggable="false" loading="eager" decoding="async"></span>';
  const img=a.querySelector("img");
  img.src=src;
  img.alt=`${p.n} — ${type}`;
  el.append(a);
 });

 orbit.setAttribute("aria-label",`Colección Massnu: ${products.length} fotografías, una por cada tipo de producto: ${products.map(x=>x.type).join(", ")}.`);
}