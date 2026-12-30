/* Menú de pidemas.pe (pestañas arriba, debajo del logo) (igual al de la tienda) para formularios y cotizador */
(function(){if(document.getElementById('pdBnv'))return;
/* dentro del admin (formulario abierto desde el panel) no va el menú de la página pública */
if(/[?&]pd=admin\b/.test(location.search)||document.documentElement.classList.contains('adm'))return;
const S=p=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const st=document.createElement('style');st.textContent='#pdBnv{position:sticky;top:0;z-index:490;display:flex;gap:24px;background:#FFFFFF;border-bottom:1px solid #F1E4DA;padding:0 18px;margin:0;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;box-sizing:border-box}#pdBnv a{position:relative;flex:0 0 auto;display:flex;align-items:center;padding:11px 0 9px;color:#6B5E55;font-size:15px;font-weight:600;text-decoration:none;border-bottom:3px solid transparent;-webkit-tap-highlight-color:transparent}#pdBnv a .i{display:none}#cta{display:none!important}#pdBnv+.w>nav.nav:first-child,#pdBnv+.w>nav.nav.np,#pdBnv+main>:first-child,#pdBnv+.w>:first-child{margin-top:0!important}';
document.head.appendChild(st);
const n=document.createElement('nav');n.id='pdBnv';n.setAttribute('aria-label','Menú principal');
n.innerHTML='<a href="/"><span class="i">'+S('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>')+'</span>Inicio</a>'+
 '<a href="/seguir/" data-b="ped"><span class="i">'+S('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9h16M10 13h4"/>')+'</span>Pedidos</a>'+
 '<a href="/tienda/?tab=perfil" data-b="per"><span class="i">'+S('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>')+'</span>Perfil</a>';
n.addEventListener('click',e=>{const a=e.target.closest('a[data-b]');if(!a)return;
  if(a.dataset.b==='per'&&typeof window.pdCuentaModal==='function'){e.preventDefault();window.pdCuentaModal()}
  if(a.dataset.b==='ped'&&typeof window.pdPerfilPedidos==='function'&&window.pdPerfilPedidos())e.preventDefault()});
const pa=location.pathname,act=/^\/seguir/.test(pa)?'ped':(pa==='/'||/^\/(compra|recojo|encomienda|tarifario)\//.test(pa))?'ini':'';if(act){const el=n.querySelector(act==='ped'?'a[data-b=ped]':'a[href="/"]');if(el){el.classList.add('on');el.setAttribute('aria-current','page')}}
st.textContent+='#pdBnv a.on{color:#C4410C;font-weight:800;border-bottom-color:#C4410C}';
const hs=[...document.querySelectorAll('header.pdTop,header.top')].filter(h=>!h.closest('#pdDatosOv')),hd=hs[0];
if(hd&&hd.parentNode){hd.after(n);{const mb=parseFloat(getComputedStyle(hd).marginBottom)||0;hd.style.setProperty('margin-bottom','0','important');n.style.marginBottom='0px'}
  const aj=()=>{try{n.style.marginBottom='0px';let x=n.nextElementSibling;while(x&&(/^(SCRIPT|STYLE|LINK)$/.test(x.tagName)||!x.getBoundingClientRect().height))x=x.nextElementSibling;if(!x||x.tagName==='HEADER')return;const fc=[...x.querySelectorAll('*')].find(e=>e.getBoundingClientRect().height>8&&getComputedStyle(e).display!=='none')||x;const g=fc.getBoundingClientRect().top-n.getBoundingClientRect().bottom;n.style.marginBottom=Math.round(12-g)+'px'}catch(_){}};
  setTimeout(aj,60);setTimeout(aj,700);addEventListener('load',aj);const pon=()=>{const cs=getComputedStyle(hd),fij=cs.position==='sticky'||cs.position==='fixed',t=fij?(parseFloat(cs.top)||0)+hd.offsetHeight:0;n.style.top=t+'px';hs.slice(1).forEach(h=>{if(getComputedStyle(h).position==='sticky')h.style.setProperty('top',(t+n.offsetHeight)+'px','important')})};pon();addEventListener('resize',pon);setTimeout(pon,500)}
else{const m=document.querySelector('main')||document.body.firstElementChild;if(m&&m.parentNode)m.parentNode.insertBefore(n,m);else document.body.prepend(n)}})();
/* con el teclado abierto se esconde el menú inferior, para que no tape ni mueva la pantalla */
(function(){if(window.__pdKbNav)return;window.__pdKbNav=1;
const st=document.createElement('style');st.textContent='html.pdKb .bnv,html.pdKb #pdcNav{display:none!important}html.pdKb body{padding-bottom:0!important}html.pdKb #csh.cnv .sC{padding-bottom:20px!important}';document.head.appendChild(st);
const esCampo=el=>el&&(el.tagName==='TEXTAREA'||el.tagName==='SELECT'||(el.tagName==='INPUT'&&!/^(button|checkbox|radio|submit|range|color|file)$/i.test(el.type)));
const ver=()=>{const a=document.activeElement;document.documentElement.classList.toggle('pdKb',esCampo(a))};
document.addEventListener('focusin',ver);document.addEventListener('focusout',()=>setTimeout(ver,60));})();

/* pidemas.pe como app (manifiesto, service worker, instalar) */
(function(){if(window.__pdApp||document.querySelector('script[src^="/app.js"]'))return;var s=document.createElement('script');s.src='/app.js?v=202612242352';s.defer=true;document.head.appendChild(s)})();
