/* Guías (negocios y motorizados) · diseño A: pasos que se abren y cierran, una captura por paso, preguntas frecuentes plegables */
(function(){
  var enApp=false;try{enApp=window.self!==window.top}catch(_){enApp=true}
  if(/[?&]app=1/.test(location.search))enApp=true;
  var css=''+
  'header.top,.heroCard,.hero .pill,.hero .incl,.hero .ctas a[href^="#"]{display:none!important}'+
  '.hero{padding:16px 0 4px!important}.hero .wrap{display:block!important}.hero h1{font-size:20px!important;line-height:1.25!important;margin:0 0 4px!important}.hero .lead{font-size:15px!important;margin:0 0 10px!important}'+
  '.gMeta{font-size:13px;color:#6B5E55;margin:0 0 4px}'+
  '.hero .ctas{margin:8px 0 0!important}.hero .ctas .btn{height:44px!important;min-height:44px!important;font-size:15px!important}'+
  'main .paso{display:block!important;padding:0!important;margin:10px 0!important;border-radius:16px!important;overflow:hidden}'+
  '.paso .ch{cursor:pointer;padding:14px 14px;gap:10px!important;-webkit-tap-highlight-color:transparent;user-select:none}'+
  '.paso .ch>span:not(.gN){display:none!important}'+
  '.paso .ch .gN{width:28px;height:28px;flex:none;border-radius:50%;background:#FFFFFF;border:1px solid #F1E4DA;color:#6B5E55;display:flex;align-items:center;justify-content:center;font:700 13px PdInter,Inter,system-ui,sans-serif}'+
  '.paso.gOn .ch .gN{background:#C4410C;border-color:#C4410C;color:#FFFFFF}'+
  '.paso .ch>div{flex:1;min-width:0}.paso .ch small{display:none!important}.paso .ch h2{font-size:16px!important;margin:0!important;line-height:1.3!important}'+
  '.paso .ch .gC{flex:none;width:20px;height:20px;color:#6B5E55;transition:transform .25s}.paso.gOn .ch .gC{transform:rotate(180deg)}'+
  '.paso .tx>:not(.ch),.paso .figs{display:none!important}'+
  '.paso.gOn .tx>:not(.ch){display:block!important}.paso.gOn .tx>ol,.paso.gOn .tx>ul{display:block!important}'+
  '.paso.gOn .tx{padding:0 14px 6px}.paso.gOn .ch{padding-left:0;padding-right:0}'+
  '.paso.gOn .figs{display:flex!important;justify-content:center!important;overflow:visible!important;padding:4px 14px 16px!important}'+
  '.paso .figs .tel:not(:first-child){display:none!important}.paso .figs .tel{width:min(230px,64vw)!important}'+
  '.paso .tx p,.paso .tx li{font-size:15px!important}.paso .tx .lead{font-size:14px!important;color:#6B5E55}.paso .tx h3{font-size:15px!important;margin:12px 0 4px!important}'+
  '.gFaq{margin:6px 0 4px}.gFaq details{border:1px solid #F1E4DA;border-radius:12px;background:#FFFFFF;margin:6px 0;box-shadow:none}'+
  '.gFaq summary{list-style:none;cursor:pointer;padding:11px 12px;font:600 15px PdInter,Inter,system-ui,sans-serif;color:#1F1A17;display:flex;gap:8px;align-items:center}'+
  '.gFaq summary::-webkit-details-marker{display:none}.gFaq summary::after{content:"";margin-left:auto;flex:none;width:14px;height:14px;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%236B5E55\' stroke-width=\'2.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .2s}'+
  '.gFaq details[open] summary::after{transform:rotate(180deg)}.gFaq details>div{padding:0 12px 11px;font-size:14px;color:#6B5E55;line-height:1.5}'+
  '.fin{padding:18px!important}.fin h2{font-size:18px!important}';
  if(enApp)css+='header.pdTop,#pdBnv,.pdAyuda{display:none!important}.hero{padding-top:8px!important}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  if(enApp)document.documentElement.classList.add('gApp');
  var CH='<svg class="gC" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function arma(){
    var P=[].slice.call(document.querySelectorAll('main .paso'));if(!P.length)return;
    var lead=document.querySelector('.hero .lead');if(lead&&!document.querySelector('.gMeta')){var m=document.createElement('p');m.className='gMeta';m.textContent=P.length+' pasos · toca cada uno para verlo';var cs=getComputedStyle(lead);m.style.paddingLeft=cs.paddingLeft;m.style.marginLeft=cs.marginLeft;lead.after(m)}
    P.forEach(function(p,i){var ch=p.querySelector('.ch');if(!ch||ch.querySelector('.gN'))return;
      var n=document.createElement('span');n.className='gN';n.textContent=String(i+1);ch.insertBefore(n,ch.firstChild);ch.insertAdjacentHTML('beforeend',CH);
      ch.setAttribute('role','button');ch.setAttribute('tabindex','0');
      var tg=function(){var on=!p.classList.contains('gOn');P.forEach(function(q){q.classList.remove('gOn');q.querySelector('.ch').setAttribute('aria-expanded','false')});if(on){p.classList.add('gOn');ch.setAttribute('aria-expanded','true');var y=p.getBoundingClientRect().top+scrollY-(document.querySelector('header.pdTop')&&!enApp?140:12);scrollTo({top:y,behavior:'smooth'})}};
      ch.addEventListener('click',tg);ch.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}});
      ch.setAttribute('aria-expanded','false');
      /* preguntas frecuentes plegables */
      [].slice.call(p.querySelectorAll('h3')).forEach(function(h){if(!/preguntas frecuentes/i.test(h.textContent))return;var ul=h.nextElementSibling;if(!ul||!/^(UL|OL)$/.test(ul.tagName))return;
        var box=document.createElement('div');box.className='gFaq';
        [].slice.call(ul.children).forEach(function(li){var b=li.querySelector('b');var d=document.createElement('details');var s=document.createElement('summary');var r=document.createElement('div');
          if(b){s.textContent=b.textContent.replace(/:\s*$/,'');var c=li.cloneNode(true);c.querySelector('b').remove();r.innerHTML=c.innerHTML.replace(/^\s*[:.,]?\s*/,'')}else{s.textContent=li.textContent;}
          d.appendChild(s);if(r.textContent.trim())d.appendChild(r);box.appendChild(d)});
        ul.replaceWith(box)})});
    /* abrir el paso del enlace (#s3) o el primero */
    var h=location.hash&&document.querySelector(location.hash+'.paso');(h||P[0]).classList.add('gOn');(h||P[0]).querySelector('.ch').setAttribute('aria-expanded','true');
    /* enlaces internos #sN abren su paso */
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#s"]');if(!a)return;var t=document.querySelector(a.getAttribute('href'));if(t&&t.classList.contains('paso')){e.preventDefault();if(!t.classList.contains('gOn'))t.querySelector('.ch').click()}},true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arma);else arma();
})();

