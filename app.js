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
 const featured=PRODUCTS.filter(p=>first(p)).slice(0,12);
 if(!featured.length)return;
 const imagesFor=p=>Object.values(p.col||{}).flat().filter(Boolean).slice(0,2);
 const panels=[0,1].map(slot=>{
  const a=document.createElement("a");
  a.className="showcase-panel"+(slot===0?" is-active":"");
  a.href="#";
  a.setAttribute("aria-label","Ver producto Massnu");
  a.innerHTML='<span class="showcase-object"><span class="showcase-face showcase-front"><img alt="" draggable="false"></span><span class="showcase-face showcase-back"><img alt="" draggable="false"></span></span>';
  el.append(a); return a;
 });
 let current=0,active=0,paused=false,rotationTimer=null;
 const name=document.createElement("span");
 name.className="showcase-name"; name.setAttribute("aria-live","polite"); name.textContent=featured[0].n;
 const next=document.createElement("button");
 next.type="button"; next.className="showcase-next"; next.setAttribute("aria-label","Mostrar el siguiente producto"); next.textContent="↗";
 const meta=document.createElement("div"); meta.className="showcase-meta"; meta.append(name,next); orbit.append(meta);
 const setPanel=(panel,index)=>{
  const p=featured[index],urls=imagesFor(p),front=panel.querySelector(".showcase-front img"),back=panel.querySelector(".showcase-back img");
  front.src=urls[0]||first(p); back.src=urls[1]||urls[0]||first(p);
  front.alt=p.n; back.alt=`Otra vista de ${p.n}`;
  panel.href=`producto.html?id=${encodeURIComponent(p.id)}`;
  panel.setAttribute("aria-label",`Ver ${p.n}`); panel.dataset.product=p.id;
 };
 setPanel(panels[0],0); setPanel(panels[1],featured.length>1?1:0);
 const showNext=async(manual=false)=>{
  if((paused&&!manual)||document.hidden||featured.length<2)return;
  const nextIndex=(current+1)%featured.length, incoming=1-active, panel=panels[incoming];
  setPanel(panel,nextIndex);
  await Promise.all([...panel.querySelectorAll("img")].map(img=>img.decode?img.decode().catch(()=>{}):Promise.resolve()));
  panels[active].classList.remove("is-active"); panel.classList.add("is-active"); active=incoming; current=nextIndex; name.textContent=featured[current].n;
 };
 const schedule=()=>{clearTimeout(rotationTimer);if(paused||document.hidden)return;rotationTimer=setTimeout(async()=>{await showNext();schedule()},8200)};
 const pause=()=>{paused=true;clearTimeout(rotationTimer)};
 const resume=()=>{if(!paused)return;paused=false;schedule()};
 orbit.addEventListener("mouseenter",pause); orbit.addEventListener("mouseleave",resume);
 orbit.addEventListener("focusin",pause);
 orbit.addEventListener("focusout",e=>{if(!orbit.contains(e.relatedTarget))resume()});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)clearTimeout(rotationTimer);else if(!paused)schedule()});
 next.addEventListener("click",async e=>{e.preventDefault();await showNext(true);schedule()});
 schedule();
}
