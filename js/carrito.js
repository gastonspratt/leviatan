/* CARRITO DE PEDIDO — Leviatán: música, cómics, libros y objetos
   Cambios: tema visual unificado, compatible con las clases .lv-* de catalogo.css,
   sin aviso propio (lo da js/site.js), "A consultar" en productos sin precio y
   estado de los botones actualizado cada vez que el catálogo se redibuja. */
(() => {
 const NUMERO="5493584283858",CLAVE="leviatan_pedido_v1",LOCAL="leviatan_cabrera_local_v1";
 const SHEET_CD="https://docs.google.com/spreadsheets/d/e/2PACX-1vR_LPxA_j_r4zr2_LJAlf03uqkXrW2uj1dZE-diFxU8TD0ta0uh5_CFFoZdmbPVdCAJfg6dOfyjWVgt/pub?gid=0&single=true&output=csv";
 let pedido=[];try{pedido=JSON.parse(localStorage.getItem(CLAVE)||"[]");}catch{pedido=[];}
 if(!Array.isArray(pedido))pedido=[];
 const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(pedido));}catch{}};
 let ultimo=null,tAviso;
 const plata=n=>new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0}).format(Number(n)||0);
 const precioTxt=p=>Number(p.precio)>0?plata(p.precio):"A consultar";
 const esc=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 function precioNum(v){let t=String(v??"").trim().replace(/[^0-9,.-]/g,"");if(!t)return null;const c=t.lastIndexOf(","),p=t.lastIndexOf(".");if(c!==-1&&p!==-1){if(c>p)t=t.replace(/\./g,"").replace(",",".");else t=t.replace(/,/g,"");}else if(c!==-1||p!==-1){const s=c!==-1?",":".",a=t.split(s);t=a.length===2&&a[1].length===3?a.join(""):t.replace(s,".");}const n=Number(t);return Number.isFinite(n)&&n>0?n:null;}
 const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase();
 const agotado=s=>{const v=norm(s);return /^(agotado|sin stock|no disponible|reservado|vendido|fuera de stock)$/.test(v);};
 const esLocal=()=>localStorage.getItem(LOCAL)==="true";
 const nombre=p=>p.tipo==="COMIC"?[p.titulo||p.album,p.serie,p.numero?"Nº "+p.numero:""].filter(Boolean).join(" · "):p.tipo==="LIBRO"?[p.titulo,p.autor].filter(Boolean).join(" — "):p.tipo==="OBJETO"?[p.titulo,p.marca,p.modelo].filter(Boolean).join(" · "):[p.artista,p.album].filter(Boolean).join(" — ");
 const subtotal=()=>pedido.reduce((a,p)=>a+(Number(p.precio)||0),0),
  subtotalBonificable=()=>pedido.filter(p=>p.tipo==="COMIC"||p.tipo==="LIBRO"||p.tipo==="OBJETO").reduce((a,p)=>a+(Number(p.precio)||0),0),
  beneficioAplicado=()=>esLocal()&&subtotalBonificable()>0,
  descuento=()=>beneficioAplicado()?subtotalBonificable()*.15:0,
  total=()=>subtotal()-descuento();
 const hayAConsultar=()=>pedido.some(p=>!(Number(p.precio)>0));
 function mensaje(){return "Hola, quiero reservar este pedido de Leviatán:\n\n"+pedido.map((p,i)=>`${i+1}. ${nombre(p)}${p.editorial?" · "+p.editorial:""}${p.estado?" ("+p.estado+")":""} — ${precioTxt(p)}`).join("\n")+`\n\nSubtotal: ${plata(subtotal())}`+(beneficioAplicado()?`\nDescuento General Cabrera (15%): −${plata(descuento())}\nEnvío: GRATIS`:"")+`\nTOTAL: ${plata(total())}`+(hayAConsultar()?" (+ ítems a consultar)":"")+"\n\n¿Está disponible?";}

 function interfaz(){
  if(document.getElementById("leviatan-cart-dock"))return;
  const s=document.createElement("style");
  s.textContent=`
  #leviatan-cart-dock{position:fixed;right:24px;bottom:22px;z-index:9990}
  #leviatan-cart-open{display:flex;align-items:center;gap:12px;padding:13px 22px;border:1px solid rgba(121,220,231,.6);background:linear-gradient(135deg,#16414a,#0b2026);color:#e9f7f7;font:700 .85rem 'Rajdhani',sans-serif;letter-spacing:.14em;cursor:pointer;box-shadow:0 8px 28px #000a}
  #leviatan-cart-open:hover{box-shadow:0 8px 28px #000a,0 0 24px rgba(71,194,207,.25)}
  #leviatan-cart-count{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 6px;border-radius:50%;background:#79dce7;color:#02181c;font:800 .85rem 'Rajdhani',sans-serif}
  #leviatan-cart-shade{position:fixed;inset:0;z-index:9995;background:#000b;opacity:0;pointer-events:none;transition:opacity .25s}
  #leviatan-cart-shade.open{opacity:1;pointer-events:auto}
  #leviatan-cart-drawer{position:fixed;z-index:9996;top:0;right:0;width:min(440px,100vw);height:100dvh;padding:26px 24px 22px;background:#050c0f;color:#e8e4d8;border-left:1px solid rgba(121,220,231,.45);box-shadow:-18px 0 50px #000a;transform:translateX(105%);transition:transform .28s ease;display:flex;flex-direction:column}
  #leviatan-cart-drawer.open{transform:translateX(0)}
  #leviatan-cart-drawer .ld-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:18px;border-bottom:1px solid rgba(133,185,191,.25)}
  #leviatan-cart-drawer h2{margin:0;color:#e8e4d8;font:700 1.6rem/1 'Cinzel',serif;letter-spacing:.04em}
  #leviatan-cart-close{border:1px solid rgba(121,220,231,.4);background:transparent;color:#e8e4d8;padding:8px 12px;font:700 .8rem 'Rajdhani',sans-serif;letter-spacing:.12em;cursor:pointer}
  #leviatan-cart-close:hover{border-color:#79dce7;color:#79dce7}
  #leviatan-cart-drawer .ld-kicker{margin:17px 0;color:#8da5a8;font:700 .78rem 'Rajdhani',sans-serif;letter-spacing:.16em}
  #leviatan-cart-items{overflow:auto;flex:1;min-height:80px}
  #leviatan-cart-items .ld-empty{padding:25px 0;color:#9fb0b2;font:.95rem 'Exo 2',sans-serif;line-height:1.7}
  #leviatan-cart-items .ld-line{display:grid;grid-template-columns:1fr auto;gap:8px 12px;padding:14px 0;border-bottom:1px solid rgba(133,185,191,.2)}
  #leviatan-cart-items .ld-name{color:#e8e4d8;font:600 .9rem/1.5 'Exo 2',sans-serif}
  #leviatan-cart-items .ld-price{color:#79dce7;font:700 1.05rem 'Rajdhani',sans-serif;white-space:nowrap}
  #leviatan-cart-items .ld-remove{grid-column:1/-1;justify-self:start;border:0;background:transparent;color:#d98a77;padding:3px 0;font:700 .75rem 'Rajdhani',sans-serif;letter-spacing:.1em;cursor:pointer}
  #leviatan-cart-drawer .ld-breakdown{padding:12px 0;color:#9fb0b2;font:600 .9rem 'Rajdhani',sans-serif;letter-spacing:.06em;line-height:2}
  #leviatan-cart-drawer .ld-breakdown div{display:flex;justify-content:space-between;gap:12px}
  #leviatan-cart-drawer .ld-breakdown b{color:#e8e4d8}
  #leviatan-cart-drawer .ld-breakdown .discount{color:#79dce7}
  #leviatan-cart-drawer .ld-bottom{padding-top:14px;border-top:1px solid rgba(121,220,231,.35)}
  #leviatan-cart-drawer .ld-total{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;color:#9fb0b2;font:700 .8rem 'Rajdhani',sans-serif;letter-spacing:.14em}
  #leviatan-cart-drawer .ld-total strong{color:#e8e4d8;font:700 1.7rem 'Rajdhani',sans-serif}
  #leviatan-cart-send{display:block;width:100%;padding:15px 12px;border:1px solid rgba(121,220,231,.6);background:linear-gradient(135deg,#16414a,#0b2026);color:#e9f7f7;text-align:center;text-decoration:none;font:700 .9rem 'Rajdhani',sans-serif;letter-spacing:.14em;box-sizing:border-box}
  #leviatan-cart-send.disabled{opacity:.4;pointer-events:none}
  #leviatan-cart-clear{display:block;margin:12px auto 0;border:0;background:transparent;color:#8da5a8;font:700 .78rem 'Rajdhani',sans-serif;letter-spacing:.12em;cursor:pointer}
  @media(max-width:600px){#leviatan-cart-dock{right:12px;bottom:12px}#leviatan-cart-open{padding:12px 14px}#leviatan-cart-drawer{padding:22px 18px 18px}}`;
  const extra=document.createElement("style");
  extra.textContent=`
  :is(.comics-catalog,.books-catalog,.objects-catalog,.lv-catalog) #resultados .card-body .precio-slot{min-height:38px;display:flex;align-items:flex-start;margin:8px 0 4px}
  :is(.comics-catalog,.books-catalog,.objects-catalog,.lv-catalog) #resultados .card-body .beneficio-local-slot{min-height:0;margin:0 0 8px}
  :is(.comics-catalog,.books-catalog,.objects-catalog,.lv-catalog) #resultados .card-body .beneficio-local-aviso{display:block;color:#79dce7;font:700 .78rem/1.45 'Rajdhani',sans-serif;letter-spacing:.06em}
  :is(.comics-catalog,.books-catalog,.objects-catalog,.lv-catalog) #resultados .card-body .btn-agregar-catalogo{margin-top:auto;margin-bottom:8px}
  :is(.comics-catalog,.books-catalog,.objects-catalog,.lv-catalog) #resultados .card-body .btn-whatsapp{margin-top:0}
  .music-catalog #resultados .card-body .btn-agregar-catalogo,.lv-catalog[aria-labelledby="music-title"] #resultados .card-body .btn-agregar-catalogo{margin-top:auto}
  .precio-consultar,.precio-cargando{color:#8da5a8;font:700 .85rem 'Rajdhani',sans-serif;letter-spacing:.1em;text-transform:uppercase}
  .precio-cargando{animation:lv-pulso 1.2s ease-in-out infinite}
  @keyframes lv-pulso{50%{opacity:.35}}
  #leviatan-local-benefit{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 18px;padding:14px 18px;border:1px solid rgba(121,220,231,.45);background:rgba(121,220,231,.06);color:#dfe8e6;font:600 .95rem 'Exo 2',sans-serif;cursor:pointer}
  #leviatan-local-benefit input{accent-color:#79dce7;width:20px;height:20px;flex:none}
  #leviatan-local-benefit strong{color:#79dce7;font:700 1rem 'Rajdhani',sans-serif;letter-spacing:.14em}
  #leviatan-local-benefit small{color:#9fb0b2;font:.85rem 'Exo 2',sans-serif}
  #leviatan-cart-drawer{transition:transform .42s cubic-bezier(.2,.8,.2,1)}
  #leviatan-cart-shade{transition:opacity .3s}
  .ld-added{display:none;align-items:center;gap:10px;margin:14px 0 0;padding:11px 14px;border:1px solid rgba(121,220,231,.6);background:#0f2a30;color:#e9f7f7;font:700 .9rem 'Rajdhani',sans-serif;letter-spacing:.12em;text-transform:uppercase}
  .ld-added.show{display:flex;animation:ld-banner .45s cubic-bezier(.2,.9,.3,1.2)}
  .ld-added b{display:inline-grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;background:#79dce7;color:#02181c;font-size:.95rem}
  @keyframes ld-banner{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
  .ld-line--nuevo{animation:ld-nuevo 1.6s ease-out}
  @keyframes ld-nuevo{0%{opacity:0;transform:translateX(34px);background:rgba(121,220,231,.3)}25%{opacity:1;transform:none}100%{background:rgba(121,220,231,0)}}
  #leviatan-cart-continue{display:block;width:100%;margin:10px 0 0;padding:13px 12px;border:1px solid rgba(121,220,231,.45);background:transparent;color:#e9f7f7;font:700 .85rem 'Rajdhani',sans-serif;letter-spacing:.14em;cursor:pointer;box-sizing:border-box}
  #leviatan-cart-continue:hover{border-color:#79dce7}
  @media(prefers-reduced-motion:reduce){#leviatan-cart-drawer{transition:none}.ld-line--nuevo,.ld-added.show{animation:none}}`;
  document.head.appendChild(s);document.head.appendChild(extra);

  const pagina=document.body.dataset.catalogo;
  const panel=document.querySelector(".lv-search-panel, .comics-search-panel, .books-search-panel, .objects-search-panel");
  if((pagina==="comics"||pagina==="libros"||pagina==="objetos")&&panel&&!document.getElementById("leviatan-local-benefit")){
   const local=document.createElement("label");local.id="leviatan-local-benefit";
   local.innerHTML='<input type="checkbox" id="leviatan-local-check"><span><strong>SOY DE GENERAL CABRERA</strong><br><small>15% adicional sobre el precio final + envío gratis</small></span>';
   panel.insertAdjacentElement("afterend",local);
   const check=local.querySelector("input");check.checked=esLocal();
   check.addEventListener("change",()=>{localStorage.setItem(LOCAL,String(check.checked));document.dispatchEvent(new Event("leviatan:local-change"));});
  }
  document.body.insertAdjacentHTML("beforeend",`<div id="leviatan-cart-dock"><button id="leviatan-cart-open" type="button">MI PEDIDO <span id="leviatan-cart-count">0</span></button></div><div id="leviatan-cart-shade"></div><aside id="leviatan-cart-drawer" role="dialog" aria-modal="true" aria-label="Tu pedido"><div class="ld-head"><h2>TU PEDIDO</h2><button id="leviatan-cart-close" type="button">CERRAR ×</button></div><div class="ld-added" id="leviatan-cart-added" role="status" aria-live="polite"><b aria-hidden="true">✓</b><span>Agregado a tu pedido</span></div><div class="ld-kicker" id="leviatan-cart-subtitle"></div><div id="leviatan-cart-items"></div><div id="leviatan-cart-breakdown" class="ld-breakdown"></div><div class="ld-bottom"><div class="ld-total"><span>TOTAL DEL PEDIDO</span><strong id="leviatan-cart-total">$ 0</strong></div><a id="leviatan-cart-send" class="disabled" href="#" target="_blank" rel="noopener">ENVIAR POR WHATSAPP</a><button id="leviatan-cart-continue" type="button">SEGUIR COMPRANDO</button><button id="leviatan-cart-clear" type="button">VACIAR PEDIDO</button></div></aside>`);
  document.getElementById("leviatan-cart-open").onclick=()=>abrir();
  document.getElementById("leviatan-cart-close").onclick=cerrar;
  document.getElementById("leviatan-cart-continue").onclick=cerrar;
  document.getElementById("leviatan-cart-shade").onclick=cerrar;
  document.getElementById("leviatan-cart-clear").onclick=()=>{pedido=[];guardar();pintar();};
  document.addEventListener("keydown",e=>{if(e.key==="Escape")cerrar();});
  document.querySelectorAll('a[href="#comanda"],a[href$="index.html#comanda"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();abrir();}));
 }
 function abrir(opts){
  document.getElementById("leviatan-cart-shade")?.classList.add("open");
  document.getElementById("leviatan-cart-drawer")?.classList.add("open");
  document.body.style.overflow="hidden";
  if(opts&&opts.nuevo){
   const b=document.getElementById("leviatan-cart-added");
   if(b){b.classList.remove("show");void b.offsetWidth;b.classList.add("show");clearTimeout(tAviso);tAviso=setTimeout(()=>b.classList.remove("show"),2600);}
   document.querySelector(".ld-line--nuevo")?.scrollIntoView({block:"nearest",behavior:"smooth"});
  }
  setTimeout(()=>document.getElementById("leviatan-cart-continue")?.focus({preventScroll:true}),60);
 }
 function cerrar(){document.getElementById("leviatan-cart-shade")?.classList.remove("open");document.getElementById("leviatan-cart-drawer")?.classList.remove("open");document.body.style.overflow="";}

 function pintar(){
  const count=document.getElementById("leviatan-cart-count"),sub=document.getElementById("leviatan-cart-subtitle"),items=document.getElementById("leviatan-cart-items"),br=document.getElementById("leviatan-cart-breakdown"),tot=document.getElementById("leviatan-cart-total"),send=document.getElementById("leviatan-cart-send");
  if(count)count.textContent=pedido.length;
  if(sub)sub.textContent=`${pedido.length} ${pedido.length===1?"ÍTEM":"ÍTEMS"} EN COMANDA`;
  if(items)items.innerHTML=pedido.length?pedido.map(p=>`<div class="ld-line${p.clave===ultimo?" ld-line--nuevo":""}" data-clave="${esc(p.clave)}"><div class="ld-name">${esc(nombre(p))}${p.editorial?"<br>"+esc(p.editorial):""}</div><div class="ld-price">${precioTxt(p)}</div><button class="ld-remove" data-quitar="${esc(p.clave)}">QUITAR DE LA COMANDA ×</button></div>`).join(""):'<div class="ld-empty">Todavía no agregaste productos.<br>Explorá el catálogo y sumá los que quieras consultar.</div>';
  if(br)br.innerHTML=`<div>Subtotal <b>${plata(subtotal())}</b></div>${beneficioAplicado()?`<div class="discount">General Cabrera −15% <b>−${plata(descuento())}</b></div><div>Envío <b>GRATIS</b></div>`:""}${hayAConsultar()?'<div>Ítems a consultar <b>se cotizan por WhatsApp</b></div>':""}<div><b>TOTAL</b><b>${plata(total())}</b></div>`;
  if(tot)tot.textContent=plata(total());
  if(send){send.classList.toggle("disabled",!pedido.length);send.href=pedido.length?"https://wa.me/"+NUMERO+"?text="+encodeURIComponent(mensaje()):"#";}
  document.querySelectorAll("[data-agregar]").forEach(b=>{const inCart=pedido.some(p=>p.clave===b.dataset.agregar),out=agotado(b.dataset.estado);b.disabled=inCart||out;b.textContent=inCart?"EN LA COMANDA":out?"AGOTADO":"AGREGAR A LA COMANDA";});
 }
 function quitar(k){pedido=pedido.filter(p=>p.clave!==k);guardar();pintar();}

 document.addEventListener("click",e=>{
  const add=e.target.closest("[data-agregar]");
  if(add){
   if(agotado(add.dataset.estado))return;
   if(!pedido.some(p=>p.clave===add.dataset.agregar)){
    pedido.push({clave:add.dataset.agregar,tipo:add.dataset.tipo||"CD",artista:add.dataset.artista||"",album:add.dataset.album||"",titulo:add.dataset.titulo||"",autor:add.dataset.autor||"",marca:add.dataset.marca||"",modelo:add.dataset.modelo||"",serie:add.dataset.serie||"",numero:add.dataset.numero||"",editorial:add.dataset.editorial||"",estado:add.dataset.estado||"",precio:Number(add.dataset.precio)||0});
    ultimo=add.dataset.agregar;guardar();pintar();abrir({nuevo:true});setTimeout(()=>{ultimo=null;},2500);
   }else abrir();
  }
  const rm=e.target.closest("[data-quitar]");if(rm)quitar(rm.dataset.quitar);
 });
 document.addEventListener("leviatan:local-change",pintar);
 document.addEventListener("leviatan:catalogo-renderizado",pintar);

 async function destacados(){
  const box=document.getElementById("destacados");if(!box||!window.Papa)return;
  Papa.parse(SHEET_CD,{download:true,header:true,skipEmptyLines:true,complete:r=>{
   const xs=(r.data||[]).filter(x=>(x.Artista||"").trim()&&(x.Album||"").trim()&&precioNum(x.Precio)&&!agotado(x.Estado));
   box.innerHTML=xs.slice(0,8).map(x=>{
    const p=precioNum(x.Precio),k=claveItem(x.Artista,x.Album),im=(x.Imagen||"").trim();
    const img=/^https?:\/\//i.test(im)?im:(im&&!/sin[-_]?portada/i.test(im)?"img/"+im.replace(/^img\//,""):"img/sin-portada.png");
    return `<article class="mini"><img class="mini__img" src="${esc(img)}" alt="${esc(x.Artista)} - ${esc(x.Album)}" loading="lazy" onerror="this.onerror=null;this.src='img/sin-portada.png'"><div class="mini__cuerpo"><div class="mini__artista">${esc(x.Artista)}</div><div class="mini__album">${esc(x.Album)}</div><div class="mini__datos">${esc(x["Año de lanzamiento"]||"")} · ${esc(x.Estado||"")}</div><div class="mini__precio">${plata(p)}</div><button class="btn-agregar" data-agregar="${esc(k)}" data-tipo="CD" data-artista="${esc(x.Artista)}" data-album="${esc(x.Album)}" data-estado="${esc(x.Estado||"")}" data-precio="${p}">AGREGAR</button></div></article>`;
   }).join("");
   pintar();
  }});
 }
 function claveItem(a,b){return (a+"___"+b).toLowerCase().trim();}
 document.addEventListener("DOMContentLoaded",()=>{interfaz();pintar();destacados();});
})();
