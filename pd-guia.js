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

/* Diseño K: practica con un pedido de prueba (simulado en esta página; no crea nada real) */
(function(){
  var MOTO=/motorizado/.test(location.pathname);
  var F='PdInter,Inter,system-ui,sans-serif';
  var css='.kP{background:#FFFFFF;border:1px solid #F1E4DA;border-radius:16px;padding:14px;margin:10px 0 14px;font-family:'+F+';color:#1F1A17}'+
  '.kP .kI{width:40px;height:40px;border-radius:50%;background:#FBE9DF;color:#C4410C;display:flex;align-items:center;justify-content:center;margin:0 auto 6px}'+
  '.kP h2{font-size:18px!important;margin:0 0 2px!important;text-align:center}.kP .kS{font-size:14px;color:#6B5E55;text-align:center;margin:0 0 12px;line-height:1.45}'+
  '.kP .kL{display:flex;flex-direction:column;gap:6px;margin:0 0 12px}.kP .kR{display:flex;align-items:center;gap:10px;border:1px solid #F1E4DA;border-radius:12px;padding:10px 12px;font-size:15px;background:#FFFFFF}'+
  '.kP .kR.on{border-color:#C4410C}.kP .kR.ya{color:#6B5E55}.kP .kN{width:24px;height:24px;flex:none;border-radius:50%;border:1px solid #E2D3C7;color:#6B5E55;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}'+
  '.kP .kR.on .kN{background:#C4410C;border-color:#C4410C;color:#fff}.kP .kR.ya .kN{background:#1A7F43;border-color:#1A7F43;color:#fff}'+
  '.kP .kB{width:100%;height:46px;border:0;border-radius:14px;background:#C4410C;color:#fff;font:700 15px '+F+';cursor:pointer}.kP .kB2{background:#FFFFFF;color:#1F1A17;border:1px solid #F1E4DA}'+
  '.kP .kApp{border:1px solid #F1E4DA;border-radius:14px;background:#FFF9F5;padding:10px;margin:0 0 12px}.kP .kTag{display:inline-block;font-size:12px;font-weight:700;color:#9A330A;background:#FDEBDF;border-radius:99px;padding:2px 8px;margin-bottom:6px}'+
  '.kP .kO{background:#FFFFFF;border:1px solid #F1E4DA;border-radius:12px;padding:10px}.kP .kO b{font-size:15px}.kP .kO .kM{font-size:13px;color:#6B5E55;margin-top:2px;line-height:1.45}'+
  '.kP .kG{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.kP .kG3{grid-template-columns:repeat(3,1fr)}'+
  '.kP .kC{display:flex;gap:8px;justify-content:center;margin-top:10px}.kP .kC input{width:150px;height:46px;border:1px solid #E2D3C7;border-radius:12px;text-align:center;font:700 20px '+F+';letter-spacing:6px;background:#fff}'+
  '.kP .kE{font-size:13px;color:#B42318;text-align:center;min-height:18px;margin-top:6px}.kP .kT{font-size:13px;color:#6B5E55;text-align:center;margin-top:8px}'+
  '.kP .kFin{text-align:center;padding:6px 0}.kP .kFin .kI{background:#E7F5EC;color:#1A7F43}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var BELL='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>';
  var OK='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var COD=String(1000+Math.floor(Math.random()*9000));
  var PASOS=MOTO?['Acepta el pedido','Recoge en el local','Cobra al cliente','Entrega con el código']:['Acepta el pedido','Márcalo como listo','Entrégalo con el código'];
  var paso=-1,box;
  function lista(){return '<div class="kL">'+PASOS.map(function(t,i){var c=i<paso?'ya':i===paso?'on':'';return '<div class="kR '+c+'"><span class="kN">'+(i<paso?OK:i+1)+'</span><span>'+t+'</span></div>'}).join('')+'</div>'}
  function pinta(h){box.innerHTML=h;var b=box.querySelector('[data-k]');}
  function inicio(){paso=-1;pinta('<span class="kI">'+BELL+'</span><h2>Practica con un pedido de prueba</h2><p class="kS">Te llega un pedido falso para practicar sin miedo. No es real: no se crea nada ni se cobra nada.</p>'+lista()+'<button type="button" class="kB" data-k="go">Probar ahora</button>')}
  function app(h){return '<div class="kApp"><span class="kTag">Prueba</span>'+h+'</div>'}
  function orden(extra){return '<div class="kO"><b>Pedido de prueba · Pollo a la brasa</b><div class="kM">1/4 de pollo con papas · S/ 25.00<br>Entrega: Calle Lima 45'+(MOTO?' · Cliente paga en efectivo':'')+'</div>'+(extra||'')+'</div>'}
  function err(t){var e=box.querySelector('.kE');if(e)e.textContent=t}
  function sig(){paso++;dibuja()}
  function dibuja(){
    var h=lista();
    if(paso>=PASOS.length){pinta('<div class="kFin"><span class="kI">'+OK.replace(/13/g,'22')+'</span><h2>¡Lo hiciste!</h2><p class="kS">Así se atiende un pedido real. Cuando llegue uno, haz lo mismo.</p></div><div class="kG"><button type="button" class="kB kB2" data-k="re">Practicar otra vez</button><button type="button" class="kB" data-k="guia">Ver la guía</button></div>');return}
    if(!MOTO){
      if(paso===0)h+=app('<div style="font-size:13px;font-weight:700;color:#C4410C;margin-bottom:6px">Pedido nuevo</div>'+orden('<div class="kM" style="margin-top:8px">¿En cuánto lo tienes listo?</div><div class="kG kG3"><button type="button" class="kB kB2" data-k="t">10 min</button><button type="button" class="kB kB2" data-k="t">20 min</button><button type="button" class="kB kB2" data-k="t">30 min</button></div>'))+'<p class="kT">Elige un tiempo para aceptarlo.</p>';
      if(paso===1)h+=app(orden('<div class="kM" style="margin-top:6px">Preparando… cuando esté empacado:</div><div style="margin-top:8px"><button type="button" class="kB" data-k="n">Listo para recoger</button></div>'));
      if(paso===2)h+=app(orden('<div class="kM" style="margin-top:6px">Llegó el motorizado. Pídele su código de recojo y escríbelo.</div><div class="kT" style="margin-top:6px">El motorizado te dice: <b style="color:#1F1A17">'+COD+'</b></div><div class="kC"><input inputmode="numeric" maxlength="4" placeholder="····" aria-label="Código de recojo"></div><div class="kE" aria-live="polite"></div><div style="margin-top:6px"><button type="button" class="kB" data-k="cod">Entregar al motorizado</button></div>'));
    }else{
      if(paso===0)h+=app('<div style="font-size:13px;font-weight:700;color:#C4410C;margin-bottom:6px">Te asignaron un pedido</div>'+orden('<div style="margin-top:8px"><button type="button" class="kB" data-k="n">Aceptar</button></div>'))+'<p class="kT">En la app real también suena un aviso.</p>';
      if(paso===1)h+=app(orden('<div class="kM" style="margin-top:6px">Llegaste al local. Muestra tu código de recojo:</div><div class="kT" style="font-size:24px;font-weight:800;color:#1F1A17;letter-spacing:4px">'+(+COD+1111)%10000+'</div><div style="margin-top:6px"><button type="button" class="kB" data-k="n">Ya recogí el pedido</button></div>'));
      if(paso===2)h+=app(orden('<div class="kM" style="margin-top:6px">El cliente te paga con S/ 50. ¿Cuánto le das de vuelto?</div><div class="kG kG3"><button type="button" class="kB kB2" data-k="v" data-v="15">S/ 15</button><button type="button" class="kB kB2" data-k="v" data-v="25">S/ 25</button><button type="button" class="kB kB2" data-k="v" data-v="35">S/ 35</button></div><div class="kE" aria-live="polite"></div>'));
      if(paso===3)h+=app(orden('<div class="kM" style="margin-top:6px">Pídele al cliente su código de entrega y escríbelo.</div><div class="kT" style="margin-top:6px">El cliente te dice: <b style="color:#1F1A17">'+COD+'</b></div><div class="kC"><input inputmode="numeric" maxlength="4" placeholder="····" aria-label="Código de entrega"></div><div class="kE" aria-live="polite"></div><div style="margin-top:6px"><button type="button" class="kB" data-k="cod">Finalizar entrega</button></div>'));
    }
    h+='<div class="kT"><button type="button" data-k="re" style="all:unset;cursor:pointer;color:#6B5E55;text-decoration:underline">Salir de la práctica</button></div>';
    pinta(h);var i=box.querySelector('input');if(i)i.addEventListener('input',function(){err('')});
  }
  function clic(e){var b=e.target.closest('[data-k]');if(!b||!box.contains(b))return;var k=b.dataset.k;
    if(k==='go'){paso=0;dibuja();box.scrollIntoView({behavior:'smooth',block:'start'})}
    else if(k==='t'||k==='n')sig();
    else if(k==='v'){if(b.dataset.v==='25')sig();else err('Revisa la cuenta: te paga S/ 50 y el pedido cuesta S/ 25.')}
    else if(k==='cod'){var v=(box.querySelector('input')||{}).value||'';if(v.trim()===COD)sig();else err(v?'Ese código no coincide. Vuelve a intentarlo.':'Escribe el código primero.')}
    else if(k==='re'){inicio()}
    else if(k==='guia'){inicio();var p=document.querySelector('main .paso');if(p)p.scrollIntoView({behavior:'smooth'})}
  }
  function arma(){var m=document.querySelector('main .wrap');if(!m||document.querySelector('.kP'))return;box=document.createElement('section');box.className='kP';box.setAttribute('aria-label','Pedido de prueba');m.insertBefore(box,m.firstChild);box.addEventListener('click',clic);inicio()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arma);else arma();
})();
