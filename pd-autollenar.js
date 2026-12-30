/* Con la sesión iniciada en pidemas.pe, los datos registrados del cliente se llenan solos en los formularios.
   Solo llena campos vacíos, una sola vez por campo; si el cliente lo borra o cambia, se respeta. */
(function(){
  function perfil(){
    let u=null,l={};
    try{const j=JSON.parse(localStorage.getItem('pidemas-tienda-cliente')||'null');u=j&&(j.user||(j.currentSession&&j.currentSession.user))||null}catch(_){}
    if(!u)return null;
    try{l=JSON.parse(localStorage.getItem('pidemas_customer_info')||'null')||{}}catch(_){}
    const m=u.user_metadata||{};
    const tel=String(m.phone||u.phone||l.telefono_cliente||'').replace(/\D/g,'').replace(/^51(?=9\d{8}$)/,'');
    return {nombre:String(m.full_name||m.name||l.nombre_cliente||'').trim(),telefono:/^9\d{8}$/.test(tel)?tel:'',
      correo:String(u.email||m.email||'').trim(),direccion:String(m.address||l.direccion||'').trim(),referencia:String(m.address_reference||l.referencia||'').trim()};
  }
  /* campos que son del propio cliente (nunca los del destinatario) */
  const MAPA={
    nombre:['#iNom','#cNom','#nombre','#tNom','#rep_nombre'],
    telefono:['#telefono','#tTel','#rep_celular'],
    correo:['#correo'],
    direccion:['#domicilio']
  };
  function llenar(){
    const P=perfil();if(!P)return;
    for(const k in MAPA){const v=P[k];if(!v)continue;
      MAPA[k].forEach(sel=>document.querySelectorAll(sel).forEach(el=>{
        if(el.dataset.pdAuto||el.type==='hidden'||String(el.value||'').trim())return;
        el.dataset.pdAuto='1';el.value=v;
        try{el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}catch(_){}
      }))}
  }
  function go(){llenar();try{new MutationObserver(()=>{clearTimeout(go.t);go.t=setTimeout(llenar,150)}).observe(document.body,{childList:true,subtree:true})}catch(_){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
