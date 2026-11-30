/* Pidemás: avisa cada minuto que la tienda está abierta (para "En línea ahora" del panel) */
(function(){
  if(window.__pdLatido)return;window.__pdLatido=1;
  var K='pd_disp',d;
  try{d=localStorage.getItem(K);if(!d||!/^[A-Za-z0-9_-]{8,64}$/.test(d)){d=(Date.now().toString(36)+Math.random().toString(36).slice(2,12)).replace(/[^a-z0-9]/g,'');localStorage.setItem(K,d)}}catch(e){d=d||('t'+Date.now().toString(36)+Math.random().toString(36).slice(2,10))}
  var movil=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),ult=0;
  function app(){try{return matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true}catch(e){return false}}
  function cli(){try{return typeof sb!=='undefined'&&sb&&sb.rpc?sb:null}catch(e){return null}}
  function pag(){var h=String(location.hash||'').replace(/^#\/?/,'').split(/[/?]/)[0];return (location.pathname.replace(/\/+$/,'').split('/').pop()||'inicio')+(h?'/'+h:'')}
  function latir(forzar){
    if(document.visibilityState==='hidden')return;
    var now=Date.now();if(!forzar&&now-ult<50000)return;
    var c=cli();if(!c)return;ult=now;
    try{c.rpc('pd_latido',{p_disp:d,p_pag:pag(),p_movil:movil,p_app:app()}).then(function(){},function(){})}catch(e){}
  }
  setTimeout(function(){latir(true)},2500);
  setInterval(latir,60000);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')latir(true)});
})();
