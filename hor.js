/* Botón de horario (reloj) arriba a la derecha y alerta con la semana completa. Igual que en pidemas.pe */
(function(){if(document.getElementById('bHor'))return;
const HOR={abre:540,ult:1290};
const limaMin=()=>{const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/Lima',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=k=>+(f.find(x=>x.type===k)||{}).value;return (g('hour')%24)*60+g('minute')};
const limaF=o=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Lima',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+(o||0)*864e5));
const dow=f=>new Date(f+'T12:00:00-05:00').getUTCDay();
let CER=[];try{CER=JSON.parse(localStorage.getItem('pd_cerrados')||'[]')||[]}catch(_){}
const cerr=f=>dow(f)===0||CER.includes(f);
const t=x=>{const h=Math.floor(x/60),mi=x%60;return (h%12||12)+':'+String(mi).padStart(2,'0')+' '+(h<12?'am':'pm')};
function proxAbre(m){if(!cerr(limaF())&&m<HOR.abre)return 'hoy';for(let o=1;o<15;o++){const y=limaF(o);if(!cerr(y))return o===1?'mañana':'el '+new Intl.DateTimeFormat('es-PE',{weekday:'long',timeZone:'America/Lima'}).format(new Date(y+'T12:00:00-05:00'))}return 'mañana'}
const est=()=>{const m=limaMin(),ab=!cerr(limaF())&&m>=HOR.abre&&m<HOR.ult;return {m,ab}};
const st=document.createElement('style');st.textContent=`#bHor{margin-left:auto;position:relative;width:48px;height:48px;flex:0 0 48px;border-radius:12px;border:1px solid #F1E4DA;background:#FFFFFF;color:#1F1A17;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}
#bHorP{position:absolute;top:9px;right:9px;width:9px;height:9px;border-radius:5px;background:#B5A69B;border:2px solid #FFFFFF}
#hAl{position:fixed;inset:0;z-index:2147482500;background:#FFFFFF;display:flex;align-items:stretch;justify-content:center;padding:0;box-sizing:border-box;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}
#hAl[hidden]{display:none}
#hAl .c{width:100%;max-width:480px;height:100%;overflow:auto;background:#FFFFFF;border-radius:0;justify-content:center;padding:calc(env(safe-area-inset-top,0px) + 24px) 20px calc(env(safe-area-inset-bottom,0px) + 24px);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
#hAl .ic{width:56px;height:56px;border-radius:50%;background:#FDEBDF;color:#C4410C;display:flex;align-items:center;justify-content:center}
#hAl h2{margin:0;font-size:20px;font-weight:800;color:#1F1A17}
#hAl .es{font-size:14px;font-weight:700;border-radius:999px;padding:6px 12px;color:#15803D;background:#ECF7EF}#hAl .es.ce{color:#6B5E55;background:#F6F1EC}
#hAl .tb{width:100%;margin-top:4px;border:1px solid #F1E4DA;border-radius:16px;padding:4px;box-sizing:border-box}
#hAl .tr{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;font-size:14px;font-weight:600;color:#1F1A17}
#hAl .tr.ce span:last-child{color:#6B5E55}#hAl .tr.hoy{background:#FDEBDF;color:#9A3412;font-weight:700}#hAl .tr.hoy span:last-child{color:#9A3412}
#hAl .nt{font-size:13px;color:#6B5E55;line-height:1.4;margin:0}
#hAl .bp{width:100%;min-height:50px;margin-top:4px;border-radius:14px;border:0;background:#C4410C;color:#FFFFFF;font:inherit;font-size:15px;font-weight:700;cursor:pointer}`;
document.head.appendChild(st);
const hd=document.querySelector('header');if(!hd)return;
const b=document.createElement('button');b.type='button';b.id='bHor';b.setAttribute('aria-label','Ver horario');
b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span id="bHorP"></span>';
const cta=document.getElementById('cta');if(cta&&cta.parentNode===hd){hd.insertBefore(b,cta);cta.style.marginLeft='10px'}else hd.appendChild(b);
const punto=()=>{const p=document.getElementById('bHorP');if(p)p.style.background=est().ab?'#15803D':'#B5A69B'};punto();setInterval(punto,60000);
function abrir(){const {m,ab}=est(),D=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],hoy=dow(limaF()),fd=d=>limaF((d-hoy+7)%7);
  const filas=[1,2,3,4,5,6,0].map(d=>{const c=cerr(fd(d)),fe=c&&d!==0;return '<div class="tr'+(c?' ce':'')+(d===hoy?' hoy':'')+'"><span>'+D[d]+(d===hoy?' · hoy':'')+'</span><span>'+(c?(fe?'Cerrado · feriado':'Cerrado'):t(HOR.abre)+' – '+t(HOR.ult))+'</span></div>'}).join('');
  let a=document.getElementById('hAl');if(!a){a=document.createElement('div');a.id='hAl';a.setAttribute('role','alertdialog');a.setAttribute('aria-modal','true');a.setAttribute('aria-labelledby','hAlT');document.body.appendChild(a);
    a.addEventListener('click',e=>{if(e.target===a||e.target.closest('[data-hc]'))history.back()})}
  a.innerHTML='<div class="c"><span class="ic"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><h2 id="hAlT">Nuestro horario</h2>'+
    '<span class="es'+(ab?'':' ce')+'">'+(ab?'Abierto ahora · hasta '+t(HOR.ult):'Cerrado ahora · abrimos '+proxAbre(m)+' a las '+t(HOR.abre))+'</span>'+
    '<div class="tb">'+filas+'</div><p class="nt">Fuera de horario puedes programar tu pedido y lo atendemos apenas abramos.</p><button type="button" class="bp" data-hc>Entendido</button></div>';
  a.hidden=false;document.documentElement.style.overflow='hidden';history.pushState({pd:'hor'},'')}
addEventListener('popstate',()=>{const a=document.getElementById('hAl');if(a&&!a.hidden){a.hidden=true;document.documentElement.style.overflow=''}});
b.onclick=abrir})();
