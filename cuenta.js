(function(){if(document.getElementById('pdCtaCss'))return;const s=document.createElement('style');s.id='pdCtaCss';s.textContent='.cIn{min-height:40px;padding:0 16px;border-radius:12px;border:1px solid #E9DFD6;background:#fff;font-weight:800;font-size:14.5px;color:#1F1A17;cursor:pointer;font-family:inherit}.cAv{width:40px;height:40px;border-radius:50%;border:0;background:#FDEBDF;color:#C4410C;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;font-family:inherit}#cta{margin-left:auto;flex:none}';document.head.appendChild(s)})();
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

(function(){
const GOO='<svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const FBI='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#FFFFFF" d="M13.4 19.5v-6h2l.3-2.4h-2.3V9.6c0-.7.2-1.2 1.2-1.2h1.2V6.3c-.2 0-1-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.8h-2v2.4h2v6z"/></svg>';
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
let sb=null,U=null;
try{sb=supabase.createClient('https://escxesvzndmyfuteawey.supabase.co','sb_publishable_pCP210JJcN3NP3a6Y2c--w_c7C0PjaU',{auth:{storageKey:'pidemas-tienda-cliente',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(_){}
const TND=/^\/tienda(\/|$)/.test(location.pathname);
if(!document.getElementById('pdcCss')){const st=document.createElement('style');st.id='pdcCss';st.textContent='#csh{position:fixed;inset:0;z-index:2147483000;background:rgba(31,26,23,.45);display:none;align-items:flex-end;justify-content:center;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#1F1A17}#csh.on{display:flex}\n#csh *{box-sizing:border-box}#csh button{font-family:inherit;box-shadow:none!important}\n#csh .sC{width:100%;max-width:520px;background:#fff;border-radius:22px 22px 0 0;padding:0 18px calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:0;max-height:80vh;max-height:88dvh;overflow:auto;overscroll-behavior:contain;text-align:left}\n#csh.on .sC{animation:pdcSube .24s cubic-bezier(.2,.8,.2,1)}@keyframes pdcSube{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}\n#csh .sIn{display:flex;flex-direction:column;gap:10px;padding-top:6px}\n#csh .sTop{position:sticky;top:0;z-index:2;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:16px 0 10px;border-bottom:1px solid #F1E4DA;margin-bottom:8px}\n#csh .sTop b{font-size:19px;font-weight:800}\n#csh .sCl{width:42px;height:42px;border-radius:12px;border:1px solid #E9DFD6;background:#fff;color:#1F1A17;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}\n#csh .sT{font-size:21px;font-weight:800;text-align:center}#csh .sP{margin:0 0 4px;text-align:center;font-size:14.5px;color:#6B5E55;line-height:1.45}\n#csh .sB{min-height:52px;width:100%;border-radius:14px;border:1px solid #E9DFD6;background:#fff;display:flex;align-items:center;justify-content:center;gap:12px;font-weight:800;font-size:16px;color:#1F1A17;cursor:pointer}\n#csh .sM{font-size:14px;color:#B42318;text-align:center}#csh .sM:empty{display:none}\n#csh .sL{margin:2px 0 0;text-align:center;font-size:12.5px;color:#6B5E55}#csh .sL a{color:#C4410C;text-decoration:underline}\n#csh .mdIn{display:flex;flex-direction:column;gap:12px;padding-top:6px}\n#csh.pg{background:#FDF8F4;align-items:stretch}#csh.pg .sC{max-width:none;width:100%;height:100%;max-height:none;border-radius:0;background:#FDF8F4;padding:0 16px calc(20px + env(safe-area-inset-bottom))}#csh.pg.on .sC{animation:pdcPg .22s cubic-bezier(.2,.8,.2,1)}@keyframes pdcPg{from{transform:translateX(28px);opacity:.5}to{transform:none;opacity:1}}#csh.pg .sTop{background:#FFFFFF;border-bottom:1px solid #F1E4DA;min-height:48px;box-sizing:content-box;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px 14px;margin:0 -16px 12px;gap:12px}#csh .cTt{flex:1 1 0%;min-width:0}#csh .cKk{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#6B5E55}#csh .cH1{font-size:22px;font-weight:800;letter-spacing:-.01em;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#csh .cIb{position:relative;width:48px;height:48px;flex:0 0 48px;border-radius:12px;border:1px solid #F1E4DA;background:#FFFFFF;display:flex;align-items:center;justify-content:center;color:#1F1A17;padding:0;cursor:pointer}#csh .cBd{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#C4410C;color:#fff;font-size:11.5px;font-weight:800;display:flex;align-items:center;justify-content:center;box-sizing:border-box}#csh.pg .sTop .sCl{border:0;background:transparent}#csh.pg .mdIn{max-width:560px;width:100%;margin:0 auto}#csh .ubOk{display:flex;align-items:center;gap:10px;background:#FFFFFF;border:1px solid #F1E4DA;border-radius:16px;padding:12px 14px}#csh .ubOk .pt{width:12px;height:12px;border-radius:50%;background:#C4410C;flex:none;box-shadow:0 0 0 3px #FFF4EC}#csh .ubOk .v{flex:1;min-width:0}#csh .ubOk .v small{display:block;font-size:12px;color:#6B5E55;font-weight:600}#csh .ubOk .v b{display:block;font-size:15px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#csh .ubOk .cb{flex:none;border:0;background:none;padding:8px 4px;font:inherit;font-weight:700;font-size:14.5px;color:#9A330A;cursor:pointer;min-height:0;width:auto}#csh .ubC{background:#FFFFFF;border:1px solid #F1E4DA;border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:10px}#csh .ubC .bb{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:50px;border:1px solid #E9DFD6;border-radius:14px;background:#FFFFFF;color:#1F1A17;font:700 15px/1.2 Inter,system-ui,sans-serif;cursor:pointer}#csh .ubC .bb svg{width:20px;height:20px;color:#C4410C}#csh .ubC .tm{display:flex;align-items:center;justify-content:center;gap:6px;color:#6B5E55;font-weight:600;font-size:14px}#csh .ubC .nt2{display:flex;align-items:center;gap:8px;font-size:13px;color:#6B5E55}#csh .mpv{position:relative;display:block;width:100%;height:280px;border-radius:18px;border:1px solid #F1E4DA;overflow:hidden;cursor:pointer;padding:0;background-color:#EEF1EA}#csh .mpv i{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#C4410C;border:3px solid #FFFFFF}#csh .mpv span{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:#FFFFFF;border-radius:999px;padding:8px 14px;font-weight:700;font-size:14px;color:#1F1A17;border:1px solid #E9DFD6;white-space:nowrap}#csh.cnv .sC{padding-bottom:calc(92px + env(safe-area-inset-bottom))}#pdcNav{position:fixed;left:0;right:0;bottom:0;z-index:2;display:flex;background:#FFFFFF;border-top:1px solid #F1E4DA;padding:2px 6px calc(env(safe-area-inset-bottom,0px) + 8px)}#pdcNav button{flex:1 1 0%;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 0 4px;border:0;background:transparent;color:#6B5E55;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;min-height:0;border-radius:0}#pdcNav .i{width:52px;height:30px;border-radius:999px;display:flex;align-items:center;justify-content:center}#pdcNav button.on{color:#C4410C;font-weight:800}#pdcNav button.on .i{background:#FDEBDF}@media (prefers-reduced-motion:reduce){#csh.pg.on .sC{animation:none}}#csh .pe{background:#FFFFFF;border:1px solid #F1E4DA;border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}#csh .pe .h{display:flex;flex-direction:column;gap:2px}#csh .pe .h b{font-size:16px;font-weight:800}#csh .pe .h span{font-size:13px;color:#6B5E55;font-weight:600}#csh .pe p{margin:0;font-size:14px;color:#6B5E55;line-height:1.4}#csh .pe .est{font-size:15px;font-weight:800;color:#C4410C}#csh .pe .est.ok{color:#15803D}#csh .pe .est.no{color:#B42318}#csh .pe .bar{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}#csh .pe .bar i{height:6px;border-radius:4px;background:#F1E4DA}#csh .pe .bar i.on{background:#C4410C}#csh .pe .bar.ok i.on{background:#15803D}#csh .pe .lb{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font-size:11.5px;color:#8A7B70;font-weight:600}\n#csh .cdh{padding:14px;border-radius:18px;border:1px solid #F1E4DA;background:#FFFFFF;display:flex;flex-direction:column;gap:10px}\n#csh .lbh{font-size:14px;font-weight:800;color:#1F1A17;letter-spacing:0;text-transform:none}\n#csh .nt{font-size:13px;color:#6B5E55;margin-top:-6px}\n#csh .fh{display:flex;flex-direction:column;gap:6px}#csh .fh label{font-size:14px;font-weight:700}\n#csh .fh input{height:52px;border-radius:14px;border:1.5px solid #F1E4DA;background:#FFFFFF;padding:0 14px;font:500 16px Inter,system-ui,sans-serif;color:#1F1A17;outline:none;width:100%}#csh .fh input:focus{border-color:#C4410C}\n#csh .lc{display:flex;gap:10px;align-items:center;padding:12px;border-radius:14px;background:#FFF4EC}#csh .lc.on{background:#E9F6EE}\n#csh .lc .i{width:40px;height:40px;border-radius:12px;background:#FFFFFF;color:#C4410C;display:flex;align-items:center;justify-content:center;flex:none}#csh .lc.on .i{color:#15803D}\n#csh .lc .tx{display:flex;flex-direction:column;flex:1;min-width:0;font-size:13px;color:#6B5E55;line-height:1.35}#csh .lc .tx b{font-size:15px;color:#1F1A17}\n#csh .two2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n#csh .bs{min-height:48px;border-radius:14px;border:1px solid #E9DFD6;background:#fff;color:#1F1A17;font-weight:800;font-size:14.5px;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;padding:0 8px}#csh .bs svg{color:#C4410C}\n#csh .bp{min-height:54px;width:100%;border:0;border-radius:14px;background:#C4410C;color:#fff;font-weight:800;font-size:16px;cursor:pointer}\n#csh .bo{min-height:54px;width:100%;border-radius:14px;border:1px solid #F4C7C3;background:#fff;color:#B42318;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}\n#csh .ava2{width:52px;height:52px;border-radius:50%;background:#FDEBDF center/cover no-repeat;color:#C4410C;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;flex:none}\n#csh .ms{font-size:14px;font-weight:700;color:#B42318}#csh .ms.ok{color:#15803D}\n#csh .mdE{display:flex;flex-direction:column;gap:8px;margin-top:4px}\n#csh .spin{width:18px;height:18px;border-radius:50%;border:2.5px solid #F1E4DA;border-top-color:#C4410C;animation:pdcSp .8s linear infinite;display:inline-block}@keyframes pdcSp{to{transform:rotate(360deg)}}\n#mdm{position:fixed;inset:0;z-index:2147483001;background:#FDF8F4;display:none;flex-direction:column;font-family:Inter,system-ui,sans-serif}#mdm.on{display:flex}\n#mdm .mmW{flex:1;position:relative}#mmMap{position:absolute;inset:0}\n#mdm .mmPin{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);color:#C4410C;z-index:500;pointer-events:none}#mdm .mmPin svg{width:42px!important;height:42px!important;fill:#fff}\n#mdm .mmTip{position:absolute;left:12px;right:12px;top:12px;z-index:500;background:#fff;border:1px solid #F1E4DA;border-radius:12px;padding:10px 12px;font-size:14px;font-weight:600;text-align:center}\n#mdm .mdF{flex:none;background:#fff;border-top:1px solid #F1E4DA;padding:12px 16px calc(12px + env(safe-area-inset-bottom))}\n#mdm .bp{min-height:54px;width:100%;border:0;border-radius:14px;background:#C4410C;color:#fff;font-weight:800;font-size:16px;cursor:pointer}';document.head.appendChild(st)}
let sh=document.getElementById('csh');if(!sh){sh=document.createElement('div');sh.id='csh';sh.className='csh';sh.innerHTML='<div class="sC" role="dialog" aria-modal="true"></div>';document.body.appendChild(sh)}
sh.classList.add('pdmcFull');/* que la tienda no la trate como sus ventanas (sin barra para arrastrar ni efectos) */
const box=document.getElementById('cta');
const nombre=()=>{const m=(U&&U.user_metadata)||{};return String(m.full_name||m.name||'').trim()};
function pintar(){
  if(!box)return;
  if(!U){box.innerHTML='<button type="button" data-pd-no-a class="cIn" data-pdc="abrir">Ingresar</button>';return}
  const n=nombre(),ini=(n||U.email||'C').trim().charAt(0).toUpperCase();
  box.innerHTML='<button type="button" data-pd-no-a class="cAv" data-pdc="abrir" aria-label="Mi cuenta">'+E(ini)+'</button>';
  const h=document.getElementById('hola');if(h&&n)h.textContent='Hola, '+n.split(/\s+/)[0];
}
const LS={get(){try{return JSON.parse(localStorage.getItem('pidemas_customer_info')||'null')||{}}catch(_){return {}}},set(o){try{localStorage.setItem('pidemas_customer_info',JSON.stringify(Object.assign(LS.get(),o)))}catch(_){}}};
function datos(){const m=(U&&U.user_metadata)||{},l=LS.get();const n=v=>{const x=Number(v);return v!==''&&v!=null&&isFinite(x)?x:null};
  return {nombre:m.full_name||m.name||l.nombre_cliente||'',telefono:String(m.phone||l.telefono_cliente||'').replace(/\D/g,'').replace(/^51(?=9\d{8}$)/,''),direccion:m.address||l.direccion||'',referencia:m.address_reference||l.referencia||'',lat:n(m.delivery_lat??l.lat),lng:n(m.delivery_lng??l.lng)}}
const fl=(id,lab,v,ex)=>'<label class="sK" for="'+id+'">'+lab+'</label><div class="sF"><input id="'+id+'" value="'+E(v||'')+'" '+(ex||'')+'></div>';
async function guardar(b){const m=document.getElementById('sMsg');const v=id=>document.getElementById(id).value.trim();
  const nom=v('pNom'),tel=v('pTel').replace(/\D/g,'').replace(/^51(?=9\d{8}$)/,'');
  if(nom.length<2){m.textContent='Escribe tu nombre.';return}if(tel&&!/^9\d{8}$/.test(tel)){m.textContent='El celular tiene 9 dígitos y empieza con 9.';return}
  const data={full_name:nom,phone:tel,address:v('pDir'),address_reference:v('pRef')};b.disabled=true;b.textContent='Guardando…';m.textContent='';
  LS.set({nombre_cliente:nom,telefono_cliente:tel,direccion:data.address,referencia:data.address_reference});
  try{const {data:r,error}=await sb.auth.updateUser({data});if(error)throw error;if(r&&r.user)U=r.user;pintar();b.textContent='Datos guardados';setTimeout(()=>{b.disabled=false;b.textContent='Guardar mis datos'},1600)}
  catch(e){b.disabled=false;b.textContent='Guardar mis datos';m.textContent='No se pudo guardar. Revisa tu internet e inténtalo otra vez.'}}
function ubi(b){const o=document.getElementById('sUb');if(!navigator.geolocation){o.textContent='Este teléfono no permite obtener la ubicación.';return}
  b.disabled=true;o.textContent='Buscando tu ubicación…';
  navigator.geolocation.getCurrentPosition(async p=>{const lat=+p.coords.latitude.toFixed(6),lng=+p.coords.longitude.toFixed(6);LS.set({lat,lng});
    try{const {data:r,error}=await sb.auth.updateUser({data:{delivery_lat:lat,delivery_lng:lng}});if(error)throw error;if(r&&r.user)U=r.user;o.textContent='Ubicación guardada.'}catch(_){o.textContent='Se guardó en este teléfono.'}b.disabled=false},
    ()=>{b.disabled=false;o.textContent='No se pudo obtener tu ubicación. Activa el GPS y dale permiso.'},{enableHighAccuracy:true,timeout:15000})}

const S=d=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block!important">'+d+'</svg>';
const IC={back:S('<path d="m15 6-6 6 6 6"/>'),pin:S('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),check:S('<path d="m5 12 5 5 9-10"/>'),gps:S('<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="8"/>'),map:S('<path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3z"/><path d="M9 4v13M15 7v13"/>'),out:S('<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>')};
const V={f:null,lat:null,lng:null,msg:'',ok:0,loc:'',busc:false,busy:false};
function vista(){const d=datos();V.f={nombre:d.nombre,telefono:d.telefono,direccion:d.direccion,referencia:d.referencia};V.lat=d.lat;V.lng=d.lng;V.msg='';V.loc='';V.busc=false;V.busy=false;V.sec=null;V.solo=0;
  const XB='<button type="button" data-pd-no-a class="sCl" data-pdc="cerrar" aria-label="Cerrar"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="display:block!important"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  sh.querySelector('.sC').innerHTML='<div class="sTop"><b>Mi perfil</b>'+XB+'</div><div class="mdIn" id="mdv"></div>';
  sh.classList.add('pg');if(!sh.classList.contains('on'))history.pushState({pd:'sh'},'');sh.classList.add('on');document.body.style.overflow='hidden';pv();sh.querySelector('.sC').scrollTop=0}
function leeV(){const el=document.getElementById('mdv');if(!el)return;el.querySelectorAll('[data-hin]').forEach(i=>{V.f[i.dataset.hin]=i.value})}
const pTIP=t=>/compra/.test(t)?'Compra':/encomienda/.test(t)?'Encomienda':/recojo/.test(t)?'Recojo y entrega':'Pedido';
const pfh=d=>d?new Intl.DateTimeFormat('es-PE',{timeZone:'America/Lima',weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}).format(new Date(d)).replace(/a\.?\s?m\.?/,'am').replace(/p\.?\s?m\.?/,'pm').replace(/\./g,'').replace(/\u00a0/g,' '):'';
function pFase(e){e=String(e||'').toLowerCase();if(/cancel|anul|rechaz|no_entreg/.test(e))return -1;if(/entregad|complet|finaliz/.test(e))return 3;if(/camino|entrega|recog/.test(e))return 2;if(/asign|acept|prepar|listo/.test(e))return 1;return 0}
function pTar(x){return window.pdSegCard?window.pdSegCard(x):''}
async function pCarga(){let R=[];
  try{const {data}=await sb.rpc('web_mis_pedidos');if(Array.isArray(data))R=data}catch(_){}
  try{let L=JSON.parse(localStorage.getItem('pd_web_mios')||'[]').filter(x=>x&&x.id&&x.tel&&Date.now()-x.t<30*864e5);const G={};L.forEach(x=>{(G[x.tel]=G[x.tel]||[]).push(x.id)});
    for(const t in G){try{const {data}=await sb.rpc('web_seguir',{p_tel:t,p_ref:null,p_ids:G[t]});(data||[]).forEach(x=>{if(!R.some(y=>y.id===x.id))R.push(x)})}catch(_){}}}catch(_){}
  R.sort((a,b)=>new Date(b.creado_en)-new Date(a.creado_en));
  if(V.sec!=='ped')return;V.ped=R;pv();clearTimeout(V.pT);V.pT=setTimeout(()=>{if(V.sec==='ped'&&!document.hidden)pCarga()},30000)}
function mpBg(la,ln,z){const n=2**z,x=(+ln+180)/360*n,r=+la*Math.PI/180,y=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n,tx=Math.floor(x),ty=Math.floor(y),px=(x-tx)*256,py=(y-ty)*256,bg=[],ps=[];
  for(let dx=-2;dx<=2;dx++)for(let dy=-1;dy<=1;dy++){bg.push('url(https://tile.openstreetmap.org/'+z+'/'+(tx+dx)+'/'+(ty+dy)+'.png)');ps.push('calc(50% + '+Math.round(-px+dx*256+128)+'px) calc(50% + '+Math.round(-py+dy*256+128)+'px)')}
  return 'background-image:'+bg.join(',')+';background-position:'+ps.join(',')+';background-repeat:no-repeat;background-size:256px 256px'}
function pv(){const el=document.getElementById('mdv');if(!el)return;const m=(U&&U.user_metadata)||{},f=V.f,on=V.lat!=null&&V.lng!=null,av=m.avatar_url||m.picture||'';
  const pvd=String((U&&U.app_metadata&&U.app_metadata.provider)||'').toLowerCase(),nm=pvd==='google'?'Google':pvd==='facebook'?'Facebook':'';
  const nomV=m.full_name||m.name||f.nombre||'Cliente',ini=String(nomV||'C').trim().charAt(0).toUpperCase();
  const sc=sh.querySelector('.sC').scrollTop,top=sh.querySelector('.sTop');
  const XB='<button type="button" data-pd-no-a class="sCl" data-pdc="cerrar" aria-label="Cerrar"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="display:block!important"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  const BK='<button type="button" data-pd-no-a class="sCl" data-pdc="vatras" aria-label="Volver"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="display:block!important"><path d="M15 18l-6-6 6-6"/></svg></button>';
  const BC=BK.replace('data-pdc="vatras"','data-pdc="cerrar"');
  const tab=true;
  const tit=V.sec==='datos'?'Mis datos':V.sec==='dir'?'Mi dirección':V.sec==='ped'?'Mis pedidos':'Mi perfil',kk=V.sec==='ped'?'Tus compras':V.sec?'Mi perfil':'Tu cuenta';
  const IB=(c,l,svg,x)=>'<button type="button" data-pd-no-a class="cIb" data-pdc="'+c+'" aria-label="'+l+'">'+svg+(x||'')+'</button>';
  const SV=p=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
  let der='';if(V.sec==='ped')der+=IB('precarga','Actualizar',SV('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'));
  if(typeof window.pdAbrirCarrito==='function'){const n=typeof window.pdCarritoN==='function'?window.pdCarritoN():0;der+=IB('pcarrito','Ver tu pedido',SV('<path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6 5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>'),n?'<span class="cBd">'+n+'</span>':'')}
  const izq=IB(V.sec&&!V.solo?'vatras':'cerrar','Volver',SV('<path d="M15 18l-6-6 6-6"/>'));
  if(top)top.innerHTML=izq+'<div class="cTt"><div class="cKk">'+kk+'</div><div class="cH1">'+tit+'</div></div>'+(der?'<div style="display:flex;gap:10px;flex:none">'+der+'</div>':'');
  const msg=V.msg?'<div class="ms'+(V.ok?' ok':'')+'">'+E(V.msg)+'</div>':'';
  if(!V.sec){
    const tl=String(f.telefono||'').replace(/\D/g,''),tf=tl.length===9?tl.replace(/(\d{3})(\d{3})(\d{3})/,'$1 $2 $3'):'';
    const CH='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5A69B" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="flex:none"><path d="M9 6l6 6-6 6"/></svg>';
    const ic=(p,bg,c)=>'<span style="width:40px;height:40px;border-radius:12px;background:'+(bg||'#FFF4EC')+';color:'+(c||'#C4410C')+';display:flex;align-items:center;justify-content:center;flex:none"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg></span>';
    const fila=(at,i,t,sub,ult)=>{const A=/^href/.test(at);return '<'+(A?'a data-pd-no-a '+at:'button type="button" data-pd-no-a '+at)+' style="display:flex;align-items:center;gap:14px;padding:14px 16px;width:100%;min-height:0;box-sizing:border-box;background:#FFFFFF;border:0;border-radius:0;'+(ult?'':'border-bottom:1px solid #F1E4DA;')+'text-align:left;color:#1F1A17;text-decoration:none;font:inherit;cursor:pointer">'+i+'<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px"><b style="font-size:15.5px">'+t+'</b>'+(sub?'<span style="font-size:13px;color:#6B5E55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+E(sub)+'</span>':'')+'</span>'+CH+'</'+(A?'a':'button')+'>'};
    const caja=x=>'<div style="background:#FFFFFF;border:1px solid #F1E4DA;border-radius:18px;overflow:hidden;display:flex;flex-direction:column">'+x+'</div>';
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 0 6px;text-align:center"><span style="width:88px;height:88px;border-radius:50%;background:#FDEBDF'+(av?" url('"+E(av)+"') center/cover":'')+';color:#C4410C;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800">'+(av?'':E(ini))+'</span><b style="font-size:22px;margin-top:8px">'+E(nomV)+'</b><span style="font-size:14px;color:#6B5E55">'+E(nm?'Entraste con '+nm:'')+'</span></div>'+msg+
      caja(fila('data-pdc="vsec" data-s="datos"',ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),'Mis datos','Nombre y celular')+
        fila('data-pdc="vsec" data-s="dir"',ic('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),'Mi dirección',f.direccion?'Casa · '+f.direccion:(on?'Ubicación guardada':'Agrega dónde te entregamos'))+
        fila('data-pdc="vsec" data-s="ped"',ic('<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>'),'Mis pedidos','Mira en qué va tu pedido',1))+
      caja(fila('href="https://wa.me/51986233533" target="_blank" rel="noopener"',ic('<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z"/>','#ECF7EF','#15803D'),'Ayuda por WhatsApp','')+
        fila('href="/terminos/"',ic('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>','#F6F1EC','#6B5E55'),'Términos y privacidad','',1))+
      '<button type="button" data-pd-no-a data-pdc="salir" style="width:100%;min-height:50px;border-radius:14px;border:1px solid #E9DFD6;background:#FFFFFF;color:#1F1A17;font:700 15px Inter,system-ui,sans-serif;cursor:pointer">Cerrar sesión</button>';
  }else if(V.sec==='ped'){
    const L=V.ped;
    el.innerHTML=(L==null?'<div class="cdh" style="flex-direction:row;align-items:center;gap:10px"><span class="spin"></span><span style="font-size:14px;color:#6B5E55">Cargando tus pedidos…</span></div>':
      L.length?'<div style="display:flex;flex-direction:column;gap:10px">'+L.slice(0,10).map(pTar).join('')+'</div><p style="margin:2px 4px 0;font-size:13px;color:#6B5E55">Se actualiza solo.</p>':
      '<div class="cdh"><b style="font-size:15.5px">Aún no tienes pedidos</b><div class="nt">Los pedidos que hagas con tu sesión iniciada aparecen aquí.</div></div>')+
      '<a data-pd-no-a href="/seguir/" style="display:flex;align-items:center;justify-content:center;min-height:50px;border-radius:14px;border:1px solid #E9DFD6;background:#FFFFFF;color:#1F1A17;font:700 15px Inter,system-ui,sans-serif;text-decoration:none">Buscar un pedido con su código</a>';
  }else if(V.sec==='datos'){
    el.innerHTML='<div class="cdh"><div class="fh"><label for="hNo">Nombre</label><input id="hNo" value="'+E(f.nombre)+'" data-hin="nombre" autocomplete="name" maxlength="80"></div><div class="fh"><label for="hTe">Celular</label><input id="hTe" inputmode="tel" value="'+E(f.telefono)+'" data-hin="telefono" autocomplete="tel" placeholder="9 dígitos" maxlength="12"></div></div>'+msg+
      '<div class="mdE"><button type="button" data-pd-no-a class="bp" data-pdc="vguardar"'+(V.busy?' disabled':'')+'>'+(V.busy?'Guardando…':'Guardar')+'</button></div>';
  }else{
    const PIN='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#C4410C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
    const ubi=on?'<div class="ubOk"><span class="pt"></span><div class="v"><small>Entregar aquí</small><b>'+E(f.direccion||'Punto marcado en el mapa')+'</b></div><button type="button" data-pd-no-a class="cb" data-pdc="vmapa">Cambiar</button></div>'
      :'<div class="ubC">'+(V.busc?'<div class="nt2"><span class="spin"></span>Buscando tu ubicación… Acepta el permiso si tu celular lo pide.</div>':'')+(V.loc&&!V.busc?'<div class="nt2">'+E(V.loc)+'</div>':'')+
        '<button type="button" data-pd-no-a class="bb" data-pdc="vgps"'+(V.busc?' disabled':'')+'>'+IC.gps+'<span>Usar mi ubicación actual</span></button><div class="tm">'+PIN+'<span>O toca el mapa en el punto exacto</span></div></div>';
    const mp='<button type="button" data-pd-no-a class="mpv" data-pdc="vmapa" aria-label="'+(on?'Mover el punto en el mapa':'Marcar en el mapa')+'" style="'+mpBg(on?V.lat:-5.1945,on?V.lng:-80.6328,on?16:14)+'">'+(on?'<i></i>':'')+'<span>'+(on?'Toca para mover el punto':'Toca para marcar')+'</span></button>';
    el.innerHTML=ubi+mp+'<div class="cdh"><div class="fh"><label for="hDi">Dirección</label><input id="hDi" value="'+E(f.direccion)+'" data-hin="direccion" placeholder="Ej. Av. Grau 1234, Piura" autocomplete="street-address" maxlength="200"></div><div class="fh"><label for="hRe">Referencia</label><input id="hRe" value="'+E(f.referencia)+'" data-hin="referencia" placeholder="Ej. Frente al parque, portón negro" maxlength="200"></div></div>'+msg+
     '<div class="mdE"><button type="button" data-pd-no-a class="bp" data-pdc="vguardar"'+(V.busy?' disabled':'')+'>'+(V.busy?'Guardando…':'Guardar')+'</button></div>';
  }
  let nv=sh.querySelector('#pdcNav');
  if(tab){if(!nv){nv=document.createElement('nav');nv.id='pdcNav';nv.setAttribute('aria-label','Menú principal');sh.appendChild(nv)}
    const S=p=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
    const on=V.sec==='ped'?'ped':'per';
    const it=[['ini','Inicio',S('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>')],['bus','Buscar',S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')],['ped','Pedidos',S('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9h16M10 13h4"/>')],['per','Perfil',S('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>')]];
    nv.innerHTML=it.map(x=>'<button type="button" data-pd-no-a data-pdc="nav" data-n="'+x[0]+'" class="'+(x[0]===on?'on':'')+'"'+(x[0]===on?' aria-current="page"':'')+'><span class="i">'+x[2]+'</span>'+x[1]+'</button>').join('');
    sh.classList.add('cnv')}
  else{if(nv)nv.remove();sh.classList.remove('cnv')}
  sh.querySelector('.sC').scrollTop=V.sec===V._s?sc:0;V._s=V.sec}
function navIr(n){
  if(n==='per'){if(!V.sec)return;if(V.solo){V.sec=null;V.solo=0;V.msg='';pv();return}leeV();history.back();return}
  if(n==='ped'&&!TND){if(V.sec==='ped')return;if(V.sec&&!V.solo){leeV();V._aPed=1;history.back();return}V.sec='ped';V.solo=1;V.ped=null;pCarga();pv();return}
  /* salir del perfil y luego ir */
  const ir=()=>{if(n==='car'){try{window.pdAbrirCarrito()}catch(_){}return}if(TND&&typeof window.pdIrTab==='function'){window.pdIrTab(n==='ini'?'inicio':n==='bus'?'buscar':'pedidos');return}
    if(n==='ini'){if(location.pathname!=='/')location.href='/';return}
    if(n==='bus')location.href='/tienda/?tab=buscar'};
  const pasos=V.sec&&!V.solo?2:1;V.solo=0;V.sec=null;sh.classList.remove('on','cnv');document.body.style.overflow='';const nv=sh.querySelector('#pdcNav');if(nv)nv.remove();
  if(history.state&&history.state.pd){V._salta=pasos;history.go(-pasos);setTimeout(ir,160)}else ir()}
function avisaT(){try{if(typeof window.pdActualizarCuentaCliente==='function'&&U)window.pdActualizarCuentaCliente(U)}catch(_){}}
async function guardaUb(lat,lng){V.lat=lat;V.lng=lng;LS.set({lat,lng});const {data:r,error}=await sb.auth.updateUser({data:{delivery_lat:lat,delivery_lng:lng}});if(error)throw error;if(r&&r.user)U=r.user;avisaT()}
async function vGuardar(){leeV();const f=V.f;const tel=String(f.telefono||'').replace(/\D/g,'').replace(/^51(?=9\d{8}$)/,'');
  if(String(f.nombre||'').trim().length<2){V.msg='Escribe tu nombre completo.';V.ok=0;return pv()}
  if(tel&&!/^9\d{8}$/.test(tel)){V.msg='Revisa tu número de celular: 9 dígitos y empieza con 9.';V.ok=0;return pv()}
  const data={full_name:String(f.nombre).trim(),phone:tel,address:String(f.direccion||'').trim(),address_reference:String(f.referencia||'').trim()};
  LS.set({nombre_cliente:data.full_name,telefono_cliente:tel,direccion:data.address,referencia:data.address_reference});
  V.busy=true;V.msg='';pv();
  try{const {data:r,error}=await sb.auth.updateUser({data});if(error)throw error;if(r&&r.user)U=r.user;V.msg='Listo, tus datos quedaron guardados.';V.ok=1;pintar();avisaT();if(V.sec){V.busy=false;V._volver=1;history.back();return}}
  catch(e){V.msg='No se pudo guardar. Revisa tu internet e inténtalo otra vez.';V.ok=0}
  V.busy=false;pv()}
function vGps(){leeV();if(!navigator.geolocation){V.loc='Este teléfono no permite obtener la ubicación.';return pv()}V.busc=true;pv();
  navigator.geolocation.getCurrentPosition(async p=>{try{await guardaUb(+p.coords.latitude.toFixed(7),+p.coords.longitude.toFixed(7));V.loc='Listo, tomamos tu ubicación y quedó guardada.'}catch(e){V.loc='No se pudo guardar. Inténtalo otra vez.'}V.busc=false;pv()},
    e=>{V.loc=e&&e.code===1?'El navegador bloqueó tu ubicación. Permítela en los ajustes del sitio y vuelve a intentarlo.':'No se pudo obtener tu ubicación. Activa el GPS del teléfono.';V.busc=false;pv()},{enableHighAccuracy:true,timeout:15000,maximumAge:0})}
function cargaL(){return new Promise((ok,no)=>{if(window.L)return ok();const c=document.createElement('link');c.rel='stylesheet';c.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(c);const j=document.createElement('script');j.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';j.onload=()=>ok();j.onerror=no;document.head.appendChild(j)})}
async function vMapa(){leeV();
  if(typeof window.pdMapaElegir==='function'){try{const r=await window.pdMapaElegir({titulo:'Tu ubicación de entrega',centro:V.lat!=null?{lat:+V.lat,lng:+V.lng}:null,tip:'Mueve el mapa hasta tu casa u oficina'});if(r){await guardaUb(+(+r.lat).toFixed(7),+(+r.lng).toFixed(7));V.loc='Ubicación guardada en tu cuenta.';if(r.linea&&!String(V.f.direccion||'').trim())V.f.direccion=[r.linea,r.sub].filter(Boolean).join(', ')}}catch(_){V.loc='No se pudo guardar. Inténtalo otra vez.'}pv();return}let mp=document.getElementById('mdm');if(!mp){mp=document.createElement('div');mp.id='mdm';mp.className='mdm pdmcFull';document.body.appendChild(mp)}
  mp.innerHTML='<div class="mmW"><div id="mmMap"></div><span class="mmPin">'+IC.pin+'</span><div class="mmTip">Mueve el mapa hasta tu casa u oficina</div></div><div class="mdF"><button type="button" data-pd-no-a class="bp" data-pdc="musar">Usar este punto</button></div>';
  if(!mp.classList.contains('on'))history.pushState({pd:'mm'},'');mp.classList.add('on');
  try{await cargaL()}catch(_){mp.querySelector('.mmTip').textContent='No se pudo cargar el mapa. Revisa tu internet.';return}
  const c=V.lat!=null?[V.lat,V.lng]:[-5.19449,-80.63282];
  if(window.__mm){try{window.__mm.remove()}catch(_){}}
  const m=L.map('mmMap',{zoomControl:false,attributionControl:true}).setView(c,V.lat!=null?17:14);window.__mm=m;
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(m);setTimeout(()=>m.invalidateSize(),60)}
async function mUsar(b){const m=window.__mm;if(!m)return;const c=m.getCenter();b.disabled=true;b.textContent='Guardando…';
  try{await guardaUb(+c.lat.toFixed(7),+c.lng.toFixed(7));V.loc='Ubicación guardada en tu cuenta.'}catch(_){V.loc='No se pudo guardar. Inténtalo otra vez.'}
  history.back();pv()}
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('#mdv [data-hin]');if(i&&V.f)V.f[i.dataset.hin]=i.value});
function hoja(){
  if(U)return vista();
  let h;const d=datos();
  if(!U)h='<b class="sT">Inicia sesión</b><p class="sP">Tus datos se llenan solos en cada pedido y sigues tus pedidos desde cualquier teléfono.</p>'+
    '<button type="button" data-pd-no-a class="sB" data-pdc="google">'+GOO+'Continuar con Google</button>'+
    '<button type="button" data-pd-no-a class="sB" data-pdc="facebook">'+FBI+'Continuar con Facebook</button>'+
    '<div class="sM" id="sMsg"></div><p class="sL">Solo usamos tus datos para tus pedidos. <a href="/privacidad/">Privacidad</a></p>';
  else{const n=nombre(),ini=(n||U.email||'C').trim().charAt(0).toUpperCase();
    h='<div class="sU"><span class="cAv" style="width:48px;height:48px;font-size:19px">'+E(ini)+'</span><div style="min-width:0"><b style="display:block;font-size:17px">'+E(n||'Cliente Pidemás')+'</b><small style="color:#6B5E55;font-size:13.5px">'+E(U.email||'')+'</small></div></div>'+
      '<p class="sP" style="text-align:left;margin:4px 0 0">Datos para tus pedidos. Se llenan solos en Compra, Recojo y entrega y Encomienda.</p>'+
      fl('pNom','Nombre completo',d.nombre,'autocomplete="name" maxlength="80"')+fl('pTel','Celular',d.telefono,'type="tel" inputmode="numeric" maxlength="12" autocomplete="tel"')+
      fl('pDir','Dirección',d.direccion,'maxlength="200" autocomplete="street-address"')+fl('pRef','Referencia',d.referencia,'maxlength="200" placeholder="Ej. portón negro, frente al parque"')+
      '<button type="button" data-pd-no-a class="sB" data-pdc="ubi" style="min-height:46px;font-size:15px">'+(d.lat!=null?'Actualizar mi ubicación (GPS)':'Guardar mi ubicación (GPS)')+'</button><div class="sOk" id="sUb">'+(d.lat!=null?'Ubicación guardada.':'')+'</div>'+
      '<div class="sM" id="sMsg"></div><button type="button" data-pd-no-a class="sG" data-pdc="guardar">Guardar mis datos</button>'+
      '<button type="button" data-pd-no-a class="sX" data-pdc="salir">Cerrar sesión</button>'}
  sh.classList.remove('pg','cnv');{const n=sh.querySelector('#pdcNav');if(n)n.remove()}sh.querySelector('.sC').innerHTML='<div class="sTop"><b>'+(U?'Mi perfil':'Mi cuenta')+'</b><button type="button" data-pd-no-a class="sCl" data-pdc="cerrar" aria-label="Cerrar"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="display:block!important"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="sIn">'+h+'</div>';
  sh.querySelector('.sC').scrollTop=0;
  if(!sh.classList.contains('on'))history.pushState({pd:'sh'},'');sh.classList.add('on');document.body.style.overflow='hidden';
}
function cerrar(){if(sh.classList.contains('on'))history.back()}
function cierraTodo(){if(V._salta){V._salta=0;return}const mm=document.getElementById('mdm'),md=document.getElementById('mdv');
  if(mm&&mm.classList.contains('on')){mm.classList.remove('on');return}
  if(V.sec&&V.solo&&sh.classList.contains('on')){V.solo=0;V.sec=null;sh.classList.remove('on');document.body.style.overflow='';return}
  if(V.sec&&sh.classList.contains('on')){leeV();V.sec=null;if(!V._volver)V.msg='';V._volver=0;if(V._aPed){V._aPed=0;V.sec='ped';V.solo=1;V.ped=null;pCarga()}pv();return}
  if(md&&md.classList.contains('on')){md.classList.remove('on');document.body.style.overflow='';return}
  if(sh.classList.contains('on')){sh.classList.remove('on');document.body.style.overflow=''}}
addEventListener('popstate',cierraTodo);
async function oauth(p){const m=document.getElementById('sMsg');try{
  if(TND){const f=p==='google'?window.pdIngresarConGoogle:window.pdIngresarConFacebook;if(typeof f==='function'){await f();return}}
  const o={redirectTo:location.origin+'/tienda/?v='+Date.now()+'&pdvolver='+encodeURIComponent(location.pathname+location.search.replace(/[?&]v=\d+/,''))};
  if(p==='google')o.queryParams={access_type:'offline',prompt:'select_account'};else o.scopes='email,public_profile';
  const {error}=await sb.auth.signInWithOAuth({provider:p,options:o});if(error)throw error}
  catch(e){if(m)m.textContent='No se pudo iniciar sesión. Inténtalo otra vez.'}}
function pdcConfirma(t,s,si,no){if(typeof window.pdConfirmar==='function'&&!document.getElementById('pdcNo'))try{}catch(_){}
  return new Promise(res=>{const w=document.createElement('div');w.setAttribute('role','alertdialog');w.setAttribute('aria-modal','true');
    w.style.cssText='position:fixed;inset:0;z-index:2147483600;background:rgba(31,26,23,.45);display:flex;align-items:center;justify-content:center;padding:24px;font-family:Inter,system-ui,sans-serif';
    w.innerHTML='<div style="width:100%;max-width:360px;background:#FFFFFF;border-radius:20px;padding:22px 20px 18px;display:flex;flex-direction:column;gap:10px;text-align:center;color:#1F1A17"><b style="font-size:18px">'+t+'</b><span style="font-size:14.5px;color:#6B5E55;line-height:1.45">'+s+'</span><button type="button" data-r="1" style="margin-top:8px;height:50px;border:0;border-radius:14px;background:#C4410C;color:#FFFFFF;font:800 15.5px Inter,system-ui,sans-serif;cursor:pointer">'+si+'</button><button type="button" data-r="0" style="height:50px;border:1px solid #E9DFD6;border-radius:14px;background:#FFFFFF;color:#1F1A17;font:700 15px Inter,system-ui,sans-serif;cursor:pointer">'+no+'</button></div>';
    const fin=v=>{w.remove();res(v)};w.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)fin(b.dataset.r==='1');else if(e.target===w)fin(false)});document.body.appendChild(w)})}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-pdc]');if(!b){if(e.target===sh)cerrar();return}
  const c=b.dataset.pdc;
  if(c==='abrir')return hoja();if(c==='cerrar')return cerrar();if(c==='nav')return navIr(b.dataset.n);if(c==='precarga'){b.style.opacity=.5;return pCarga()}if(c==='pcarrito')return navIr('car');
  if(c==='google'||c==='facebook'){b.disabled=true;return oauth(c)}
  if(c==='guardar')return guardar(b);if(c==='ubi')return ubi(b);
  if(c==='vcerrar'){document.getElementById('mdv').classList.remove('on');document.body.style.overflow='';return}
  if(c==='vsec'){leeV();V.sec=b.dataset.s;V.msg='';history.pushState({pd:'shs'},'');if(V.sec==='ped'){V.ped=null;pCarga()}return pv()}if(c==='vatras'){leeV();return history.back()}
  if(c==='vguardar')return vGuardar();if(c==='vgps')return vGps();if(c==='vmapa')return vMapa();
  if(c==='mcerrar'){document.getElementById('mdm').classList.remove('on');return}if(c==='musar')return mUsar(b);
  if(c==='salir'){if(!(await pdcConfirma('¿Cerrar sesión?','Tendrás que volver a iniciar sesión para ver tus pedidos y tus datos guardados.','Sí, cerrar sesión','No, seguir conectado')))return;try{await sb.auth.signOut()}catch(_){}if(TND){try{sessionStorage.setItem('pd_salio','1')}catch(_){}location.replace(location.pathname);return}U=null;cerrar();{const v=document.getElementById('mdv');if(v&&v.classList.contains('on'))history.back()}document.body.style.overflow='';const h=document.getElementById('hola');if(h)h.textContent='Hola, ¿en qué te ayudamos?';pintar()}});
pintar();
if(sb){sb.auth.getSession().then(r=>{U=r&&r.data&&r.data.session?r.data.session.user:null;pintar();
  if(/[?&]v=\d/.test(location.search))history.replaceState(null,'',location.pathname)}).catch(()=>{});
  try{sb.auth.onAuthStateChange((_e,s)=>{const antes=U;U=s?s.user:null;pintar();if(_e==='SIGNED_IN'&&!antes&&U&&window.__pdCtaListo&&/^\/(recojo|compra|encomienda|tarifario)(\/|$)/.test(location.pathname))location.reload()})}catch(_){}}
window.pdCuentaModal=hoja;
window.pdPerfilPedidos=function(){if(!U)return false;vista();V.sec='ped';V.solo=1;V.ped=null;pCarga();pv();return true};
if(TND){const fn=function(){hoja()};const pon=()=>{window.pdAbrirCuentaCliente=fn;window.pdMostrarPerfilCliente=fn;window.pdMisDatos=fn};pon();addEventListener('load',pon);setTimeout(pon,1500);
  document.addEventListener('click',e=>{const P=e.composedPath?e.composedPath():[];const t=P.find(x=>x&&x.getAttribute&&x.getAttribute('data-t')==='perfil'&&x.closest&&x.closest('nav.nv'));if(!t)return;e.preventDefault();e.stopImmediatePropagation();hoja()},true)}
})();;(function(){if(window.__pdKbCta)return;window.__pdKbCta=1;const st=document.createElement('style');st.textContent='html.pdKb #pdcNav{display:none!important}html.pdKb #csh.cnv .sC{padding-bottom:20px!important}';document.head.appendChild(st);
  const esCampo=el=>el&&(el.tagName==='TEXTAREA'||el.tagName==='SELECT'||(el.tagName==='INPUT'&&!/^(button|checkbox|radio|submit|range|color|file)$/i.test(el.type)));
  const ver=()=>document.documentElement.classList.toggle('pdKb',esCampo(document.activeElement));
  document.addEventListener('focusin',ver);document.addEventListener('focusout',()=>setTimeout(ver,60))})();

setTimeout(()=>{window.__pdCtaListo=1},2500);
