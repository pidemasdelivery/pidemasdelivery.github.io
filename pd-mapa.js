/* Mapas · diseño A compacto: buscador, «Mi ubicación» y «Pegar enlace» en una fila, y el mapa unido debajo en la misma tarjeta.
   No mueve el mapa ni cambia lo que hace cada botón: solo ordena y da estilo. */
(function(){
  if(window.__pdMapaA)return;window.__pdMapaA=1;
  if(/^\/elixir(\/|$)/.test(location.pathname))return;/* Élixir tiene su propia marca */
  var css='.uA2{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;margin:0!important;width:100%}'+
  '.uA2>button{width:100%!important;min-width:0!important;margin:0!important;height:44px!important;min-height:44px!important;padding:0 8px!important;border-radius:12px!important;font-size:14px!important;font-weight:700!important;gap:6px!important;display:flex!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important;overflow:visible!important;position:relative!important;box-shadow:none!important;outline:none}'+
  '.uA2>button.hide,.uA2>button[hidden]{display:flex!important}'+
  '.uA2>button svg{flex:none;width:18px!important;height:18px!important}'+
  '.uA2>button>span{overflow:hidden;text-overflow:ellipsis}'+
  '.uA2>.uAq.late{border:1px solid #C4410C!important}.uA2>.uAq.late::after{content:"";position:absolute;inset:-1px;border-radius:12px;pointer-events:none;animation:uAqP 1.6s ease-out infinite}@keyframes uAqP{0%{box-shadow:0 0 0 0 rgba(196,65,12,.45)}100%{box-shadow:0 0 0 12px rgba(196,65,12,0)}}@media (prefers-reduced-motion:reduce){.uA2>.uAq.late::after{animation:none;box-shadow:0 0 0 4px rgba(196,65,12,.25)}}'+
  '.uAc{gap:8px!important;padding:10px!important}.uAc .sq{height:44px!important;min-height:44px!important}'+
  '.uAh{display:none!important}'+
  '.uJ{border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;border-bottom:0!important;padding-bottom:8px!important}'+
  '.uJm{border-top-left-radius:0!important;border-top-right-radius:0!important;border:10px solid #FFFFFF!important;border-top:0!important;box-shadow:0 0 0 1px #F1E4DA!important;clip-path:inset(0 -1px -1px -1px round 0 0 16px 16px);border-radius:0 0 16px 16px!important;box-sizing:border-box!important}'+
  '.uTip{position:absolute;left:8px;bottom:8px;z-index:500;background:#FFFFFF;border:1px solid #F1E4DA;border-radius:8px;padding:3px 8px;font:600 12px PdInter,Inter,system-ui,sans-serif;color:#6B5E55;pointer-events:none;display:flex;align-items:center;gap:4px}'+
  '.uTip svg{width:12px;height:12px}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  var PIN='<svg viewBox="0 0 24 24" fill="none" stroke="#C4410C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  var LNK='<svg viewBox="0 0 24 24" fill="none" stroke="#C4410C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
  var txt=function(e){return (e.textContent||'').replace(/\s+/g,' ').trim().toLowerCase()};
  var esAqui=function(b){return b.id==='bAqui'||/ubicaci[oó]n actual|mi ubicaci[oó]n/.test(txt(b))};
  var esPeg=function(b){return /^bPeg/.test(b.id)||/pegar enlace/.test(txt(b))};
  var mapas=[];
  function mapaTras(el){var c=[].slice.call(document.querySelectorAll('#mapa,#pdmcBig,.leaflet-container'));for(var i=0;i<c.length;i++){if(el.compareDocumentPosition(c[i])&Node.DOCUMENT_POSITION_FOLLOWING&&!el.contains(c[i])&&!c[i].closest('.uA2'))return c[i]}return null}
  function rotula(b,t,ic){if(b.__uR)return;b.__uR=1;var sp=b.querySelector('span');var hasSvg=b.querySelector('svg');
    if(sp)sp.textContent=t;else{var keep=hasSvg?hasSvg.outerHTML:'';b.innerHTML=keep+'<span>'+t+'</span>'}
    if(!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',ic)}
  function arma(){
    var p0=null;var bs=[].slice.call(document.querySelectorAll('button')).filter(esAqui);
    bs.forEach(function(aq){if(aq.closest('.uA2')||aq.closest('#pdSelBg'))return;
      var par=aq.parentNode,peg=null;
      for(var up=0;up<3&&par&&!peg;up++){peg=[].slice.call(par.querySelectorAll('button')).filter(function(b){return b!==aq&&esPeg(b)&&!b.closest('.uA2')})[0]||null;if(!peg)par=par.parentNode}
      if(!peg||peg.parentNode!==aq.parentNode)return;
      var card=aq.parentNode;card.classList.add('uAc');
      var row=document.createElement('div');row.className='uA2';
      var first=card.children[[].indexOf.call(card.children,aq)<[].indexOf.call(card.children,peg)?[].indexOf.call(card.children,aq):[].indexOf.call(card.children,peg)];
      card.insertBefore(row,first);row.appendChild(aq);row.appendChild(peg);aq.classList.add('uAq');if(!/\blate\b/.test(document.documentElement.innerHTML.slice(0,0))&&!aq.classList.contains('late')&&!aq.__uL){aq.__uL=1;var usaLate=[].some.call(document.styleSheets,function(ss){try{return [].some.call(ss.cssRules,function(r){return /\.late\b/.test(r.selectorText||'')})}catch(_){return false}});if(!usaLate){aq.classList.add('late');aq.addEventListener('click',function(){aq.classList.remove('late')},{once:true})}}
      rotula(aq,'Mi ubicación','<svg viewBox="0 0 24 24" fill="none" stroke="#C4410C" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>');
      rotula(peg,'Pegar enlace',LNK);
      [].slice.call(card.children).forEach(function(e){if(e!==row&&/toca el mapa/.test(txt(e))&&!e.querySelector('input,button'))e.classList.add('uAh')});
      var m=mapaTras(card);if(m){var w=m;while(w.parentNode&&w.parentNode!==document.body&&w.parentNode.children.length===1&&!w.parentNode.contains(card))w=w.parentNode;p0=w}
      if(m){if(getComputedStyle(m).position==='static')m.style.position='relative';if(!m.querySelector('.uTip')){var tp=document.createElement('div');tp.className='uTip';tp.innerHTML=PIN+'<span>o toca el mapa</span>';m.appendChild(tp)}mapas.push({c:card,m:p0||m,mm:m})}
    });
    une();
  }
  var vis=function(e){if(!e||!e.isConnected)return false;var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
  var obs=null;function une(){var cambio=false;mapas.forEach(function(p){var c=p.c,m=p.m,antes=c.classList.contains('uJ')+'|'+m.style.marginTop;
    m.classList.remove('uJm');c.classList.remove('uJ');['border','border-top','border-radius','box-shadow','box-sizing'].forEach(function(k){m.style.removeProperty(k)});m.style.marginTop=p.mt0==null?(p.mt0=m.style.marginTop,m.style.marginTop):p.mt0;
    var fin=function(){if(antes!==c.classList.contains('uJ')+'|'+m.style.marginTop)cambio=true};
    if(!vis(c)||!vis(m))return fin();var d=m.getBoundingClientRect().top-c.getBoundingClientRect().bottom;
    if(d<0||d>28)return fin();var cr=c.getBoundingClientRect(),mr=m.getBoundingClientRect();if(Math.abs(cr.left-mr.left)>2||Math.abs(cr.width-mr.width)>2)return fin();
    c.classList.add('uJ');m.classList.add('uJm');m.style.setProperty('border','10px solid #FFFFFF','important');m.style.setProperty('border-top','0','important');m.style.setProperty('border-radius','0 0 16px 16px','important');m.style.setProperty('box-shadow','0 0 0 1px #F1E4DA','important');m.style.setProperty('box-sizing','border-box','important');var d2=m.getBoundingClientRect().top-c.getBoundingClientRect().bottom;m.style.marginTop=(parseFloat(getComputedStyle(m).marginTop)-d2)+'px';fin()});
    if(obs)obs.takeRecords();if(cambio)setTimeout(function(){try{dispatchEvent(new Event('resize'))}catch(_){}},30)}
  var t=null;function luego(){clearTimeout(t);t=setTimeout(function(){arma()},60)}
  function go(){arma();obs=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var n=ms[i].target;if(n&&n.closest&&(n.closest('.leaflet-container')||n.closest('#pdSelBg')))continue;luego();return}});obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});obs.takeRecords();addEventListener('resize',function(){clearTimeout(une.t);une.t=setTimeout(une,120)})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
