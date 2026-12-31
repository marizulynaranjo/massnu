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

 // Every catalogue product gets its own floating position and independent
 // motion. A deterministic layout avoids a chaotic or shifting composition.
 const cols=8, rows=Math.ceil(products.length/cols);
 const cards=products.map((p,i)=>{
  const col=i%cols, row=Math.floor(i/cols);
  const a=document.createElement("a");
  a.className="float-product";
  a.href=`producto.html?id=${encodeURIComponent(p.id)}`;
  a.setAttribute("aria-label",`Ver ${p.n}`);
  a.title=p.n;
  const jitterX=((i*17)%13)-6;
  const jitterY=((i*11)%13)-6;
  const x=6+(col/(cols-1))*88+jitterX*.42;
  const y=8+(row/Math.max(1,rows-1))*84+jitterY*.48;
  const size=products.length>32?((i%5===0)?1.0:(i%3===0?.82:.68)):((i%4===0)?1.12:.88);
  const duration=9+(i*7%8);
  const delay=-((i*13)%19);
  const sway=((i*19)%7)-3;
  const lift=9+(i*5%13);
  a.style.setProperty("--x",`${Math.max(3,Math.min(97,x))}%`);
  a.style.setProperty("--y",`${Math.max(5,Math.min(95,y))}%`);
  a.style.setProperty("--size",size);
  a.style.setProperty("--duration",`${duration}s`);
  a.style.setProperty("--delay",`${delay}s`);
  a.style.setProperty("--sway",`${sway}deg`);
  a.style.setProperty("--lift",`${lift}px`);
  a.innerHTML='<span class="float-product-inner"><img alt="" draggable="false" loading="eager" decoding="async"></span>';
  const img=a.querySelector("img");
  img.src=first(p);
  img.alt=p.n;
  el.append(a);
  return a;
 });

 // Keep the complete field of products visible; no carousel controls or
 // timed replacement. Each object sways continuously and independently.
 orbit.setAttribute("aria-label",`Colección Massnu: ${products.length} productos flotando suavemente. Selecciona un producto para conocerlo.`);
}
