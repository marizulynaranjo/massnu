const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
function fill(el){const src=el.dataset.src;if(!src||el.dataset.loaded)return;el.dataset.loaded="1";const video=/\.mp4(?:\?|$)/i.test(src),m=document.createElement(video?"video":"img");if(video){Object.assign(m,{muted:true,loop:true,autoplay:!calm,playsInline:true,preload:"metadata"});m.setAttribute("aria-label",el.textContent.trim()||"Video Massnu");}else{m.alt=el.textContent.trim()||"Fotografía Massnu";m.loading="lazy";m.decoding="async";}m.onerror=()=>{m.remove();el.classList.add("media-missing")};m.src=src;el.append(m)}
const first=p=>Object.values(p.col||{}).flat()[0]||"",litres=p=>parseFloat(p.k)||0;
let cat=new URLSearchParams(location.search).get("cat")||"Todos";
function show(c=cat){if(!document.querySelector("#grid"))return;cat=c;const size=document.querySelector("#size")?.value.split("-").map(Number)||[0,0],query=(document.querySelector("#search")?.value||"").trim().toLocaleLowerCase("es");const list=PRODUCTS.filter(p=>(cat==="Todos"||p.c===cat)&&(!size[1]||(litres(p)>=size[0]&&litres(p)<size[1]))&&(!query||`${p.n} ${p.id} ${p.d||""}`.toLocaleLowerCase("es").includes(query)));const grid=document.querySelector("#grid");grid.innerHTML=list.map((p,i)=>`<article class="prod"><a href="producto.html?id=${encodeURIComponent(p.id)}"><div class="ph" data-src="${esc(first(p))}">${esc(p.n)}</div><h3>${esc(p.n)}</h3><p>${esc(p.k||p.c||"Massnu")}</p></a></article>`).join("")||'<p class="empty-state">No encontramos productos con esos filtros. Prueba otra búsqueda.</p>';grid.querySelectorAll(".ph").forEach(fill);const count=document.querySelector("#count");if(count)count.textContent=`${list.length} ${list.length===1?"producto":"productos"}`;document.querySelectorAll("#chips button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cat===cat));}
loadProducts().then(()=>{if(document.querySelector("#grid")){["Todos",...new Set(PRODUCTS.map(p=>p.c).filter(Boolean))].forEach(c=>{const b=document.createElement("button");b.textContent=c==="Todos"?"Todos":c;b.dataset.cat=c;b.setAttribute("aria-pressed",String(c===cat));b.onclick=()=>show(c);document.querySelector("#chips").append(b)});document.querySelector("#size").onchange=()=>show();document.querySelector("#search").oninput=()=>show();show()}const featured=document.querySelector("#featured");if(featured){const withPhoto=PRODUCTS.filter(first),byCat=[...new Map(withPhoto.map(p=>[p.c,p])).values()],picks=[...new Set([...byCat,...withPhoto])].slice(0,4);featured.innerHTML=picks.map(p=>`<article class="prod"><a href="producto.html?id=${encodeURIComponent(p.id)}"><div class="ph" data-src="${esc(first(p))}">${esc(p.n)}</div><h3>${esc(p.n)}</h3><p>${esc(p.k||p.c||"Massnu")}</p></a></article>`).join("")}document.querySelectorAll(".ph").forEach(fill);ring()});

if(document.querySelector("#bag")){document.querySelector("#bag").innerHTML='<div class="layer"></div>'.repeat(4);let ticking=false;function explode(){const section=document.querySelector("#interior"),r=section.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight))),open=Math.min(1,p*3),on=Math.min(3,Math.floor(p*4));document.querySelector("#bag").style.transform=`rotateY(${calm?-25:-10-open*40}deg) rotateX(6deg)`;document.querySelectorAll(".layer").forEach((l,i)=>{l.style.transform=`translateZ(${(1.5-i)*(calm?0:6+open*48)}px)`;l.style.opacity=i===on?1:.5});document.querySelectorAll("#parts li").forEach((l,i)=>l.classList.toggle("on",i===on));ticking=false}addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(explode);ticking=true}},{passive:true});explode()}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll(".rv,.image-card,.steps>div,.story-section>div,.engineering-copy li").forEach(e=>{e.classList.add("rv");io.observe(e)});
function ring(){
 const orbit=document.querySelector("#orbit"),el=document.querySelector("#ring");
 if(!orbit||!el)return;
 el.innerHTML="";
 const wanted=[["Bolso","bolso"],["Camping","camping"],["Canguro","canguro"],["Carriel","carriel"],["Deportivo","deportivo"],["Ejecutivo","ejecutivo"],["Maletín","maletin"],["Morral","morral"],["Piernera","piernera"],["Tula","tula"]];
 const normalize=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es").trim();
 const getTypes=p=>{const raw=p.t??p.type??p.tipo??[];return(Array.isArray(raw)?raw:[raw]).map(normalize).filter(Boolean)};
 const selected=[];
 for(const [label,key] of wanted){const product=PRODUCTS.find(p=>getTypes(p).includes(key)&&first(p));if(product)selected.push({label,p:product,src:first(product)});}
 if(!selected.length){orbit.setAttribute("aria-label","La colección por tipos estará disponible cuando DistriNaranjos publique los tipos de producto en su catálogo.");return;}
 const cards=selected.map(({label,p,src},i)=>{
  const a=document.createElement("a");a.className="float-product cinematic-card";a.href=`producto.html?id=${encodeURIComponent(p.id)}`;a.setAttribute("aria-label",`Ver ${label}: ${p.n}`);a.title=`${label} · ${p.n}`;
  a.innerHTML='<span class="float-product-inner"><img alt="" draggable="false" loading="eager" decoding="async"><span class="float-label"></span></span>';
  const img=a.querySelector("img");img.src=src;img.alt=`${label} Massnu`;a.querySelector(".float-label").textContent=label;el.append(a);
  return{el:a,x:0,y:0,fromX:0,fromY:0,toX:0,toY:0,w:0,h:0,hover:false};
 });
 let raf=0,last=0,stageW=0,stageH=0,cycleAt=0,cycleStart=0,entranceStart=0,slots=[];
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
 const makeSlots=()=>{
  stageW=orbit.clientWidth;stageH=orbit.clientHeight;if(!stageW||!stageH)return;
  const mobile=stageW<620,cols=mobile?3:4,rows=Math.ceil(cards.length/cols),cellW=stageW/cols,cellH=stageH/rows;
  slots=cards.map((c,i)=>{const col=i%cols,row=Math.floor(i/cols);return{x:cellW*(col+.5),y:cellH*(row+.5)};});
  cards.forEach(c=>{const r=c.el.getBoundingClientRect();c.w=r.width;c.h=r.height;});
  // Add only small jitter inside each reserved cell: the cells themselves guarantee safe separation.
  slots=slots.map(s=>({x:s.x+(Math.random()-.5)*cellW*.16,y:s.y+(Math.random()-.5)*cellH*.14}));
 };
 const setDestinations=(now,initial=false)=>{
  const order=initial?slots:shuffle(slots);
  cards.forEach((c,i)=>{c.fromX=c.x;c.fromY=c.y;c.toX=order[i].x;c.toY=order[i].y;});
  cycleStart=now;cycleAt=now+(initial?2600:4100);
 };
 const layout=()=>{
  makeSlots();if(!stageW||!stageH)return;
  const now=performance.now();
  cards.forEach((c,i)=>{
   c.x=stageW/2;c.y=stageH/2;
   c.el.style.left=`${c.x}px`;c.el.style.top=`${c.y}px`;
   c.el.style.setProperty("--entry-delay",`${i*85}ms`);
  });
  setDestinations(now,true);entranceStart=now;last=0;
  if(reduced)cards.forEach(c=>{c.x=c.toX;c.y=c.toY;c.el.style.left=`${c.x}px`;c.el.style.top=`${c.y}px`;});
 };
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const frame=now=>{
  if(!last)last=now;
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!orbit.matches(":focus-within")){
   if(now>=cycleAt){setDestinations(now,false);}
   const entrance=Math.min(1,Math.max(0,(now-entranceStart)/1450));
   const travel=Math.min(1,Math.max(0,(now-cycleStart)/2150));
   const e=ease(travel),intro=ease(entrance);
   cards.forEach((c,i)=>{
    if(c.hover)return;
    // First a cinematic burst into the exhibition; then cards continuously trade reserved positions.
    const tx=c.fromX+(c.toX-c.fromX)*e,ty=c.fromY+(c.toY-c.fromY)*e;
    const startX=stageW/2+(i%2?1:-1)*(stageW*.42),startY=stageH/2+(i%3-1)*stageH*.32;
    const x=startX+(tx-startX)*intro,y=startY+(ty-startY)*intro;
    c.x=x;c.y=y;c.el.style.left=`${x}px`;c.el.style.top=`${y}px`;
   });
  }
  raf=requestAnimationFrame(frame);
 };
 layout();
 if("ResizeObserver" in window){const ro=new ResizeObserver(()=>{cancelAnimationFrame(raf);layout();if(!reduced)raf=requestAnimationFrame(frame);});ro.observe(orbit);}else addEventListener("resize",()=>{cancelAnimationFrame(raf);layout();if(!reduced)raf=requestAnimationFrame(frame);},{passive:true});
 orbit.setAttribute("aria-label",`Colección Massnu: ${selected.length} productos de tipos distintos entran con una explosión cinematográfica y cambian de posición en composiciones dinámicas, con espacios reservados para evitar superposiciones. ${selected.map(x=>x.label).join(", ")}.`);
 if(!reduced)raf=requestAnimationFrame(frame);
}
