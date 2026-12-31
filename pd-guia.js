/* Guías (negocios y motorizados) · diseño M: cada paso en una tarjeta con la captura al lado del texto */
(function(){
  var enApp=false;try{enApp=window.self!==window.top}catch(_){enApp=true}
  if(/[?&]app=1/.test(location.search))enApp=true;
  var F='PdInter,Inter,system-ui,sans-serif';
  var css=''+
  'header.top,.heroCard,.hero .pill,.hero .incl,.hero .ctas a[href^="#"]{display:none!important}'+
  '.hero{padding:16px 0 4px!important}.hero .wrap{display:block!important}.hero h1{font-size:20px!important;line-height:1.25!important;margin:0 0 4px!important}.hero .lead{font-size:15px!important;margin:0 0 10px!important}'+
  '.hero .ctas{margin:8px 0 0!important}.hero .ctas .btn{height:44px!important;min-height:44px!important;font-size:15px!important}'+
  'main .paso{display:block!important;padding:12px!important;margin:10px 0!important;border-radius:16px!important;background:#FFFFFF!important;border:1px solid #F1E4DA!important;box-shadow:none!important}'+
  '.paso .tx{padding:0!important}.paso .tx>.ch,.paso .tx>.lead,.paso .figs{display:none!important}'+
  '.paso .mC{display:grid;grid-template-columns:92px minmax(0,1fr);gap:12px;align-items:start}'+
  '.paso .mT{all:unset;box-sizing:border-box;display:block;width:92px;aspect-ratio:270/585;border-radius:12px;overflow:hidden;background:#F6EFE9;border:3px solid #1F1A17;cursor:zoom-in}'+
  '.paso .mT img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}'+
  '.paso .mT.no{display:none}.paso .mC.sinF{grid-template-columns:minmax(0,1fr)}'+
  '.paso .mN{font:700 13px '+F+';color:#C4410C}.paso .mC h2{font-size:18px!important;line-height:1.25!important;margin:2px 0 4px!important}'+
  '.paso .mL{font-size:15px;color:#6B5E55;line-height:1.45;margin:0 0 8px}'+
  '.paso .mM{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:4px;font:600 14px '+F+';color:#C4410C;padding:4px 0}'+
  '.paso .mM svg{transition:transform .2s}.paso.mOn .mM svg{transform:rotate(180deg)}'+
  '.paso .mD{display:none;border-top:1px solid #F1E4DA;margin-top:12px;padding-top:4px}.paso.mOn .mD{display:block}'+
  '.paso .mD p,.paso .mD li{font-size:15px!important}.paso .mD h3{font-size:15px!important;margin:12px 0 4px!important}'+
  '.paso .mG{display:flex;gap:10px;overflow-x:auto;padding:10px 0 2px;scrollbar-width:none}.paso .mG::-webkit-scrollbar{display:none}'+
  '.paso .mG button{all:unset;flex:none;width:92px;cursor:zoom-in;text-align:center}.paso .mG img{display:block;width:92px;aspect-ratio:270/585;object-fit:cover;object-position:top;border-radius:12px;border:3px solid #1F1A17;box-sizing:border-box}.paso .mG span{display:block;font-size:12px;color:#6B5E55;margin-top:4px;line-height:1.3}'+
  '#mZ{position:fixed;inset:0;z-index:9999;background:rgba(31,26,23,.72);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px}'+
  '#mZ img{max-width:min(320px,86vw);max-height:76vh;border-radius:24px;border:6px solid #1F1A17;background:#fff}#mZ p{color:#fff;font:600 14px '+F+';margin:0;text-align:center}'+
  '#mZ button{all:unset;cursor:pointer;color:#1F1A17;background:#fff;border-radius:12px;padding:10px 22px;font:700 15px '+F+'}'+
  '.gFaq{margin:6px 0 4px}.gFaq details{border:1px solid #F1E4DA;border-radius:12px;background:#FFFFFF;margin:6px 0;box-shadow:none}'+
  '.gFaq summary{list-style:none;cursor:pointer;padding:11px 12px;font:600 15px '+F+';color:#1F1A17}'+
  '.gFaq summary::-webkit-details-marker{display:none}.gFaq details>div{padding:0 12px 11px;font-size:14px;color:#6B5E55;line-height:1.5}'+
  '.fin{padding:18px!important}.fin h2{font-size:18px!important}';
  if(enApp)css+='header.pdTop,#pdBnv,.pdAyuda{display:none!important}.hero{padding-top:8px!important}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var CH='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function zoom(src,txt){var z=document.createElement('div');z.id='mZ';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');
    var i=document.createElement('img');i.src=src;i.alt=txt||'';z.appendChild(i);if(txt){var p=document.createElement('p');p.textContent=txt;z.appendChild(p)}
    var b=document.createElement('button');b.type='button';b.textContent='Cerrar';z.appendChild(b);
    var k=function(e){if(e.key==='Escape')c()};var c=function(){z.remove();document.removeEventListener('keydown',k)};
    z.addEventListener('click',function(e){if(e.target===z||e.target===b)c()});document.addEventListener('keydown',k);document.body.appendChild(z)}
  function arma(){
    var P=[].slice.call(document.querySelectorAll('main .paso'));
    P.forEach(function(p,n){var tx=p.querySelector('.tx');if(!tx||p.querySelector('.mC'))return;
      var ch=tx.querySelector('.ch'),h2=ch&&ch.querySelector('h2'),ld=tx.querySelector(':scope>.lead');
      var figs=[].slice.call(p.querySelectorAll('.figs figure'));
      var c=document.createElement('div');c.className='mC'+(figs.length?'':' sinF');
      var t=document.createElement('button');t.type='button';t.className='mT'+(figs.length?'':' no');
      if(figs.length){var im=figs[0].querySelector('img');var ci=document.createElement('img');ci.src=im.getAttribute('src');ci.alt=im.alt||'';ci.loading='lazy';t.appendChild(ci);t.setAttribute('aria-label','Ver captura: '+(im.alt||''));t.addEventListener('click',function(){zoom(im.getAttribute('src'),im.alt)})}
      var d=document.createElement('div');
      d.innerHTML='<div class="mN">Paso '+(n+1)+'</div>';var h=document.createElement('h2');h.textContent=h2?h2.textContent:'';d.appendChild(h);
      if(ld){var l=document.createElement('p');l.className='mL';l.innerHTML=ld.innerHTML;d.appendChild(l)}
      var rest=[].slice.call(tx.children).filter(function(e){return e!==ch&&e!==ld});
      var det=document.createElement('div');det.className='mD';rest.forEach(function(e){det.appendChild(e)});
      if(figs.length>1){var g=document.createElement('div');g.className='mG';figs.forEach(function(f){var fi=f.querySelector('img');var bb=document.createElement('button');bb.type='button';var x=document.createElement('img');x.src=fi.getAttribute('src');x.alt=fi.alt||'';x.loading='lazy';bb.appendChild(x);var sp=document.createElement('span');sp.textContent=(f.querySelector('figcaption')||{}).textContent||fi.alt||'';bb.appendChild(sp);bb.addEventListener('click',function(){zoom(fi.getAttribute('src'),sp.textContent)});g.appendChild(bb)});det.appendChild(g)}
      if(det.childNodes.length){var m=document.createElement('button');m.type='button';m.className='mM';m.innerHTML='<span>Ver cómo se hace</span>'+CH;m.setAttribute('aria-expanded','false');
        m.addEventListener('click',function(){var on=p.classList.toggle('mOn');m.setAttribute('aria-expanded',on?'true':'false');m.firstChild.textContent=on?'Ocultar':'Ver cómo se hace'});d.appendChild(m)}
      c.appendChild(t);c.appendChild(d);tx.insertBefore(c,tx.firstChild);if(det.childNodes.length)tx.appendChild(det);
      /* preguntas frecuentes plegables */
      [].slice.call(det.querySelectorAll('h3')).forEach(function(hh){if(!/preguntas frecuentes/i.test(hh.textContent))return;var ul=hh.nextElementSibling;if(!ul||!/^(UL|OL)$/.test(ul.tagName))return;
        var box=document.createElement('div');box.className='gFaq';
        [].slice.call(ul.children).forEach(function(li){var b=li.querySelector('b');var dd=document.createElement('details');var s=document.createElement('summary');var r=document.createElement('div');
          if(b){s.textContent=b.textContent.replace(/:\s*$/,'');var cl=li.cloneNode(true);cl.querySelector('b').remove();r.innerHTML=cl.innerHTML.replace(/^\s*[:.,]?\s*/,'')}else{s.textContent=li.textContent}
          dd.appendChild(s);if(r.textContent.trim())dd.appendChild(r);box.appendChild(dd)});
        ul.replaceWith(box)})});
    if(location.hash){var h0=document.querySelector(location.hash+'.paso');if(h0&&h0.querySelector('.mM'))h0.querySelector('.mM').click()}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#s"]');if(!a)return;var t=document.querySelector(a.getAttribute('href'));if(t&&t.classList.contains('paso')&&!t.classList.contains('mOn')){var mm=t.querySelector('.mM');if(mm)mm.click()}},true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arma);else arma();
})();
