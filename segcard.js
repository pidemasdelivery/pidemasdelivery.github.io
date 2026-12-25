/* Tarjeta de seguimiento de pedido: el mismo diseño de la pestaña Pedidos de la tienda.
   window.pdSegCard(x) con x de web_seguir / web_mis_pedidos: {id,ref,tipo,estado,creado_en,asignado_en,en_camino_en,entregado_en,moto,costo} */
(function(){if(window.pdSegCard)return;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const css=`.pdSc{box-sizing:border-box;width:100%;display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:22px;background:#FFFFFF;border:1px solid #F1E4DA;box-shadow:0 6px 20px rgba(31,26,23,.07);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#1F1A17;text-align:left}
.pdSc.fin{box-shadow:0 6px 20px rgba(31,26,23,.05)}.pdSc.x{opacity:.75}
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
.pdSc .st.off{background:#F6EFE9;color:#6B5E55}.pdSc .st.off::before{background:#A8988C}`;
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
window.pdSegCard=function(o){estilo();const s=String(o.estado||'').toLowerCase(),canc=/cancel|anul|rechaz/.test(s),fin=/entregad|complet|finaliz/.test(s),k=tipoK(String(o.tipo||''));
  const ref='#'+String(o.ref||String(o.id||'').replace(/-/g,'').slice(0,8)).toUpperCase(),cost=Number(o.costo);
  const head='<div class="h"><span class="lg">'+IC[k]+'</span><span class="t"><b>'+TIP[k]+'</b><small>'+E(ref)+' · '+E(fechaC(o.creado_en))+'</small></span>'+(cost>0?'<b class="m">S/ '+cost.toFixed(2)+'</b>':'')+'</div>';
  if(canc||fin)return '<div class="pdSc fin'+(canc?' x':'')+'">'+head+'<span class="st '+(canc?'off':'on')+'">'+(canc?'Cancelado':'Entregado')+'</span></div>';
  const p=pasos(o),n=p.L.length,c=Math.min(p.cur,n-1);
  return '<div class="pdSc">'+head+'<span class="b5" style="grid-template-columns:repeat('+n+',minmax(0,1fr))" aria-hidden="true">'+p.L.map((_,i)=>'<i class="'+(i<c?'d':i===c?'c':'')+'"></i>').join('')+'</span><span class="f">Paso '+(c+1)+' de '+n+' · '+E(p.L[c].t)+'</span></div>'};
})();
