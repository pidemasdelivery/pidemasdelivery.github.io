/* Tarjeta de seguimiento de pedido: el mismo diseño de la pestaña Pedidos de la tienda.
   window.pdSegCard(x) con x de web_seguir / web_mis_pedidos: {id,ref,tipo,estado,creado_en,asignado_en,en_camino_en,entregado_en,moto,costo} */
(function(){if(window.pdSegCard)return;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const css=`.pdSc{box-sizing:border-box;width:100%;display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:22px;background:#FFFFFF;border:1px solid transparent;box-shadow:0 8px 24px rgba(31,26,23,.12);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#1F1A17;text-align:left}
.pdSc.fin{box-shadow:0 8px 24px rgba(31,26,23,.12)}.pdSc.x{opacity:.75}
.pdSc .h{display:flex;align-items:center;gap:12px}
.pdSc .lg{width:48px;height:48px;flex:0 0 48px;border-radius:14px;background:#FFF4EC;border:1px solid #F1E4DA;display:flex;align-items:center;justify-content:center;color:#C4410C;box-sizing:border-box}
.pdSc .lg svg{width:22px;height:22px}
.pdSc .t{flex:1 1 0%;min-width:0;display:flex;flex-direction:column;gap:2px}
.pdSc .t b{font-size:16px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pdSc .t small{font-size:12.5px;color:#6B5E55;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pdSc .m{font-size:16px;font-weight:800;white-space:nowrap}
.pdSc .b5{display:grid;gap:6px}.pdSc .b5 i{height:6px;border-radius:999px;background:#EDE2DA}.pdSc .b5 i.d{background:#15803D}.pdSc .b5 i.c{background:#C4410C}
.pdSc .f{font-size:12.5px;color:#6B5E55;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pdSc .st{align-self:flex-start;display:inline-block;line-height:26px;height:26px;padding:0 10px;border-radius:999px;font-size:13px;font-weight:800;white-space:nowrap}
.pdSc .st::before{content:'';display:inline-block;vertical-align:middle;margin:-2px 7px 0 0;width:7px;height:7px;border-radius:50%}
.pdSc .st.on{background:#E9F6EE;color:#0F5E2E}.pdSc .st.on::before{background:#16A34A}
.pdSc .st.off{background:#F6EFE9;color:#6B5E55}.pdSc .st.off::before{background:#A8988C}
.pdSc .st.w{background:#FDEBDF;color:#9A330A}.pdSc .st.w::before{background:#C4410C}
.pdSc .ft{display:flex;align-items:center;justify-content:space-between;gap:10px}.pdSc .ft .f{min-width:0}
.pdSc .g{all:unset;display:inline-flex;align-items:center;gap:2px;font-size:14px;font-weight:800;color:#C4410C;white-space:nowrap;cursor:pointer;padding:4px 0}
.pdSc .g svg{width:18px;height:18px;transition:transform .2s}.pdSc.ab .g svg{transform:rotate(180deg)}
.pdSc .dx{display:none;flex-direction:column;gap:8px;border-top:1px dashed #F1E4DA;padding-top:12px}.pdSc.ab .dx{display:flex}
.pdSc .ln{display:flex;justify-content:space-between;gap:12px;font-size:14px;color:#6B5E55}.pdSc .ln b{color:#1F1A17;font-weight:700;text-align:right;min-width:0;overflow-wrap:anywhere}
.pdSc .nt{font-size:13.5px;color:#6B5E55;line-height:1.45;margin:0}
.pdSc .lk{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:14px;background:#C4410C;color:#FFFFFF;font-weight:800;font-size:15px;cursor:pointer;text-align:center}`;
function estilo(){if(document.getElementById('pdScCss'))return;const s=document.createElement('style');s.id='pdScCss';s.textContent=css;(document.head||document.documentElement).appendChild(s)}
const SV=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const IC={compra:SV('<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>'),recojo:SV('<path d="M7 7h11l-3-3M17 17H6l3 3"/>'),encomienda:SV('<path d="M12 3 3 8v8l9 5 9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/>'),pedido:SV('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9h16M10 13h4"/>')};
const tipoK=t=>/compra/.test(t)?'compra':/encomienda/.test(t)?'encomienda':/recojo/.test(t)?'recojo':'pedido';
const TIP={compra:'Compra',recojo:'Recojo y entrega',encomienda:'Encomienda',pedido:'Pedido'};
function fechaC(t){try{const d=new Date(t),k=x=>x.toLocaleDateString('en-CA',{timeZone:'America/Lima'});const h=d.toLocaleTimeString('es-PE',{timeZone:'America/Lima',hour:'numeric',minute:'2-digit'});return k(d)===k(new Date())?'Hoy '+h:k(d)===k(new Date(Date.now()-864e5))?'Ayer '+h:d.toLocaleDateString('es-PE',{timeZone:'America/Lima',day:'numeric',month:'short'}).replace('.','')+' · '+h}catch(e){return ''}}
function pasos(o){const s=String(o.estado||'').toLowerCase();
  const L=[{t:'Pedido recibido',at:o.creado_en},{t:'Motorizado asignado',at:o.asignado_en},{t:o.moto?o.moto+' va en camino':'Va en camino',at:o.en_camino_en},{t:'Tu motorizado llegó',at:o.en_entrega_en},{t:'Pedido entregado',at:o.entregado_en}];
  const pe={pendiente:0,confirmado:0,asignado:1,aceptado:1,pedido_aceptado:1,camino_recojo:1,recogido:2,en_camino:2,camino_entrega:2,en_entrega:3,confirmando_pago:3,entregado:4};
  let cur=pe[s]??0;L.forEach((p,i)=>{if(p.at&&i>cur&&i<4)cur=i});return {L,cur}}
const AB=window.__pdScAb||(window.__pdScAb={});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-scx]');if(!b)return;const c=b.closest('.pdSc');if(!c)return;const k=b.dataset.scx,on=!c.classList.contains('ab');c.classList.toggle('ab',on);AB[k]=on;b.setAttribute('aria-expanded',on);const t=b.querySelector('span');if(t)t.textContent=on?'Ocultar':'Ver detalle'});
const CHV=SV('<path d="m6 9 6 6 6-6"/>');
function detalle(o,k){const L=[].concat(o.det||[]);
  if(o.moto)L.push(['Motorizado',o.moto]);const cost=Number(o.costo);if(cost>0)L.push(['Delivery','S/ '+cost.toFixed(2)]);
  return '<div class="dx">'+L.filter(x=>x&&x[1]).map(x=>'<div class="ln"><span>'+E(x[0])+'</span><b>'+E(x[1])+'</b></div>').join('')+'</div>'}
function pie(txt,id){const ab=!!AB[id];return {ab,h:'<div class="ft"><span class="f">'+txt+'</span><button type="button" class="g" data-scx="'+E(id)+'" aria-expanded="'+ab+'"><span>'+(ab?'Ocultar':'Ver detalle')+'</span>'+CHV+'</button></div>'}}
window.pdSegCard=function(o){estilo();const s=String(o.estado||'').toLowerCase(),canc=/cancel|anul|rechaz/.test(s),fin=/entregad|complet|finaliz/.test(s),k=tipoK(String(o.tipo||''));
  const ref='#'+String(o.ref||String(o.id||'').replace(/-/g,'').slice(0,8)).toUpperCase(),cost=Number(o.costo),id=String(o.id||o.ref||'');
  const head='<div class="h"><span class="lg">'+IC[k]+'</span><span class="t"><b>'+TIP[k]+'</b><small>'+E(ref)+' · '+E(fechaC(o.creado_en))+'</small></span>'+(cost>0?'<b class="m">S/ '+cost.toFixed(2)+'</b>':'')+'</div>';
  if(canc||fin){const P=pie('<span class="st '+(canc?'off':'on')+'">'+(canc?'Cancelado':'Entregado')+'</span>',id);return '<div class="pdSc fin'+(canc?' x':'')+(P.ab?' ab':'')+'">'+head+P.h+detalle(o,k)+'</div>'}
  const p=pasos(o),n=p.L.length,c=Math.min(p.cur,n-1),P=pie('Paso '+(c+1)+' de '+n+' · '+E(p.L[c].t),id);
  return '<div class="pdSc'+(P.ab?' ab':'')+'">'+head+'<span class="b5" style="grid-template-columns:repeat('+n+',minmax(0,1fr))" aria-hidden="true">'+p.L.map((_,i)=>'<i class="'+(i<c?'d':i===c?'c':'')+'"></i>').join('')+'</span>'+P.h+detalle(o,k)+'</div>'};
/* cotización que todavía no es pedido: {id,creado_en,tarifa,estado,nota,boton,href,det} */
window.pdCotCard=function(c){estilo();const cost=Number(c.tarifa),id='cot'+String(c.id||'');
  const head='<div class="h"><span class="lg">'+IC.recojo+'</span><span class="t"><b>Recojo y entrega</b><small>Cotización · '+E(fechaC(c.creado_en))+'</small></span>'+(cost>0?'<b class="m">S/ '+cost.toFixed(2)+'</b>':'')+'</div>';
  const P=pie('<span class="st '+(c.off?'off':'w')+'">'+E(c.estado)+'</span>',id);
  return '<div class="pdSc'+(P.ab?' ab':'')+'">'+head+(c.nota?'<p class="nt">'+E(c.nota)+'</p>':'')+(c.href?'<a class="lk" href="'+E(c.href)+'">'+E(c.boton||'Abrir')+'</a>':'')+P.h+detalle({det:c.det,costo:c.tarifa},'recojo')+'</div>'};
})();
