const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
function fill(el){
  const src=el.dataset.src; if(!src)return;
  const video=/\.mp4$/i.test(src), m=document.createElement(video?"video":"img");
  if(video)Object.assign(m,{muted:true,loop:true,autoplay:true,playsInline:true});
  else{m.alt=el.firstChild.textContent;m.loading="lazy"}
  m.onerror=()=>m.remove(); m.src=src; el.append(m);
}
const first=p=>Object.values(p.col)[0][0], litres=p=>parseFloat(p.k)||0;
let cat=new URLSearchParams(location.search).get("cat")||"Todos";
function show(c=cat){
  if(!$("#grid"))return;
  cat=c; const size=$("#size").value.split("-").map(Number);
  const list=PRODUCTS.filter(p=>(cat=="Todos"||p.c==cat)&&(!size[1]||litres(p)>=size[0]&&litres(p)<size[1]));
  $("#grid").innerHTML=list.map(p=>`<article class="prod"><a href="producto.html?id=${encodeURIComponent(p.id)}"><div class="ph" data-src="${esc(first(p))}">${esc(p.n)}</div><h3>${esc(p.n)}</h3><p>${esc(p.k)}</p></a></article>`).join("")||"<p>No hay productos con estos filtros.</p>";
  $$("#grid .ph").forEach(fill);
  $$("#chips button").forEach(b=>b.setAttribute("aria-pressed",b.textContent==cat));
}
loadProducts().then(()=>{
if($("#grid"))["Todos",...new Set(PRODUCTS.map(p=>p.c))].forEach(c=>{const b=document.createElement("button");b.textContent=c;b.onclick=()=>show(c);$("#chips").append(b)});
if($("#size"))$("#size").onchange=()=>show();
$$(".ph").forEach(fill); show(); ring();
});

if($("#bag")){
$("#bag").innerHTML='<div class="layer"></div>'.repeat(4);
function explode(){
  const r=$("#interior").getBoundingClientRect(), p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
  const open=Math.min(1,p*3), on=Math.min(3,Math.floor(p*4));
  $("#bag").style.transform=`rotateY(${calm?-35:-10-open*40}deg) rotateX(6deg)`;
  $$(".layer").forEach((l,i)=>{l.style.transform=`translateZ(${(1.5-i)*(calm?60:6+open*80)}px)`;l.style.opacity=i==on?1:.4});
  $$("#parts li").forEach((l,i)=>l.classList.toggle("on",i==on));
}
addEventListener("scroll",explode,{passive:true}); explode();
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
$$(".rv").forEach(e=>io.observe(e));

function ring(){ if(!$("#ring"))return; $("#ring").innerHTML=PRODUCTS.slice(0,8).map((p,i)=>`<a href="producto.html?id=${encodeURIComponent(p.id)}" draggable="false" style="transform:rotateY(${i*45}deg) translateZ(clamp(190px,26vw,300px))"><img src="${esc(first(p))}" alt="${esc(p.n)}" draggable="false"></a>`).join(""); }
if($("#orbit")){
let angle=0, x=null, moved=0;
const turn=()=>$("#ring").style.transform=`rotateY(${angle}deg)`;
$("#orbit").onpointerdown=e=>{x=e.clientX;moved=0};
addEventListener("pointermove",e=>{if(x!==null){const d=e.clientX-x;x=e.clientX;moved+=Math.abs(d);angle+=d*.4;turn()}});
["pointerup","pointercancel"].forEach(t=>addEventListener(t,()=>x=null));
$("#orbit").addEventListener("click",e=>{if(moved>8)e.preventDefault()});
(function spin(){if(!calm&&x===null){angle+=.12;turn()}requestAnimationFrame(spin)})();
}
