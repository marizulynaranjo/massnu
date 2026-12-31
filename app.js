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
 const getTypes=p=>{
  const raw=p.t??p.type??p.tipo??[];
  return (Array.isArray(raw)?raw:[raw]).map(normalize).filter(Boolean);
 };
 const selected=[];
 for(const [label,key] of wanted){
  const product=PRODUCTS.find(p=>getTypes(p).includes(key)&&first(p));
  if(product)selected.push({label,p:product,src:first(product)});
 }
 if(!selected.length){
  orbit.setAttribute("aria-label","La colección por tipos estará disponible cuando DistriNaranjos publique los tipos de producto en su catálogo.");
  return;
 }

 // One shared elliptical orbit: equal angular spacing means the products
 // keep their distance as the whole collection revolves together.
 selected.forEach(({label,p,src},i)=>{
  const a=document.createElement("a");
  a.className="float-product";
  a.href=`producto.html?id=${encodeURIComponent(p.id)}`;
  a.setAttribute("aria-label",`Ver ${label}: ${p.n}`);
  a.title=`${label} · ${p.n}`;
  a.style.setProperty("--angle",`${-90+i*(360/selected.length)}deg`);
  a.innerHTML='<span class="float-product-inner"><img alt="" draggable="false" loading="eager" decoding="async"><span class="float-label"></span></span>';
  const img=a.querySelector("img");
  img.src=src;
  img.alt=`${label} Massnu`;
  a.querySelector(".float-label").textContent=label;
  el.append(a);
 });

 const placeOrbit=()=>{
  const w=orbit.clientWidth,h=orbit.clientHeight;
  if(!w||!h)return;
  const mobile=matchMedia("(max-width: 620px)").matches;
  const tablet=matchMedia("(max-width: 950px)").matches;
  const cardW=mobile?58:(tablet?70:86);
  const cardH=mobile?78:(tablet?94:112);
  // Keep a safe inset so even the outermost image remains inside the stage.
  const rx=Math.max(35,(w-cardW)/2-13);
  const ry=Math.max(45,(h-cardH)/2-15);
  [...el.children].forEach((card,i)=>{
   const angle=(-90+i*(360/selected.length))*Math.PI/180;
   card.style.setProperty("--orbit-x",`${Math.cos(angle)*rx}px`);
   card.style.setProperty("--orbit-y",`${Math.sin(angle)*ry}px`);
   card.style.setProperty("--counter-angle",`${90-i*(360/selected.length)}deg`);
  });
 };
 placeOrbit();
 if("ResizeObserver" in window){
  const ro=new ResizeObserver(placeOrbit);ro.observe(orbit);
 }else addEventListener("resize",placeOrbit,{passive:true});
 orbit.setAttribute("aria-label",`Colección Massnu: ${selected.length} fotografías representativas orbitan en círculo, distribuidas equitativamente y sin superponerse. ${selected.map(x=>x.label).join(", ")}.`);
}
