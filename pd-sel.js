/* Selectores con el diseño de pidemas.pe: reemplaza la lista nativa del celular por una hoja propia.
   El <select> original se queda (mismo valor, mismos eventos), solo cambia la lista que se abre. */
(function(){
  if(window.__pdSel)return;window.__pdSel=1;
  var F='PdInter,Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
  var css=':host{all:initial!important;display:contents!important}.bg{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:flex-end;justify-content:center;background:rgba(31,26,23,.22);pointer-events:auto;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);opacity:0;transition:opacity .18s;font-family:'+F+';color:#1F1A17;-webkit-tap-highlight-color:transparent}'+
  '.bg.on{opacity:1}*{box-sizing:border-box}'+
  '#pdSel{width:100%;max-width:520px;max-height:min(80vh,640px);background:#FFF9F5;border-radius:22px 22px 0 0;display:flex;flex-direction:column;transform:translateY(24px);transition:transform .22s cubic-bezier(.2,.9,.3,1);padding-bottom:env(safe-area-inset-bottom)}'+
  '.bg.on #pdSel{transform:none}@media(min-width:640px){.bg{align-items:center}#pdSel{border-radius:22px;max-height:70vh}}'+
  '.gr{width:40px;height:4px;border-radius:9px;background:#E9DCD2;margin:8px auto 0;flex:none}'+
  '.sH{display:flex;align-items:center;gap:10px;padding:8px 10px 8px 16px;flex:none}'+
  '.sH b{flex:1;min-width:0;font-size:18px;font-weight:800;line-height:1.25}'+
  '.sX{all:unset;cursor:pointer;width:38px;height:38px;border-radius:12px;border:1px solid #F1E4DA;background:#fff;display:flex;align-items:center;justify-content:center;color:#1F1A17}.sX:focus-visible{outline:2px solid #C4410C}'+
  '.sQ{margin:0 14px 10px;height:44px;border:1px solid #F1E4DA;border-radius:12px;background:#fff;display:flex;align-items:center;gap:8px;padding:0 12px;color:#C4410C;flex:none}'+
  '.sQ input{all:unset;flex:1;min-width:0;height:100%;font:500 15px '+F+';color:#1F1A17}.sQ input::placeholder{color:#9A8C82}.sQ:focus-within{border-color:#C4410C}'+
  '.sL{overflow-y:auto;padding:0 14px 14px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}'+
  '.sC{background:#fff;border:1px solid #F1E4DA;border-radius:16px;overflow:hidden}'+
  '.sG{font-size:13px;font-weight:800;color:#6B5E55;padding:12px 4px 6px}'+
  '.sO{all:unset;box-sizing:border-box;cursor:pointer;width:100%;min-height:50px;display:flex;align-items:center;gap:10px;padding:12px 14px;font-size:15px;font-weight:600;line-height:1.3;color:#1F1A17;border-top:1px solid #F1E4DA}'+
  '.sO.pri{border-top:0}.sO:active{background:#FFF4EC}.sO:focus-visible{outline:2px solid #C4410C;outline-offset:-2px}'+
  '.sO span{flex:1;min-width:0;overflow-wrap:anywhere}.sO i{flex:none;width:22px;height:22px;display:flex;align-items:center;justify-content:center;color:#C4410C}'+
  '.sO.on{background:#FFF4EC;color:#C4410C;font-weight:800}'+
  '.sO[disabled]{opacity:.45;cursor:default}.sO[hidden],.sG[hidden],.sC[hidden],.sV[hidden]{display:none}.sV{padding:22px 12px;text-align:center;color:#6B5E55;font-size:14px}';
  var OK='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var XI='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var LU='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  function sirve(s){return s&&s.tagName==='SELECT'&&!s.multiple&&!(s.size>1)&&!s.disabled&&!s.hasAttribute('data-nativo')}
  function titulo(s){var t='';try{if(s.id){var l=s.ownerDocument.querySelector('label[for="'+CSS.escape(s.id)+'"]');if(l)t=l.textContent}}catch(_){}
    if(!t){var p=s.closest('label');if(p){var c=p.cloneNode(true);[].forEach.call(c.querySelectorAll('select,option'),function(e){e.remove()});t=c.textContent}}
    if(!t)t=s.getAttribute('aria-label')||s.getAttribute('title')||'';
    if(!t){var o=s.options[0];if(o&&(o.disabled||o.value===''))t=o.textContent}
    t=String(t||'').replace(/\s+/g,' ').trim().replace(/[:*]\s*$/,'');return t||'Elige una opción'}
  function vivo(s){if(s.isConnected)return s;var r=s.__pdRaiz;if(!r||!r.querySelectorAll)return null;var c=[].slice.call(r.querySelectorAll('select'));
    var a=['data-in','id','name','data-i','data-k'];for(var i=0;i<a.length;i++){var v=s.getAttribute(a[i]);if(v){var m=c.filter(function(x){return x.getAttribute(a[i])===v});if(m.length===1)return m[0]}}return null}
  var abierto=null;
  function cerrar(foco){if(!abierto)return;var a=abierto;abierto=null;a.cap.classList.remove('on');document.removeEventListener('keydown',a.k,true);setTimeout(function(){a.bg.remove()},180);try{document.documentElement.style.overflow=a.ov}catch(_){}clearInterval(a.w)}
  function abrir(s){if(abierto)cerrar(false);try{s.__pdRaiz=s.getRootNode()}catch(_){}
    var bg=document.createElement('div');bg.id='pdSelHojaN';bg.setAttribute('data-nativo','');var R=bg.attachShadow({mode:'open'});var st=document.createElement('style');st.textContent=css;R.appendChild(st);var cap=document.createElement('div');cap.className='bg';R.appendChild(cap);
    var sh=document.createElement('div');sh.id='pdSel';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');
    var tt=titulo(s);sh.setAttribute('aria-label',tt);var gr=document.createElement('div');gr.className='gr';sh.appendChild(gr);
    var h=document.createElement('div');h.className='sH';var b=document.createElement('b');b.textContent=tt;h.appendChild(b);
    var x=document.createElement('button');x.type='button';x.className='sX';x.setAttribute('aria-label','Cerrar');x.innerHTML=XI;h.appendChild(x);sh.appendChild(h);
    var items=[],L=document.createElement('div');L.className='sL';L.setAttribute('role','listbox');
    var ops=[].slice.call(s.options),real=ops.filter(function(o){return !(o.value===''&&(o.disabled||/^\s*(elige|selecciona|seleccione|escoge|--)/i.test(o.textContent)))&&!o.hidden});
    var q=null;if(real.length>12){var qq=document.createElement('label');qq.className='sQ';qq.innerHTML=LU;q=document.createElement('input');q.type='search';q.placeholder='Buscar';q.setAttribute('aria-label','Buscar en la lista');q.autocomplete='off';qq.appendChild(q);sh.appendChild(qq)}
    var grupoAnt=null,caja=null,cajas=[];
    var rell=function(o){return o.value===''&&(o.disabled||/^\s*(elige|selecciona|seleccione|escoge|--)/i.test(o.textContent))};
    ops.forEach(function(o){if(o.hidden||rell(o))return;
      var g=o.parentNode&&o.parentNode.tagName==='OPTGROUP'?o.parentNode:null;
      if(!caja||g!==grupoAnt){var gh=null;if(g){gh=document.createElement('div');gh.className='sG';gh.textContent=g.label;L.appendChild(gh)}caja=document.createElement('div');caja.className='sC';L.appendChild(caja);cajas.push(caja);if(gh)items.push({h:gh,g:g,c:caja})}
      grupoAnt=g;
      var bt=document.createElement('button');bt.type='button';bt.className='sO'+(o.selected&&!(o.value===''&&o.disabled)?' on':'');bt.setAttribute('role','option');bt.setAttribute('aria-selected',o.selected?'true':'false');
      if(o.disabled||(g&&g.disabled))bt.disabled=true;
      var sp=document.createElement('span');sp.textContent=o.textContent.replace(/\s+/g,' ').trim();bt.appendChild(sp);var ii=document.createElement('i');ii.innerHTML=o.selected?OK:'';bt.appendChild(ii);
      bt.addEventListener('click',function(){if(bt.disabled)return;var z=vivo(s)||s,val=o.value,oi=null;[].some.call(z.options,function(x){if(x.value===val&&x.textContent===o.textContent){oi=x;return true}});if(!oi)[].some.call(z.options,function(x){if(x.value===val){oi=x;return true}});oi=oi||o;var cambia=z.value!==val||!oi.selected;oi.selected=true;z.selectedIndex=oi.index;try{z.blur()}catch(_){}cerrar();if(cambia){z.dispatchEvent(new Event('input',{bubbles:true}));z.dispatchEvent(new Event('change',{bubbles:true}))}});
      caja.appendChild(bt);items.push({c:caja,b:bt,g:g,t:sp.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')})});
    var vac=document.createElement('div');vac.className='sV';vac.textContent='No hay resultados';vac.hidden=true;L.appendChild(vac);
    sh.appendChild(L);cap.appendChild(sh);document.body.appendChild(bg);var pri=function(){cajas.forEach(function(c){var v=[].filter.call(c.children,function(b){return !b.hidden});[].forEach.call(c.children,function(b){b.classList.toggle('pri',b===v[0])});c.hidden=!v.length})};pri();
    if(q)q.addEventListener('input',function(){var v=q.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(),n=0,gv=new Map();
      items.forEach(function(it){if(it.b){var ok=!v||it.t.indexOf(v)>=0;it.b.hidden=!ok;if(ok){n++;if(it.g)gv.set(it.g,1)}}});
      items.forEach(function(it){if(it.h)it.h.hidden=!!v&&!gv.has(it.g)});pri();vac.hidden=n>0});
    var k=function(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cerrar()}else if(e.key==='Tab'){var f=[].slice.call(sh.querySelectorAll('button:not([disabled]):not([hidden]),input'));if(!f.length)return;var i=f.indexOf(R.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}};
    document.addEventListener('keydown',k,true);
    cap.addEventListener('click',function(e){if(e.target===cap)cerrar()});x.addEventListener('click',function(){cerrar()});
    var ov=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
    abierto={bg:bg,cap:cap,s:s,k:k,ov:ov,w:setInterval(function(){if(!s.isConnected&&!vivo(s))cerrar()},400)};
    requestAnimationFrame(function(){cap.classList.add('on');var on=L.querySelector('.sO.on');if(on)on.scrollIntoView({block:'center'})})}
  function blanco(e){var t=e.composedPath?e.composedPath()[0]:e.target;if(t&&t.tagName==='OPTION')t=t.parentNode.closest?t.parentNode.closest('select'):t.parentNode;if(t&&t.tagName==='OPTGROUP')t=t.parentNode;return sirve(t)?t:null}
    document.addEventListener('mousedown',function(e){var s=blanco(e);if(!s||e.button!==0)return;e.preventDefault();try{s.blur()}catch(_){}abrir(s)},true);
  var tx=null;
  document.addEventListener('touchstart',function(e){var s=blanco(e);tx=s&&e.touches.length===1?{s:s,x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{capture:true,passive:true});
  document.addEventListener('touchmove',function(e){if(tx&&e.touches[0]&&(Math.abs(e.touches[0].clientX-tx.x)>10||Math.abs(e.touches[0].clientY-tx.y)>10))tx=null},{capture:true,passive:true});
  document.addEventListener('touchend',function(e){var t=tx;tx=null;if(!t||blanco(e)!==t.s)return;if(e.cancelable)e.preventDefault();try{t.s.blur()}catch(_){}abrir(t.s)},{capture:true,passive:false});
  document.addEventListener('click',function(e){var s=blanco(e);if(!s)return;e.preventDefault();if(!abierto)abrir(s)},true);
  document.addEventListener('keydown',function(e){if(abierto)return;var s=blanco(e);if(!s)return;if(e.key===' '||e.key==='Enter'||(e.key==='ArrowDown'&&e.altKey)||e.key==='F4'){e.preventDefault();abrir(s)}},true);
  window.pdSelAbrir=abrir;
})();
