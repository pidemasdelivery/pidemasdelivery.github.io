/* pidemas.pe como app: manifiesto, service worker y botón «Instalar la app».
   El botón (cualquier elemento con data-pd-instalar) solo aparece si el celular puede instalarla y aún no está instalada. */
(function(){if(window.__pdApp)return;window.__pdApp=1;
var d=document,h=d.head;
try{sessionStorage.setItem('pdAppIni','1')}catch(_){}
function link(rel,href){if(!d.querySelector('link[rel="'+rel+'"]')){var l=d.createElement('link');l.rel=rel;l.href=href;h.appendChild(l)}}
link('manifest','/manifest.webmanifest');link('apple-touch-icon','/apple-touch-icon.png');
if(!d.querySelector('meta[name="apple-mobile-web-app-capable"]')){var m=d.createElement('meta');m.name='apple-mobile-web-app-capable';m.content='yes';h.appendChild(m);var t=d.createElement('meta');t.name='apple-mobile-web-app-title';t.content='pidemas.pe';h.appendChild(t)}
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(function(){})})}
var ua=navigator.userAgent||'',ios=/iphone|ipad|ipod/i.test(ua)&&!window.MSStream;
var instalada=function(){try{return window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(_){return false}};
var ev=null;
function pintar(){var ok=!instalada()&&(ev||ios);d.querySelectorAll('[data-pd-instalar]').forEach(function(b){b.hidden=!ok})}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;pintar()});
window.addEventListener('appinstalled',function(){ev=null;pintar()});
function hojaIos(){var x=d.getElementById('pdInsH');if(x){x.hidden=false;return}
  x=d.createElement('div');x.id='pdInsH';
  x.innerHTML='<style>#pdInsH{position:fixed;inset:0;z-index:2147483000;background:rgba(31,26,23,.45);display:flex;align-items:flex-end;justify-content:center;font-family:Inter,system-ui,sans-serif}#pdInsH[hidden]{display:none}#pdInsH .s{background:#FFFFFF;width:100%;max-width:520px;border-radius:20px 20px 0 0;padding:20px 20px calc(20px + env(safe-area-inset-bottom,0px));color:#1F1A17}#pdInsH b.t{display:block;font-size:18px;margin-bottom:12px}#pdInsH ol{margin:0 0 16px;padding-left:20px;font-size:15px;line-height:1.6;color:#3D332D}#pdInsH button{width:100%;min-height:50px;border-radius:14px;border:0;background:#C4410C;color:#FFFFFF;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}</style>'+
  '<div class="s" role="dialog" aria-label="Instalar la app"><b class="t">Instala pidemas.pe en tu iPhone</b><ol><li>Toca el botón Compartir de Safari (el cuadro con la flecha hacia arriba).</li><li>Elige «Agregar a inicio».</li><li>Toca «Agregar».</li></ol><button type="button">Entendido</button></div>';
  x.addEventListener('click',function(e){if(e.target===x||e.target.tagName==='BUTTON')x.hidden=true});d.body.appendChild(x)}
window.pdInstalar=function(){if(ev){ev.prompt();ev.userChoice.finally(function(){ev=null;pintar()})}else if(ios)hojaIos()};
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pd-instalar]');if(b){e.preventDefault();window.pdInstalar()}});
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',pintar);else pintar();
})();
