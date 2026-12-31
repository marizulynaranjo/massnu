const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ROOT=document.body.dataset.root||"";
const WHATSAPP=""; // Añadir número internacional sin + cuando esté confirmado.
const MENU=[
 ["Inicio","index.html",[]],
 ["Productos","productos.html",[["Todos","?cat=Todos"],["Uso diario","?cat=Uso%20Diario"],["Trabajo","?cat=Trabajo"],["Viaje","?cat=Viaje"]]],
 ["Marca","marca.html",[["La empresa","#empresa"],["Historia","#historia"],["Talleres","#talleres"]]],
 ["Calidad","calidad.html",[["Por dentro","#interior"],["Materiales","#materiales"],["Diseño","#diseno"],["Garantía","#garantia"]]],
 ["Contacto","contacto.html",[["Escríbenos","#contacto"],["Dónde comprar","#comprar"],["Preguntas","#preguntas"]]]
];
const links=g=>g[2].map(([t,h])=>`<a href="${ROOT}${g[1]}${h}">${t}</a>`).join("");
if($("#mob"))$("#mob").innerHTML=MENU.map(g=>`<div><a class="big" href="${ROOT}${g[1]}">${g[0]}</a>${g[2].length?`<p>${links(g)}</p>`:""}</div>`).join("")+`<a class="btn fill mobile-buy" href="https://distrinaranjos.com/marca/Massnu" target="_blank" rel="noopener">Dónde comprar ↗</a>`;
if($("#fmenu"))$("#fmenu").innerHTML=MENU.map(g=>`<div><h3>${g[0]}</h3>${links(g)}</div>`).join("");
$$("#desk a").forEach(a=>{const path=location.pathname;const href=a.getAttribute("href");if(path.endsWith(href)||(href==="index.html"&&(path==="/"||path.endsWith("/"))))a.setAttribute("aria-current","page")});
const drawer=$("#drawer"), burger=$("#burger");
if(drawer&&burger){burger.onclick=()=>drawer.showModal();drawer.onclick=e=>{if(e.target===drawer||e.target.closest(".x,a"))drawer.close()};}
const header=$("#top"), progress=$("#progress");
function scrollUI(){const max=document.documentElement.scrollHeight-innerHeight;if(header)header.classList.toggle("scrolled",scrollY>24);if(progress)progress.style.transform=`scaleX(${max>0?scrollY/max:0})`}
addEventListener("scroll",scrollUI,{passive:true});scrollUI();
if($("#year"))$("#year").textContent=new Date().getFullYear();
if(WHATSAPP&&$("#wa")){$("#wa").href="https://wa.me/"+WHATSAPP;$("#wa").hidden=false}

// Public catalogue endpoint maintained by DistriNaranjos; data.js remains the offline fallback.
const API="https://distrinaranjos.com/api/public/massnu";
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
async function loadProducts(){try{const r=await fetch(API,{signal:AbortSignal.timeout(7000)});if(r.ok){const l=await r.json();if(Array.isArray(l)&&l.length)PRODUCTS=l}}catch(error){/* Keep local catalogue when offline. */}}

const cuts=new Map();
function removeWhite(d,w,h){const n=w*h,lo=p=>Math.min(d[p*4],d[p*4+1],d[p*4+2]),grey=p=>Math.max(d[p*4],d[p*4+1],d[p*4+2])-lo(p)<=16,white=p=>d[p*4+3]<16||lo(p)>=232;const near=(p,f)=>{const x=p%w;if(x>0)f(p-1);if(x<w-1)f(p+1);if(p>=w)f(p-w);if(p<n-w)f(p+w)};const edge=[];for(let x=0;x<w;x++)edge.push(x,n-w+x);for(let y=1;y<h-1;y++)edge.push(y*w,y*w+w-1);const stack=edge.filter(white);if(stack.length<edge.length*.3)return false;const bg=new Uint8Array(n);stack.forEach(p=>bg[p]=1);const grow=()=>{while(stack.length){const p=stack.pop();near(p,q=>{if(bg[q])return;const soft=grey(q)&&((lo(q)>=185&&Math.abs(lo(q)-lo(p))<=10)||(q>n*.75&&lo(q)>=165));if(white(q)||soft){bg[q]=1;stack.push(q)}})}};grow();const seen=new Uint8Array(n),pure=p=>lo(p)>=240&&grey(p);for(let p=0;p<n;p++){if(bg[p]||seen[p]||!pure(p))continue;const hole=[p];seen[p]=1;for(let k=0;k<hole.length;k++)near(hole[k],q=>{if(!bg[q]&&!seen[q]&&pure(q)){seen[q]=1;hole.push(q)}});const studio=hole.filter(q=>lo(q)>=249).length>hole.length*.5;if(hole.length>n*.003||(studio&&hole.length>n*.00008))for(const q of hole){bg[q]=1;stack.push(q)}}grow();const rim=()=>{const r=[];for(let p=0;p<n;p++){if(bg[p])continue;let t=false;near(p,q=>{if(bg[q])t=true});if(t)r.push(p)}return r};for(let k=0;k<3;k++)for(const p of rim())if(lo(p)>95&&grey(p))bg[p]=1;const done=new Uint8Array(n);for(let p=0;p<n;p++){if(bg[p]||done[p])continue;const part=[p];done[p]=1;for(let k=0;k<part.length;k++)near(part[k],q=>{if(!bg[q]&&!done[q]){done[q]=1;part.push(q)}});if(part.length<n*.004)for(const q of part)bg[q]=1}const soften=rim();for(let p=0;p<n;p++)if(bg[p])d[p*4+3]=0;for(const p of soften)if(!bg[p])d[p*4+3]=170;return true}
function cutout(src){if(!cuts.has(src))cuts.set(src,new Promise(done=>{const i=new Image();i.crossOrigin="anonymous";i.onerror=()=>done(null);i.onload=()=>{try{const k=Math.min(1,800/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const g=c.getContext("2d");g.drawImage(i,0,0,c.width,c.height);const px=g.getImageData(0,0,c.width,c.height);if(!removeWhite(px.data,c.width,c.height))return done(null);g.putImageData(px,0,0);c.toBlob(b=>done(b&&URL.createObjectURL(b)),"image/png")}catch{done(null)}};i.src=src+(src.includes("?")?"&":"?")+"cors=1"}));return cuts.get(src)}
document.addEventListener("load",async e=>{const img=e.target;if(!img.matches?.("#ring img")||img.src.startsWith("blob:"))return;img.classList.remove("cut");const src=img.src,url=await cutout(src);if(url&&img.src===src){img.src=url;img.classList.add("cut")}},true);
