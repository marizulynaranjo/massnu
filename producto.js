const HEX={"Negro": "#17171a", "Gris": "#8a8d91", "AzulClaro": "#6fb4e8", "AzulOscuro": "#1f3566", "VerdeMilitar": "#5b6236", "VerdeOscuro": "#1f4d3a", "VinoTinto": "#6e1f33", "Rosa": "#e58aa8", "Lila": "#a98bc9", "Cafe": "#6b4330", "Crema": "#cbb994", "Kamel": "#b5834f", "VerdeJade": "#1f8f77", "PaloRosa": "#c98b8f", "Morado": "#62358c", "Fucsia": "#c4247c", "Magenta": "#b3206b"};
function fits(p){
  const m=p.s.match(/Alto\D*(\d+)\D+Ancho\D*(\d+)\D+Prof\D*(\d+)/i); if(!m)return "";
  const [h,w,d]=m.slice(1).map(Number);
  let x=50, svg=`<rect x="5" y="${65-h}" width="${w}" height="${h}" rx="5"/>`, rows="";
  for(const [n,iw,ih,id] of [["Portátil 14″",23,33,2],["Cuaderno A4",21,30,1],["Botella",7,25,7]]){
    svg+=`<rect class="it" x="${x}" y="${65-ih}" width="${iw}" height="${ih}" rx="1"/>`; x+=iw+4;
    rows+=`<li>${n}: ${h>=ih&&w>=iw&&d>=id?"cabe":"puede no caber"}</li>`;
  }
  return `<h2>Qué cabe dentro</h2><svg viewBox="0 0 120 70" class="fit" aria-hidden="true">${svg}</svg><ul>${rows}</ul><p>Estimación según las medidas exteriores. Confirma antes de comprar.</p>`;
}
loadProducts().then(()=>{
  const p=PRODUCTS.find(x=>x.id===new URLSearchParams(location.search).get("id"));
  if(!p){$("#product").innerHTML='<section class="product"><h2>Producto no encontrado</h2><a href="index.html#colecciones">Ver productos</a></section>';return}
  document.title=p.n+" | Massnu";
  const spec=[["Materiales",p.m],["Medidas",p.s],["Capacidad",p.k]].filter(x=>x[1]).map(([n,v])=>`<dt>${n}</dt><dd>${esc(v)}</dd>`).join("");
  $("#product").innerHTML=`<section class="two product"><div><img id="big" alt="${esc(p.n)}"><div id="thumbs" class="chips"></div></div><div><p><a href="index.html#colecciones">← Productos</a></p><h2>${esc(p.n)}</h2><p>${esc(p.d)}</p><div id="sw" class="chips"></div><dl>${spec}</dl></div></section><section>${fits(p)}</section>`;
  const pick=c=>{
    const list=p.col[c]; $("#big").src=list[0];
    $("#thumbs").innerHTML=list.map(u=>`<button><img src="${esc(u)}" alt="Otra vista"></button>`).join("");
    $$("#thumbs button").forEach((t,i)=>t.onclick=()=>$("#big").src=list[i]);
    $$("#sw button").forEach(b=>b.setAttribute("aria-pressed",b.title===c));
  };
  for(const c of Object.keys(p.col)){
    const b=document.createElement("button"); b.title=c; b.ariaLabel=c; b.style.background=HEX[c]||"#999"; b.onclick=()=>pick(c); $("#sw").append(b);
  }
  pick(Object.keys(p.col)[0]);
});
