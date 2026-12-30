/* Selectores segmentados (2–4 opciones en una caja beige) con el mismo diseño y efecto que
   Negocios / Servicios de la tienda: fondo #F6EFE9, opción marcada blanca con sombra suave
   que se desliza con rebote. Se aplica solo a: .seg y .roles (demo). */
(function(){if(window.__pdSeg)return;window.__pdSeg=1;
var SEL='.seg,.roles';
var css=SEL.split(',').map(function(s){return 'html body '+s+'.pdSg'}).join(',')+'{position:relative!important;display:grid!important;gap:4px!important;padding:4px!important;border-radius:14px!important;background:#F6EFE9!important;border:0!important;box-shadow:none!important;overflow:hidden!important}'
 +SEL.split(',').map(function(s){return 'html body '+s+'.pdSg>button'}).join(',')+'{position:relative;z-index:1;min-height:40px!important;border:0!important;border-radius:10px!important;background:transparent!important;box-shadow:none!important;color:#6B5E55!important;font-family:PdInter,Inter,system-ui,-apple-system,sans-serif!important;font-size:14px!important;font-weight:600!important;transition:color .2s ease,transform .14s ease!important;-webkit-tap-highlight-color:transparent}'
 +SEL.split(',').map(function(s){return 'html body '+s+'.pdSg>button.on,html body '+s+'.pdSg>button[aria-selected="true"]'}).join(',')+'{color:#1F1A17!important;font-weight:800!important}'
 +SEL.split(',').map(function(s){return 'html body '+s+'.pdSg>button:active'}).join(',')+'{transform:scale(.97)}'
 +'.pdSgI{position:absolute;z-index:0;border-radius:10px;background:#FFFFFF;box-shadow:0 4px 12px rgba(31,26,23,.10);pointer-events:none;transition:left .34s cubic-bezier(.3,1.3,.5,1),top .34s cubic-bezier(.3,1.3,.5,1),width .34s cubic-bezier(.3,1.3,.5,1),height .34s cubic-bezier(.3,1.3,.5,1)}';
var st=document.createElement('style');st.id='pdSegCss';st.textContent=css;(document.head||document.documentElement).appendChild(st);
var ult={};/* última posición por selector (sobrevive a que la página vuelva a dibujar el selector) */
function clave(c){return [].map.call(c.querySelectorAll(':scope>button'),function(b){return (b.textContent||'').trim()}).join('|')}
function activo(c){return c.querySelector(':scope>button.on,:scope>button[aria-selected="true"]')}
function pon(c,i,b,anim){if(!b){i.style.opacity='0';return}i.style.opacity='1';if(!anim)i.style.transition='none';i.style.left=b.offsetLeft+'px';i.style.top=b.offsetTop+'px';i.style.width=b.offsetWidth+'px';i.style.height=b.offsetHeight+'px';if(!anim){void i.offsetWidth;i.style.transition=''}}
function prep(c){if(c.__pdSg)return;var bs=c.querySelectorAll(':scope>button');if(bs.length<2||bs.length>5)return;c.__pdSg=1;c.classList.add('pdSg');
  var i=document.createElement('i');i.className='pdSgI';i.setAttribute('aria-hidden','true');c.insertBefore(i,c.firstChild);
  var k=clave(c),b=activo(c),pv=ult[k];
  if(pv&&b&&pv!==(b.textContent||'').trim()){var pb=[].find.call(bs,function(x){return (x.textContent||'').trim()===pv});if(pb){pon(c,i,pb,false);requestAnimationFrame(function(){requestAnimationFrame(function(){pon(c,i,activo(c),true)})})}else pon(c,i,b,false)}else pon(c,i,b,false);
  if(b)ult[k]=(b.textContent||'').trim();
  new MutationObserver(function(){var a=activo(c);pon(c,i,a,true);if(a)ult[k]=(a.textContent||'').trim()}).observe(c,{subtree:true,attributes:true,attributeFilter:['class','aria-selected']});
  c.addEventListener('pointerdown',function(e){var x=e.target.closest&&e.target.closest('button');if(x&&x.parentNode===c)ult[k]=(activo(c)&&activo(c).textContent||'').trim()},true)}
function todo(){[].forEach.call(document.querySelectorAll(SEL),prep)}
new MutationObserver(function(){todo()}).observe(document.documentElement,{childList:true,subtree:true});
addEventListener('resize',function(){[].forEach.call(document.querySelectorAll('.pdSg'),function(c){var i=c.querySelector(':scope>.pdSgI');if(i)pon(c,i,activo(c),false)})});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',todo);else todo()})();
