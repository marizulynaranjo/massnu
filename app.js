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
 const products=PRODUCTS.filter(p=>first(p));
 if(!products.length)return;

 // Five simultaneous product cards: a large centre product with two
 // progressively smaller products on either side.
 const visible=Math.min(5,products.length);
 let offset=0,paused=false,timer=null;
 const slots=["far-left","left","center","right","far-right"];
 const cards=Array.from({length:visible},(_,i)=>{
  const a=document.createElement("a");
  a.className="orbit-card "+slots[i];
  a.innerHTML='<img alt="" draggable="false"><span class="orbit-card-shade"></span>';
  a.href="#";
  el.append(a);
  return a;
 });
 const name=document.createElement("span");
 name.className="showcase-name";
 name.setAttribute("aria-live","polite");
 const counter=document.createElement("span");
 counter.className="showcase-counter";
 const controls=document.createElement("div");
 controls.className="showcase-controls";
 const prev=document.createElement("button");
 prev.type="button";prev.className="showcase-arrow";prev.setAttribute("aria-label","Producto anterior");prev.textContent="←";
 const next=document.createElement("button");
 next.type="button";next.className="showcase-arrow";next.setAttribute("aria-label","Producto siguiente");next.textContent="→";
 controls.append(prev,next);
 const meta=document.createElement("div");
 meta.className="showcase-meta";
 meta.append(name,counter,controls);
 orbit.append(meta);

 const indexAt=(slot)=>((offset+slot)%products.length+products.length)%products.length;
 const paint=()=>{
  cards.forEach((card,slot)=>{
   const p=products[indexAt(slot)],img=card.querySelector("img");
   const src=first(p);
   if(img.src!==new URL(src,document.baseURI).href)img.src=src;
   img.alt=p.n;
   card.href=`producto.html?id=${encodeURIComponent(p.id)}`;
   card.setAttribute("aria-label",`Ver ${p.n}`);
   card.dataset.product=p.id;
   card.classList.toggle("center",slot===2);
   card.classList.toggle("far-left",slot===0);
   card.classList.toggle("left",slot===1);
   card.classList.toggle("right",slot===3);
   card.classList.toggle("far-right",slot===4);
  });
  const active=products[indexAt(2)];
  name.textContent=active.n;
  counter.textContent=`${String(indexAt(2)+1).padStart(2,"0")} / ${String(products.length).padStart(2,"0")}`;
 };
 const advance=(direction=1)=>{
  if(products.length<2)return;
  offset=(offset+direction+products.length)%products.length;
  paint();
 };
 const schedule=()=>{
  clearTimeout(timer);
  if(paused||document.hidden||products.length<2)return;
  timer=setTimeout(()=>{advance(1);schedule()},6200);
 };
 const pause=()=>{paused=true;clearTimeout(timer)};
 const resume=()=>{if(!paused)return;paused=false;schedule()};
 prev.addEventListener("click",()=>{advance(-1);schedule()});
 next.addEventListener("click",()=>{advance(1);schedule()});
 orbit.addEventListener("mouseenter",pause);
 orbit.addEventListener("mouseleave",resume);
 orbit.addEventListener("focusin",pause);
 orbit.addEventListener("focusout",e=>{if(!orbit.contains(e.relatedTarget))resume()});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)clearTimeout(timer);else if(!paused)schedule()});
 paint();
 schedule();
}
