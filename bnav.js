/* Menú de pidemas.pe (pestañas arriba, debajo del logo) (igual al de la tienda) para formularios y cotizador */
(function(){if(document.getElementById('pdBnv'))return;
/* dentro del admin (formulario abierto desde el panel) no va el menú de la página pública */
if(/[?&]pd=admin\b/.test(location.search)||document.documentElement.classList.contains('adm'))return;
const S=p=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const st=document.createElement('style');st.textContent='@font-face{font-family:"PdInter";font-style:normal;font-weight:100 549;font-display:swap;src:local("Inter Medium"),local("Inter-Medium"),url(https://cdn.jsdelivr.net/fontsource/fonts/inter@5/latin-500-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}@font-face{font-family:"PdInter";font-style:normal;font-weight:550 749;font-display:swap;src:local("Inter Bold"),local("Inter-Bold"),url(https://cdn.jsdelivr.net/fontsource/fonts/inter@5/latin-700-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}@font-face{font-family:"PdInter";font-style:normal;font-weight:750 1000;font-display:swap;src:local("Inter ExtraBold"),local("Inter-ExtraBold"),url(https://cdn.jsdelivr.net/fontsource/fonts/inter@5/latin-800-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}'+'#pdBnv{position:sticky;top:0;z-index:490;display:flex;gap:24px;background:#FFFFFF;border-bottom:1px solid #F1E4DA;padding:0 18px;margin:0;font-family:PdInter,Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-sizing:border-box}#pdBnv a{position:relative;flex:0 0 auto;display:flex;align-items:center;padding:11px 0 9px;color:#6B5E55;font-size:15px;font-weight:600;text-decoration:none;border-bottom:3px solid transparent;-webkit-tap-highlight-color:transparent}#pdBnv a .i{display:none}#cta{display:none!important}#pdBnv+.w>nav.nav:first-child,#pdBnv+.w>nav.nav.np,#pdBnv+main>:first-child,#pdBnv+.w>:first-child{margin-top:0!important}';
document.head.appendChild(st);
/* Inicio sin esperar: se prepara la tienda por detrás (prerender) y, si vienes de la tienda, se vuelve atrás al instante */
try{if(location.pathname!=='/'){
  if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){const sr=document.createElement('script');sr.type='speculationrules';sr.textContent=JSON.stringify({prerender:[{urls:['/'],eagerness:'eager'}]});document.head.appendChild(sr)}
  else{const l=document.createElement('link');l.rel='prefetch';l.href='/';document.head.appendChild(l)}}}catch(_){}
let deTienda=false;try{const r=document.referrer&&new URL(document.referrer);deTienda=!!(r&&r.origin===location.origin&&r.pathname==='/'&&!r.search)}catch(_){}
const n=document.createElement('nav');n.id='pdBnv';n.setAttribute('aria-label','Menú principal');
n.innerHTML='<a href="/"><span class="i">'+S('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>')+'</span>Inicio</a>'+
 '<a href="/seguir/" data-b="ped"><span class="i">'+S('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9h16M10 13h4"/>')+'</span>Pedidos</a>'+
 '<a href="/tienda/?tab=perfil" data-b="per"><span class="i">'+S('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>')+'</span>Perfil</a>';
n.addEventListener('click',e=>{const ai=e.target.closest('a[href="/"]');if(ai){try{sessionStorage.setItem('pdSinLogo','1')}catch(_){}if(deTienda&&history.length>1){e.preventDefault();history.back();return}return}
  const a=e.target.closest('a[data-b]');if(!a)return;
  if(a.dataset.b==='per'&&typeof window.pdCuentaModal==='function'){e.preventDefault();window.pdCuentaModal()}
  if(a.dataset.b==='ped'){let ok=false;try{const j=JSON.parse(localStorage.getItem('pidemas-tienda-cliente')||'null');ok=!!(j&&(j.access_token||j.user||j.currentSession))}catch(_){}
    if(!ok){e.preventDefault();if(typeof window.pdCuentaModal==='function'){window.pdCuentaModal();return}
      if(!document.querySelector('script[src^="/cuenta.js"]')){const c=document.createElement('script');c.src='/cuenta.js';document.head.appendChild(c)}
      let k=0;const t=setInterval(()=>{if(typeof window.pdCuentaModal==='function'){clearInterval(t);window.pdCuentaModal()}else if(++k>40)clearInterval(t)},120);return}
    if(typeof window.pdPerfilPedidos==='function'&&window.pdPerfilPedidos())e.preventDefault()}});
const pa=location.pathname,act=/^\/seguir/.test(pa)?'ped':'ini';if(act){const el=n.querySelector(act==='ped'?'a[data-b=ped]':'a[href="/"]');if(el){el.classList.add('on');el.setAttribute('aria-current','page')}}
st.textContent+='#pdBnv a.on{color:#C4410C;font-weight:800;border-bottom-color:#C4410C}';
const hs=[...document.querySelectorAll('header.pdTop,header.top')].filter(h=>!h.closest('#pdDatosOv')),hd=hs[0];
if(hd&&hd.parentNode){hd.after(n);{const mb=parseFloat(getComputedStyle(hd).marginBottom)||0;hd.style.setProperty('margin-bottom','0','important');n.style.marginBottom='0px'}
  const aj=()=>{try{n.style.marginBottom='0px';let x=n.nextElementSibling;while(x&&(/^(SCRIPT|STYLE|LINK)$/.test(x.tagName)||!x.getBoundingClientRect().height))x=x.nextElementSibling;if(!x||x.tagName==='HEADER')return;const fc=[...x.querySelectorAll('*')].find(e=>e.getBoundingClientRect().height>8&&getComputedStyle(e).display!=='none')||x;const nb=x.getBoundingClientRect().top-(parseFloat(getComputedStyle(x).marginTop)||0);const g=fc.getBoundingClientRect().top-nb;if(!isFinite(g)||g>200||g<-200)return;n.style.marginBottom=Math.round(12-g)+'px'}catch(_){}};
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

/* pestañas de páginas legales: la pestaña blanca se desliza como Negocios / Servicios de la tienda */
(function(){if(window.__pdNpInd)return;window.__pdNpInd=1;
function ini(){const n=document.querySelector('nav.nav.np');if(!n||n.querySelector('.pdInd'))return;
  const st=document.createElement('style');st.textContent='html body nav.nav.np.np{position:relative!important}html body nav.nav.np.np .pdInd{position:absolute;z-index:0;border-radius:10px;background:#FFFFFF;box-shadow:0 4px 12px rgba(31,26,23,.10);transition:left .34s cubic-bezier(.3,1.3,.5,1),top .34s cubic-bezier(.3,1.3,.5,1),width .34s cubic-bezier(.3,1.3,.5,1),height .34s cubic-bezier(.3,1.3,.5,1);pointer-events:none}html body nav.nav.np.np a{position:relative;z-index:1}html body nav.nav.np.np.pdI a.on{background:transparent!important;box-shadow:none!important}';document.head.appendChild(st);
  const ind=document.createElement('i');ind.className='pdInd';ind.setAttribute('aria-hidden','true');n.prepend(ind);
  const pon=(a,anim)=>{if(!a)return;if(!anim)ind.style.transition='none';ind.style.left=a.offsetLeft+'px';ind.style.top=a.offsetTop+'px';ind.style.width=a.offsetWidth+'px';ind.style.height=a.offsetHeight+'px';if(!anim){void ind.offsetWidth;ind.style.transition=''}};
  /* viene de otra pestaña: arranca donde estaba y se desliza a la nueva */
  let prev=null;try{prev=sessionStorage.getItem('pdNpPrev');sessionStorage.removeItem('pdNpPrev')}catch(_){}
  const on=n.querySelector('a.on');const pa=prev&&[...n.querySelectorAll('a')].find(a=>a.getAttribute('href')===prev);
  n.classList.add('pdI');
  if(pa&&pa!==on){pon(pa,false);requestAnimationFrame(()=>requestAnimationFrame(()=>pon(on,true)))}else pon(on,false);
  addEventListener('resize',()=>pon(n.querySelector('a.on'),false));
  n.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.classList.contains('on')||e.metaKey||e.ctrlKey)return;e.preventDefault();
    const cur=n.querySelector('a.on');try{sessionStorage.setItem('pdNpPrev',cur?cur.getAttribute('href'):'')}catch(_){}
    if(cur)cur.classList.remove('on');a.classList.add('on');pon(a,true);setTimeout(()=>{location.href=a.href},300)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ini);else ini();setTimeout(ini,400)})();

/* páginas informativas: los bloques aparecen suavemente al bajar (como en Élixir) */
(function(){if(window.__pdRv)return;window.__pdRv=1;
if(!/^\/(terminos|privacidad|devoluciones|eliminar-datos|guia|guia-motorizado|guia-empresas|reglamento-motorizado|trabaja|empresas)\//.test(location.pathname))return;
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function ini(){
  const st=document.createElement('style');st.textContent='.pdRv{opacity:0;transform:translateY(80px) scale(.92);transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .8s cubic-bezier(.2,.8,.2,1);will-change:opacity,transform}.pdRv.vis{opacity:1;transform:none}';document.head.appendChild(st);
  const SEL='h2,h3,p,ul,ol,section,details,figure,.cd,.card,.box,.tarjeta,.panel,.paso,.pasos,.faq,.grid,table,blockquote';const C=new Set([...document.body.querySelectorAll(SEL)].filter(e=>!e.closest('header,nav,footer,#pdBnv,dialog,[role=dialog],.hide,script,style')));
  const L=[...C].filter(e=>{for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement)if(C.has(a))return false;return e.getBoundingClientRect().top>innerHeight*0.9&&e.offsetHeight>0});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  L.forEach(e=>{e.classList.add('pdRv');io.observe(e)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(ini,50));else setTimeout(ini,50)})();

/* selectores segmentados con el mismo diseño y efecto de la tienda */
(function(){if(window.__pdSeg||document.querySelector('script[src^="/pd-seg.js"]'))return;var s=document.createElement('script');s.src='/pd-seg.js?v=1';s.defer=true;document.head.appendChild(s)})();
