/* Selectores con el diseño de pidemas.pe: reemplaza la lista nativa del celular por una hoja propia.
   El <select> original se queda (mismo valor, mismos eventos), solo cambia la lista que se abre. */
(function(){
  if(window.__pdSel)return;window.__pdSel=1;
  var F='PdInter,Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
  var css='#pdSelBg{position:fixed;inset:0;z-index:2147483000;background:rgba(31,26,23,.22);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .18s}'+
  '#pdSelBg.on{opacity:1}#pdSel{width:100%;max-width:520px;max-height:min(82vh,640px);background:#FFFFFF;border-radius:22px 22px 0 0;display:flex;flex-direction:column;font-family:'+F+';color:#1F1A17;transform:translateY(24px);transition:transform .22s cubic-bezier(.2,.9,.3,1);padding-bottom:env(safe-area-inset-bottom)}'+
  '#pdSelBg.on #pdSel{transform:none}@media(min-width:640px){#pdSelBg{align-items:center}#pdSel{border-radius:22px;max-height:70vh}}'+
  '#pdSel .sH{display:flex;align-items:center;gap:10px;padding:14px 12px 10px 18px;border-bottom:1px solid #F1E4DA}'+
  '#pdSel .sH b{flex:1;font-size:18px!important;font-weight:800!important;line-height:1.25;color:#1F1A17!important;margin:0!important}'+
  '#pdSel .sX{all:unset;cursor:pointer;width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#6B5E55}#pdSel .sX:focus-visible{outline:2px solid #C4410C}'+
  '#pdSel .sQ{margin:10px 14px 2px;height:44px;border:1px solid #F1E4DA;border-radius:12px;display:flex;align-items:center;gap:8px;padding:0 12px;color:#9A8C82}'+
  '#pdSel .sQ input{all:unset;flex:1;font:500 15px '+F+';color:#1F1A17}'+
  '#pdSel .sL{overflow-y:auto;padding:6px 8px 12px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}'+
  '#pdSel .sG{font-size:13px;font-weight:800;color:#6B5E55;padding:14px 10px 6px}'+
  '#pdSel .sO{all:unset;box-sizing:border-box;cursor:pointer;width:100%;min-height:48px;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;font-size:15px;font-weight:500;line-height:1.3}'+
  '#pdSel .sO+.sO{margin-top:2px}#pdSel .sO:active{background:#FFF4EC}#pdSel .sO:focus-visible{outline:2px solid #C4410C;outline-offset:-2px}'+
  '#pdSel .sO span{flex:1}#pdSel .sO i{flex:none;width:22px;height:22px;border-radius:50%;border:1.5px solid #E2D3C7;display:flex;align-items:center;justify-content:center}'+
  '#pdSel .sO.on{background:#FFF4EC;color:#9A330A;font-weight:700}#pdSel .sO.on i{background:#C4410C;border-color:#C4410C;color:#fff}'+
  '#pdSel .sO[disabled]{opacity:.45;cursor:default}#pdSel .sV{padding:22px 12px;text-align:center;color:#6B5E55;font-size:14px}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  var OK='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var XI='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var LU='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  function sirve(s){return s&&s.tagName==='SELECT'&&!s.multiple&&!(s.size>1)&&!s.disabled&&!s.hasAttribute('data-nativo')}
  function titulo(s){var t='';try{if(s.id){var l=s.ownerDocument.querySelector('label[for="'+CSS.escape(s.id)+'"]');if(l)t=l.textContent}}catch(_){}
    if(!t){var p=s.closest('label');if(p){var c=p.cloneNode(true);[].forEach.call(c.querySelectorAll('select,option'),function(e){e.remove()});t=c.textContent}}
    if(!t)t=s.getAttribute('aria-label')||s.getAttribute('title')||'';
    if(!t){var o=s.options[0];if(o&&(o.disabled||o.value===''))t=o.textContent}
    t=String(t||'').replace(/\s+/g,' ').trim().replace(/[:*]\s*$/,'');return t||'Elige una opción'}
  var abierto=null;
  function cerrar(foco){if(!abierto)return;var a=abierto;abierto=null;a.bg.classList.remove('on');document.removeEventListener('keydown',a.k,true);setTimeout(function(){a.bg.remove()},180);try{document.documentElement.style.overflow=a.ov}catch(_){}if(foco!==false)try{a.s.focus({preventScroll:true})}catch(_){}}
  function abrir(s){if(abierto)cerrar(false);
    var bg=document.createElement('div');bg.id='pdSelBg';
    var sh=document.createElement('div');sh.id='pdSel';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');
    var tt=titulo(s);sh.setAttribute('aria-label',tt);
    var h=document.createElement('div');h.className='sH';var b=document.createElement('b');b.textContent=tt;h.appendChild(b);
    var x=document.createElement('button');x.type='button';x.className='sX';x.setAttribute('aria-label','Cerrar');x.innerHTML=XI;h.appendChild(x);sh.appendChild(h);
    var items=[],L=document.createElement('div');L.className='sL';L.setAttribute('role','listbox');
    var ops=[].slice.call(s.options),real=ops.filter(function(o){return !(o.value===''&&(o.disabled||/^\s*(elige|selecciona|seleccione|escoge|--)/i.test(o.textContent)))&&!o.hidden});
    var q=null;if(real.length>12){var qq=document.createElement('label');qq.className='sQ';qq.innerHTML=LU;q=document.createElement('input');q.type='search';q.placeholder='Buscar';q.setAttribute('aria-label','Buscar en la lista');q.autocomplete='off';qq.appendChild(q);sh.appendChild(qq)}
    var grupoAnt=null;
    var rell=function(o){return o.value===''&&(o.disabled||/^\s*(elige|selecciona|seleccione|escoge|--)/i.test(o.textContent))};
    ops.forEach(function(o){if(o.hidden||rell(o))return;
      var g=o.parentNode&&o.parentNode.tagName==='OPTGROUP'?o.parentNode:null;
      if(g&&g!==grupoAnt){var gh=document.createElement('div');gh.className='sG';gh.textContent=g.label;gh._g=g;L.appendChild(gh);items.push({h:gh,g:g})}
      grupoAnt=g;
      var bt=document.createElement('button');bt.type='button';bt.className='sO'+(o.selected&&!(o.value===''&&o.disabled)?' on':'');bt.setAttribute('role','option');bt.setAttribute('aria-selected',o.selected?'true':'false');
      if(o.disabled||(g&&g.disabled))bt.disabled=true;
      var sp=document.createElement('span');sp.textContent=o.textContent.replace(/\s+/g,' ').trim();bt.appendChild(sp);var ii=document.createElement('i');ii.innerHTML=o.selected?OK:'';bt.appendChild(ii);
      bt.addEventListener('click',function(){if(bt.disabled)return;var cambia=s.value!==o.value||!o.selected;o.selected=true;s.selectedIndex=o.index;if(cambia){s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))}cerrar()});
      L.appendChild(bt);items.push({b:bt,g:g,t:sp.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')})});
    var vac=document.createElement('div');vac.className='sV';vac.textContent='No hay resultados';vac.hidden=true;L.appendChild(vac);
    sh.appendChild(L);bg.appendChild(sh);document.body.appendChild(bg);
    if(q)q.addEventListener('input',function(){var v=q.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(),n=0,gv=new Map();
      items.forEach(function(it){if(it.b){var ok=!v||it.t.indexOf(v)>=0;it.b.hidden=!ok;if(ok){n++;if(it.g)gv.set(it.g,1)}}});
      items.forEach(function(it){if(it.h)it.h.hidden=!!v&&!gv.has(it.g)});vac.hidden=n>0});
    var k=function(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cerrar()}else if(e.key==='Tab'){var f=[].slice.call(sh.querySelectorAll('button:not([disabled]):not([hidden]),input'));if(!f.length)return;var i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}};
    document.addEventListener('keydown',k,true);
    bg.addEventListener('click',function(e){if(e.target===bg)cerrar()});x.addEventListener('click',function(){cerrar()});
    var ov=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
    abierto={bg:bg,s:s,k:k,ov:ov};
    requestAnimationFrame(function(){bg.classList.add('on');var on=L.querySelector('.sO.on');if(on){on.scrollIntoView({block:'center'});try{on.focus({preventScroll:true})}catch(_){}}else try{x.focus({preventScroll:true})}catch(_){}})}
  function blanco(e){var t=e.composedPath?e.composedPath()[0]:e.target;if(t&&t.tagName==='OPTION')t=t.parentNode.closest?t.parentNode.closest('select'):t.parentNode;if(t&&t.tagName==='OPTGROUP')t=t.parentNode;return sirve(t)?t:null}
  function enHoja(t){return t&&t.closest&&t.closest('#pdSelBg')}
  document.addEventListener('mousedown',function(e){var s=blanco(e);if(!s||e.button!==0)return;e.preventDefault();try{s.focus({preventScroll:true})}catch(_){}abrir(s)},true);
  var tx=null;
  document.addEventListener('touchstart',function(e){var s=blanco(e);tx=s&&e.touches.length===1?{s:s,x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{capture:true,passive:true});
  document.addEventListener('touchmove',function(e){if(tx&&e.touches[0]&&(Math.abs(e.touches[0].clientX-tx.x)>10||Math.abs(e.touches[0].clientY-tx.y)>10))tx=null},{capture:true,passive:true});
  document.addEventListener('touchend',function(e){var t=tx;tx=null;if(!t||blanco(e)!==t.s)return;if(e.cancelable)e.preventDefault();try{t.s.focus({preventScroll:true})}catch(_){}abrir(t.s)},{capture:true,passive:false});
  document.addEventListener('click',function(e){var s=blanco(e);if(!s)return;e.preventDefault();if(!abierto)abrir(s)},true);
  document.addEventListener('keydown',function(e){if(abierto)return;var s=blanco(e);if(!s)return;if(e.key===' '||e.key==='Enter'||(e.key==='ArrowDown'&&e.altKey)||e.key==='F4'){e.preventDefault();abrir(s)}},true);
  window.pdSelAbrir=abrir;
})();
