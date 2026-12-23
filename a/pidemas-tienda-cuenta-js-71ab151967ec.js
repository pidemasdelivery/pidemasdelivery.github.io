(function(){
  const $=id=>document.getElementById(id);
  const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const SVG=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
  const IC={
    pin:SVG('<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.66 16.66l-4.24 4.24a2 2 0 0 1 -2.83 0l-4.25 -4.24a8 8 0 1 1 11.32 0z"/>'),
    user:SVG('<path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/>'),
    receipt:SVG('<path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2"/><path d="M9 7h6"/><path d="M9 11h6"/><path d="M9 15h4"/>'),
    route:SVG('<path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4z"/><path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5"/>'),
    out:SVG('<path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"/><path d="M9 12h12l-3 -3"/><path d="M18 15l3 -3"/>'),
    bolt:SVG('<path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"/>')
  };
  const G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  const LS={get(){try{return JSON.parse(localStorage.getItem('pidemas_customer_info')||'null')||{}}catch(e){return {}}},set(o){try{localStorage.setItem('pidemas_customer_info',JSON.stringify({...LS.get(),...o}))}catch(e){}}};
  const usuario=()=>{try{return pdClienteSesion||null}catch(e){return null}};
  /* Datos guardados: primero la cuenta de Google (sirve en cualquier teléfono), luego este teléfono */
  function datos(){
    const u=usuario(),m=(u&&u.user_metadata)||{},l=LS.get();
    const num=v=>{const n=Number(v);return v!==''&&v!=null&&Number.isFinite(n)?n:null};
    return {
      nombre:m.full_name||m.name||l.nombre_cliente||'',
      /* si entró con su celular (código por WhatsApp), ese número ya viene registrado */
      telefono:m.phone||(u&&u.phone?String(u.phone).replace(/\D/g,'').replace(/^51(?=9\d{8}$)/,''):'')||l.telefono_cliente||'',
      correo:m.contact_email||'',
      direccion:m.address||l.direccion||'',
      referencia:m.address_reference||l.referencia||'',
      lat:num(m.delivery_lat??l.lat),lng:num(m.delivery_lng??l.lng)
    };
  }
  window.pdDatosClienteGuardados=datos;
  let borrador=null,vista='';

  function overlay(){
    const o=$('pdGoogleAuthOverlay');if(!o)return null;
    if(!o.querySelector('.pcSheet')){
      o.innerHTML='<section class="pcSheet" role="dialog" aria-modal="true" aria-labelledby="pcTitulo"><div class="pcTop"><strong id="pcTitulo">Mi cuenta</strong><button type="button" class="pcX" aria-label="Cerrar">×</button></div><div class="pcBody"></div><div class="pcFoot"></div></section>';
      o.addEventListener('click',e=>{if(e.target.closest('.pcX'))window.pdCerrarCuentaCliente()});
    }
    return o;
  }
  function msg(t,ok){const m=document.querySelector('#pdGoogleAuthOverlay .pcMsg');if(m){m.textContent=t||'';m.classList.toggle('ok',!!ok)}}
  function pintarLogin(){
    vista='login';const o=overlay();if(!o)return;
    o.querySelector('#pcTitulo').textContent='Mi cuenta';
    o.querySelector('.pcBody').innerHTML='<div class="pcHero"><div class="pcBrand"><img alt="pidemas.pe" src="'+((document.querySelector('.pidemas-header-logo')||{}).src||'')+'"></div><h2>Pide más rápido</h2><p>Entra con tu cuenta de Google y tus datos quedarán listos en cada pedido.</p></div>'+
      '<ul class="pcBen"><li><i>'+IC.pin+'</i><span><b>Tu ubicación guardada</b><small>El motorizado llega directo a tu puerta.</small></span></li>'+
      '<li><i>'+IC.bolt+'</i><span><b>Pedidos en segundos</b><small>Nombre, celular y dirección se llenan solos.</small></span></li>'+
      '<li><i>'+IC.route+'</i><span><b>Sigue tus pedidos</b><small>Mira en qué paso va tu pedido desde cualquier teléfono.</small></span></li></ul>';
    o.querySelector('.pcFoot').innerHTML='<button type="button" class="pcGoogle" id="pcGoogleBtn">'+G+'Continuar con Google</button><p class="pcMsg" role="status" aria-live="polite"></p>';
    o.querySelector('#pcGoogleBtn').onclick=()=>window.pdIngresarConGoogle();
  }
  const MAPA='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3z"/><path d="M9 4v13M15 7v13"/></svg>';
  /* ubicación guardada, modelo Pidemás: buscar dirección o enlace, «Estoy aquí», elegir en el mapa; guardada con mini mapa y «Cambiar» */
  const UBCSS='<style>.pcUbV{display:flex;flex-direction:column;gap:8px}.pcUb3{gap:10px}.pcUb3 .b3{display:flex;align-items:center;justify-content:center;gap:10px;height:50px;width:100%;border-radius:14px;border:1px solid #E9DFD6;background:#FFFFFF;color:#1F1A17;font:inherit;font-weight:700;font-size:15.5px;cursor:pointer}.pcUb3 .b3:disabled{opacity:.55}.pcUb3 .b3 svg{width:20px;height:20px;color:#C4410C;flex:none}.pcUb3 .nt3{font-size:13px;color:#6B5E55;text-align:center}.pcUb3 .o3{display:flex;align-items:center;justify-content:center;gap:6px;color:#9A330A;font-weight:700;font-size:14.5px;margin-top:2px}.pcUb3 .mp3{position:relative;display:block;width:100%;height:200px;border-radius:16px;border:1px solid #F1E4DA;overflow:hidden;cursor:pointer;padding:0;background-color:#EEF0EA}.pcUb3 .mp3 i{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#C4410C;border:3px solid #FFFFFF}.pcUb3 .mp3 span{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:#FFFFFF;border-radius:999px;padding:8px 14px;font-weight:700;font-size:14px;color:#1F1A17;border:1px solid #E9DFD6;white-space:nowrap}.pcUbV .sq{display:flex;align-items:center;gap:8px;height:52px;box-sizing:border-box;border:1.5px solid #E7D9CE;border-radius:14px;background:#FFFFFF;padding:0 6px 0 12px;color:#9C8F86}.pcUbV .sq:focus-within{border-color:#C4410C}.pcUbV .sq input{flex:1;min-width:0;height:48px;border:0!important;outline:0;background:transparent!important;padding:0!important;box-shadow:none!important;font-size:16px;font-weight:500;font-family:inherit;color:#1F1A17;margin:0}.pcUbV .g{flex:none;width:40px;height:40px;border:0;border-radius:11px;background:#FDEBDF;color:#9A330A;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}.pcUbV .g:disabled{opacity:.55}.pcUbV .lk,.pcUbM .lk{align-self:center;display:flex;align-items:center;gap:6px;border:0;background:none;color:#9A330A;font-size:15px;font-weight:600;font-family:inherit;padding:6px 10px;cursor:pointer}.pcUbRs{display:flex;flex-direction:column;border:1px solid #F1E4DA;border-radius:14px;background:#FFFFFF;overflow:hidden}.pcUbRs[hidden]{display:none}.pcUbRs button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;border-bottom:1px solid #F1E4DA;background:#FFFFFF;padding:11px 12px;cursor:pointer;color:#1F1A17;font-size:14.5px;font-weight:600;font-family:inherit}.pcUbRs button:last-child{border-bottom:0}.pcUbRs small{display:block;font-weight:400;font-size:12.5px;color:#6B5E55;margin-top:2px}.pcUbRs .nada{padding:11px 12px;font-size:13.5px;color:#6B5E55}.pcUbM{display:flex;align-items:center;gap:12px;border:1.5px solid #EBB896;border-radius:16px;background:#FFFFFF;padding:10px}.pcUbM .th{position:relative;width:68px;height:68px;flex:none;border-radius:12px;border:0;padding:0;background-color:#EEF0EA;cursor:pointer;overflow:hidden}.pcUbM .dt{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#C4410C;border:3px solid #FFFFFF;box-shadow:0 1px 4px rgba(0,0,0,.3)}.pcUbM .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.pcUbM .tx small{font-size:12.5px;font-weight:600;color:#9A330A}.pcUbM .tx b{font-size:15px;line-height:1.3;color:#1F1A17;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.pcUbM .tx button{align-self:flex-start;border:0;background:none;padding:2px 0;font-size:12.5px;color:#6B5E55;text-decoration:underline;cursor:pointer;font-family:inherit}.pcUbM .cb{flex:none;border:0;background:none;padding:8px 4px;font-size:14.5px;font-weight:700;color:#9A330A;cursor:pointer;font-family:inherit}</style>';
  function ubTh(la,ln){const z=16,n=2**z,x=(+ln+180)/360*n,r=+la*Math.PI/180,y=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n,tx=Math.floor(x),ty=Math.floor(y),px=(x-tx)*256,py=(y-ty)*256,W=68,bg=[],ps=[];
    for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){bg.push('url(https://tile.openstreetmap.org/'+z+'/'+(tx+dx)+'/'+(ty+dy)+'.png)');ps.push(Math.round(W/2-px+dx*256)+'px '+Math.round(W/2-py+dy*256)+'px')}
    return 'background-image:'+bg.join(',')+';background-position:'+ps.join(',')+';background-repeat:no-repeat;background-size:256px 256px'}
  const LUP='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/></svg>',GPS='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>';
  const LINK3='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',PIN3='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  function bg3(){const la=-5.1945,ln=-80.6328,z=15,n=2**z,x=(ln+180)/360*n,r=la*Math.PI/180,y=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n,tx=Math.floor(x),ty=Math.floor(y),px=(x-tx)*256,py=(y-ty)*256,bg=[],ps=[];
    for(let dx=-2;dx<=2;dx++)for(let dy=-1;dy<=1;dy++){bg.push('url(https://tile.openstreetmap.org/'+z+'/'+(tx+dx)+'/'+(ty+dy)+'.png)');ps.push('calc(50% + '+Math.round(-px+dx*256+128)+'px) calc(50% + '+Math.round(-py+dy*256+128)+'px)')}
    return 'background-image:'+bg.join(',')+';background-position:'+ps.join(',')+';background-repeat:no-repeat;background-size:256px 256px'}
  function locHTML(d){
    const on=d.lat!=null&&d.lng!=null;
    if(on)return UBCSS+'<div class="pcUbM"><button type="button" class="th" data-acc="mapa" aria-label="Ver en el mapa" style="'+ubTh(d.lat,d.lng)+'"><span class="dt"></span></button><div class="tx"><small>Tu ubicación de entrega</small><b>'+E(String(d.direccion||'').trim()||'Punto marcado en el mapa')+'</b><button type="button" data-acc="quitar">Quitar</button></div><button type="button" class="cb" data-acc="mapa">Cambiar</button></div>';
    return UBCSS+'<div class="pcUbV pcUb3"><div class="sq">'+LUP+'<input id="pcUbQ" placeholder="Buscar dirección, lugar o enlace" enterkeyhint="search" autocomplete="off"></div><div class="pcUbRs" id="pcUbRs" hidden></div><button type="button" class="b3" data-acc="ubpegar">'+LINK3+'<span>Pegar enlace de Google Maps</span></button><button type="button" class="b3" data-acc="ubicar">'+GPS+'<span>Usar mi ubicación actual</span></button><span class="nt3" id="pcUbTip" hidden>Mantén presionado el buscador y toca «Pegar».</span><div class="o3">'+PIN3+'<span>o toca el mapa en el punto exacto</span></div><button type="button" class="mp3" data-acc="mapa" aria-label="Elegir en el mapa" style="'+bg3()+'"><i></i><span>Toca para marcar</span></button></div>';
  }
  const UBQ={t:0,n:0};
  function ubXY(v){let s=String(v||'');try{s=decodeURIComponent(s)}catch(e){}for(const re of [/@(-?\d+\.\d+),\s*(-?\d+\.\d+)/,/[?&](?:q|query|ll|destination|center)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/,/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/,/^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/]){const m=s.match(re);if(m){const a=+m[1],b=+m[2];if(a&&b&&Math.abs(a)<=90&&Math.abs(b)<=180)return {lat:a,lng:b}}}return null}
  async function ubBuscar(){const q=$('pcUbQ'),rs=$('pcUbRs');if(!q||!rs)return;const v=q.value.trim(),n=++UBQ.n;const pon=h=>{rs.innerHTML=h;rs.hidden=!h};
    if(v.length<3){pon('');return}
    const k=ubXY(v);if(k){pon('');ubMapa(k);return}
    if(/https?:\/\//i.test(v)){pon('<div class="nada">Leyendo el enlace…</div>');let kk=null;try{const r=await fetch('https://escxesvzndmyfuteawey.supabase.co/functions/v1/mapa-enlace',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:v})});const j=await r.json();if(j&&j.ok&&Number.isFinite(+j.lat))kk={lat:+j.lat,lng:+j.lng}}catch(e){}
      if(n!==UBQ.n)return;pon(kk?'':'<div class="nada">Ese enlace no trae el punto. Elígelo en el mapa.</div>');ubMapa(kk);return}
    pon('<div class="nada">Buscando…</div>');
    try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=es&countrycodes=pe&viewbox=-80.78,-5.08,-80.52,-5.30&q='+encodeURIComponent(v+(/piura|castilla|veintis|sullana|paita|catacaos/i.test(v)?'':', Piura')));const j=await r.json();if(n!==UBQ.n)return;
      const L2=(Array.isArray(j)?j:[]).map(x=>({lat:+x.lat,lng:+x.lon,nom:x.name||String(x.display_name).split(',')[0],sub:String(x.display_name).split(',').slice(1,3).join(',').trim()}));
      pon(L2.length?L2.map(r=>'<button type="button" data-acc="ubres" data-r=\''+E(JSON.stringify({lat:r.lat,lng:r.lng}))+'\'>'+IC.pin+'<span>'+E(r.nom)+'<small>'+E(r.sub)+'</small></span></button>').join(''):'<div class="nada">No encontramos esa dirección. Prueba otra calle o elígela en el mapa.</div>')}
    catch(e){if(n===UBQ.n)pon('<div class="nada">No se pudo buscar. Elígela en el mapa.</div>')}}
  let ubMapa=()=>{};
  function pintarPerfil(){
    vista='perfil';const o=overlay();if(!o)return;const u=usuario();if(!u)return pintarLogin();
    const m=u.user_metadata||{};const d=borrador||datos();borrador=d;
    const foto=m.avatar_url||m.picture||'';const ini=String(d.nombre||u.email||'C').trim().charAt(0).toUpperCase();
    o.querySelector('#pcTitulo').textContent='Mi perfil';
    o.querySelector('.pcBody').innerHTML='<div class="pcUser"><div class="pcAv">'+E(ini)+'</div><div><b>'+E(d.nombre||'Cliente Pidemás')+'</b><small>'+E(u.email||'')+'</small></div></div>'+
      '<div class="pcSec"><div class="pcSecT">'+IC.user+'Datos para tus pedidos</div><p class="pcSecS">Así te contactará el negocio y el motorizado.</p>'+
        '<label class="pcF"><span>Nombre completo</span><input id="pcNombre" autocomplete="name" value="'+E(d.nombre)+'"></label>'+
        '<label class="pcF"><span>Número de celular</span><input id="pcTel" type="tel" inputmode="tel" autocomplete="tel" placeholder="Ej. 987 654 321" value="'+E(d.telefono)+'"></label>'+
        '<label class="pcF"><span>Correo de contacto (opcional)</span><input id="pcCorreo" type="email" autocomplete="email" placeholder="'+E(u.email||'')+'" value="'+E(d.correo)+'"></label></div>'+
      '<div class="pcSec"><div class="pcSecT">'+IC.pin+'Dirección de entrega</div><p class="pcSecS">Se usará al confirmar tus pedidos. Puedes cambiarla en cada pedido.</p>'+
        '<label class="pcF"><span>Dirección</span><input id="pcDir" autocomplete="street-address" placeholder="Ej. Av. Grau 1234, Piura" value="'+E(d.direccion)+'"></label>'+
        '<label class="pcF"><span>Referencia</span><textarea id="pcRef" placeholder="Ej. Frente al parque, casa de portón negro">'+E(d.referencia)+'</textarea></label>'+
        '<div class="pcF" id="pcLocBox">'+locHTML(d)+'</div></div>';
    o.querySelector('.pcFoot').innerHTML='<p class="pcMsg" role="status" aria-live="polite"></p><button type="button" class="pcBtn big" data-acc="guardar">Guardar mis datos</button><button type="button" class="pcBtn big light" data-acc="salir">'+IC.out+'Cerrar sesión</button>';
    const sync=()=>{borrador={...borrador,nombre:$('pcNombre').value,telefono:$('pcTel').value,correo:$('pcCorreo').value,direccion:$('pcDir').value,referencia:$('pcRef').value}};
    o.querySelector('.pcBody').oninput=sync;
    ubMapa=async(c0)=>{if(!window.pdMapaElegir)return;const c=c0||((borrador.lat!=null&&borrador.lng!=null)?{lat:Number(borrador.lat),lng:Number(borrador.lng)}:null);const r=await window.pdMapaElegir({titulo:'Tu ubicación de entrega',icono:'ti-home',centro:c,tip:c0?'Confirma el punto exacto':'Mueve el mapa hasta tu casa u oficina'});if(!r)return;borrador.lat=r.lat;borrador.lng=r.lng;if(!String(borrador.direccion||'').trim()&&r.linea){borrador.direccion=[r.linea,r.sub].filter(Boolean).join(', ');const di=$('pcDir');if(di)di.value=borrador.direccion}$('pcLocBox').innerHTML=locHTML(borrador);estadoLoc('Guardando ubicación…');try{await guardarUbicacion(r.lat,r.lng);estadoLoc('Ubicación guardada en tu cuenta. Se usará en tus pedidos.')}catch(err){estadoLoc('No se pudo guardar la ubicación: '+(err.message||'inténtalo de nuevo.'),true)}};
    o.querySelector('.pcSheet').onclick=async e=>{
      const b=e.target.closest('[data-acc]');if(!b)return;const a=b.dataset.acc;
      if(a==='ubicar'){sync();ubicar(b);return}
      if(a==='ubpegar'){let t='';try{t=await navigator.clipboard.readText()}catch(_){}t=String(t||'').trim();const q=$('pcUbQ'),tp=$('pcUbTip');if(!t){if(tp)tp.hidden=false;if(q)q.focus();return}if(tp)tp.hidden=true;if(q){q.value=t;ubBuscar()}return}
      if(a==='ubres'){sync();ubMapa(JSON.parse(b.dataset.r||'null'));return}
      if(a==='mapa'){sync();ubMapa(null);return}
      if(a==='quitar'){sync();borrador.lat=null;borrador.lng=null;$('pcLocBox').innerHTML=locHTML(borrador);try{await guardarUbicacion(null,null);estadoLoc('Ubicación quitada.')}catch(err){estadoLoc('No se pudo quitar: '+(err.message||''),true)}return}
      if(a==='guardar'){sync();guardar(b);return}
      if(a==='pedidos'){window.pdCerrarCuentaCliente();try{openOrderHistory()}catch(_){}return}
      if(a==='seguimiento'){window.pdCerrarCuentaCliente();try{openOrderTracking()}catch(_){}return}
      if(a==='salir'){if(!(await window.pdConfirmar('¿Cerrar sesión en este teléfono?')))return;try{const {error}=await sb.auth.signOut();if(error)throw error;borrador=null;window.pdActualizarCuentaCliente(null);msg('Sesión cerrada.',true)}catch(err){msg('No se pudo cerrar la sesión: '+(err.message||''))}}
    };
    o.querySelector('.pcBody').addEventListener('input',e=>{if(e.target&&e.target.id==='pcUbQ'){clearTimeout(UBQ.t);UBQ.t=setTimeout(ubBuscar,/https?:\/\//i.test(e.target.value)?150:650)}});
  }
  /* Pide la ubicación: primero con GPS preciso y, si tarda, con la ubicación aproximada del teléfono */
  function pedirUbicacion(){
    return new Promise((ok,mal)=>{
      if(!navigator.geolocation)return mal({code:0});
      navigator.geolocation.getCurrentPosition(ok,e=>{
        if(e&&e.code===1)return mal(e);
        navigator.geolocation.getCurrentPosition(ok,mal,{enableHighAccuracy:false,timeout:15000,maximumAge:120000});
      },{enableHighAccuracy:true,timeout:12000,maximumAge:0});
    });
  }
  function estadoLoc(txt,err){
    const box=$('pcLocBox');if(!box)return;
    let s=box.querySelector('.pcLocMsg');if(!s){s=document.createElement('p');s.className='pcLocMsg';box.appendChild(s)}
    s.textContent=txt||'';s.style.cssText='margin:8px 2px 0;font:600 13px Inter,system-ui,-apple-system,Roboto,Arial,sans-serif;color:'+(err?'var(--fr-red)':'#1F1A17');
  }
  async function guardarUbicacion(lat,lng){
    const u=usuario();
    LS.set({lat,lng});
    if(!u)return true;
    const {data:r,error}=await sb.auth.updateUser({data:{delivery_lat:lat,delivery_lng:lng}});
    if(error)throw error;
    try{pdClienteSesion=r.user||u}catch(_){}
    return true;
  }
  async function ubicar(btn){
    if(!navigator.geolocation){estadoLoc('Este teléfono no permite obtener la ubicación.',true);return}
    btn.disabled=true;estadoLoc('Buscando tu ubicación… puede tardar unos segundos.');msg('');
    try{
      const p=await pedirUbicacion();
      const lat=Number(p.coords.latitude.toFixed(7)),lng=Number(p.coords.longitude.toFixed(7));
      borrador.lat=lat;borrador.lng=lng;
      $('pcLocBox').innerHTML=locHTML(borrador);estadoLoc('Guardando ubicación…');
      /* Se guarda al momento: no hace falta tocar «Guardar mis datos» */
      await guardarUbicacion(lat,lng);
      estadoLoc('Ubicación guardada en tu cuenta. Se usará en tus pedidos.');
    }catch(e){
      btn.disabled=false;
      if(e&&e.code===1)estadoLoc('Chrome bloqueó tu ubicación. Toca el candado junto a la dirección de la página › Permisos › Ubicación › Permitir, y vuelve a intentarlo.',true);
      else if(e&&(e.code===2||e.code===3))estadoLoc('No se pudo obtener tu ubicación. Activa la ubicación (GPS) del teléfono y vuelve a intentarlo.',true);
      else estadoLoc('No se pudo guardar la ubicación: '+((e&&e.message)||'inténtalo de nuevo.'),true);
    }
  }
  async function guardar(btn){
    const d=borrador;
    if(!String(d.nombre||'').trim()){msg('Escribe tu nombre completo.');$('pcNombre').focus();return}
    const tel=String(d.telefono||'').replace(/\D/g,'');
    if(tel&&tel.length<9){msg('Revisa tu número de celular (9 dígitos).');$('pcTel').focus();return}
    btn.disabled=true;const btTx=btn.textContent;btn.textContent='Guardando…';msg('');
    const data={full_name:d.nombre.trim(),phone:String(d.telefono||'').trim(),contact_email:String(d.correo||'').trim(),address:String(d.direccion||'').trim(),address_reference:String(d.referencia||'').trim(),delivery_lat:d.lat,delivery_lng:d.lng};
    LS.set({nombre_cliente:data.full_name,telefono_cliente:data.phone,direccion:data.address,referencia:data.address_reference,lat:data.delivery_lat,lng:data.delivery_lng});
    try{const {data:r,error}=await sb.auth.updateUser({data});if(error)throw error;borrador=null;window.pdActualizarCuentaCliente(r.user||usuario());msg('');const ov=document.getElementById('pdGoogleAuthOverlay');const x=ov&&[...ov.querySelectorAll('button')].find(z=>/^(×|✕)$/.test((z.textContent||'').trim())||/cerrar/i.test(z.getAttribute('aria-label')||''));if(x)x.click();toast('✓ Tus datos quedaron guardados')}
    catch(e){msg('Se guardó en este teléfono, pero no en tu cuenta: '+(e.message||'inténtalo de nuevo.'))}
    finally{btn.disabled=false;if(btn.isConnected)btn.textContent=btTx}
  }
  /* ===== Volver a la misma carta después de entrar con Google ===== */
  const VK='pd_volver_carta';
  const negEnlace=()=>(new URLSearchParams(location.search).get('negocio')||'').trim();
  let cartaAbierta='';
  if(typeof window.showRestaurant==='function'){const o=window.showRestaurant;window.showRestaurant=function(id){cartaAbierta=String(id||'');return o.apply(this,arguments)}}
  if(typeof window.volverMenuPrincipal==='function'){const o=window.volverMenuPrincipal;window.volverMenuPrincipal=function(){if(!negEnlace())cartaAbierta='';return o.apply(this,arguments)}}
  /* Carta que el cliente tiene abierta ahora (por enlace, en la ventana de carta o en la vista de carta) */
  function cartaActual(){
    if(negEnlace())return negEnlace();
    const modal=document.getElementById('cartaModalNegocio');
    const abierta=(modal&&modal.innerHTML.trim()&&!modal.classList.contains('hidden'))||document.getElementById('products')?.classList.contains('menu-completo');
    if(!abierta)return '';
    if(cartaAbierta)return cartaAbierta;
    try{const n=(modal?.querySelector('h2')?.textContent||document.getElementById('productsTitle')?.textContent||'').trim().toLowerCase();const r=(restaurants||[]).find(x=>String(x.nombre||x.nombre_negocio||'').trim().toLowerCase()===n);return r?String(r.id):''}catch(_){return ''}
  }
  window.pdIngresarConGoogle=async function(){
    const b=$('pcGoogleBtn');if(b)b.disabled=true;msg('Conectando con Google…');
    try{
      const enlace=negEnlace(),id=enlace||cartaActual();
      try{if(id)localStorage.setItem(VK,JSON.stringify({id,enlace:!!enlace,t:Date.now()}));else localStorage.removeItem(VK)}catch(_){}
      /* Vuelve a la misma carta. El parámetro también evita que el navegador muestre una copia vieja de la tienda guardada en caché */
      const redirectTo=location.origin+location.pathname+(enlace?'?negocio='+encodeURIComponent(enlace)+'&v='+Date.now():'?v='+Date.now());
      const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo,queryParams:{access_type:'offline',prompt:'select_account'}}});
      if(error)throw error;
    }catch(e){if(b)b.disabled=false;msg('No se pudo iniciar sesión: '+(e.message||'inténtalo de nuevo.'))}
  };
  /* Google rápido («One Tap»): hojita de Google dentro de pidemas.pe. Si no se puede mostrar, usa el ingreso de siempre. */
  const GID='123729912252-hpcomke4go7khbi0qom4c7cllu8i3kjc.apps.googleusercontent.com';/* ID de cliente web de Google (público). Vacío = ingreso de siempre */
  const googleRedir=window.pdIngresarConGoogle;
  let gisP=null;function gis(){if(window.google&&google.accounts&&google.accounts.id)return Promise.resolve();if(gisP)return gisP;gisP=new Promise((ok,ko)=>{const x=document.createElement('script');x.src='https://accounts.google.com/gsi/client';x.async=true;x.onload=ok;x.onerror=()=>{gisP=null;ko(new Error('gis'))};document.head.appendChild(x)});return gisP}
  async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  window.pdIngresarConGoogle=async function(){
    if(!GID||!window.crypto||!crypto.subtle)return googleRedir();
    try{await gis()}catch(_){return googleRedir()}
    const raw=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join(''),hashed=await sha(raw);
    let hecho=false;
    google.accounts.id.initialize({client_id:GID,nonce:hashed,auto_select:false,cancel_on_tap_outside:true,itp_support:true,context:'signin',
      callback:async r=>{hecho=true;try{msg('Entrando…')}catch(_){}
        try{const {error}=await sb.auth.signInWithIdToken({provider:'google',token:r.credential,nonce:raw});if(error)throw error;location.reload()}
        catch(e){try{window.pdAviso&&window.pdAviso('No se pudo entrar con Google. Probamos de otra forma.')}catch(_){}googleRedir()}}});
    google.accounts.id.prompt(n=>{try{if(hecho)return;
      if(n.isNotDisplayed&&n.isNotDisplayed())return googleRedir();
      if(n.isSkippedMoment&&n.isSkippedMoment()){const w=n.getSkippedReason&&n.getSkippedReason();if(w!=='user_cancel'&&w!=='tap_outside')googleRedir()}}catch(_){}});
  };
  /* Botón oficial de Google en la tienda (dice «pidemas.pe» y no se bloquea como la hojita).
     Reemplaza a nuestros botones «Continuar con Google»; si Google no carga, quedan los nuestros. */
  let gBtnP=null;
  function gBtnInit(){if(gBtnP)return gBtnP;gBtnP=(async()=>{await gis();const raw=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join(''),hashed=await sha(raw);
    google.accounts.id.initialize({client_id:GID,nonce:hashed,auto_select:false,itp_support:true,context:'signin',ux_mode:'popup',
      callback:async r=>{try{const {error}=await sb.auth.signInWithIdToken({provider:'google',token:r.credential,nonce:raw});if(error)throw error;location.reload()}
        catch(e){try{window.pdAviso&&window.pdAviso('No se pudo entrar con Google. Probamos de otra forma.')}catch(_){}googleRedir()}}});return true})().catch(()=>{gBtnP=null;return false});return gBtnP}
  if(GID&&window.crypto&&crypto.subtle)setInterval(()=>{try{
    const raices=[document].concat([...document.querySelectorAll('pd-app-tienda')].map(h=>h.shadowRoot).filter(Boolean));
    raices.forEach(R=>R.querySelectorAll('[data-a="google"],[data-h="g"]').forEach(b=>{const pv=b.previousElementSibling;if(pv&&pv.classList&&pv.classList.contains('pdGis')&&pv.querySelector('iframe')){if(b.style.display!=='none')b.style.setProperty('display','none','important');return}if(b.dataset.gis||!b.offsetWidth)return;b.dataset.gis='1';
      gBtnInit().then(ok=>{if(!ok||!b.isConnected)return;const d=document.createElement('div');d.className='pdGis';d.style.cssText='display:flex;justify-content:center;min-height:44px;width:100%';b.parentNode.insertBefore(d,b);
        const w=Math.round(Math.min(400,Math.max(220,b.offsetWidth||320)));
        try{google.accounts.id.renderButton(d,{type:'standard',theme:'outline',size:'large',text:'continue_with',shape:'pill',logo_alignment:'center',width:w,locale:'es'})}catch(_){d.remove();return}
        setTimeout(()=>{if(d.querySelector('iframe')){b.style.setProperty('display','none','important')}else d.remove()},1500)})}))
  }catch(_){}},500);
  /* Facebook: mismo recorrido que Google (vuelve a la misma carta). Requiere el proveedor Facebook activo en Supabase. */
  window.pdIngresarConFacebook=async function(){
    try{
      const enlace=negEnlace(),id=enlace||cartaActual();
      try{if(id)localStorage.setItem(VK,JSON.stringify({id,enlace:!!enlace,t:Date.now()}));else localStorage.removeItem(VK)}catch(_){}
      const app=(()=>{try{return matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||String(document.referrer).startsWith('android-app://')||navigator.standalone===true}catch(_){return false}})();
      const base=location.origin+location.pathname+(enlace?'?negocio='+encodeURIComponent(enlace)+'&':'?');
      if(!app){
        const {error}=await sb.auth.signInWithOAuth({provider:'facebook',options:{redirectTo:base+'v='+Date.now(),scopes:'email,public_profile'}});
        if(error)throw error;return;
      }
      /* App instalada: Facebook se abre en una ventana aparte. Al terminar, esa ventana guarda la sesión
         (mismo almacenamiento que la app), se cierra sola y la app se recarga ya con la sesión. */
      const {data,error}=await sb.auth.signInWithOAuth({provider:'facebook',options:{redirectTo:base+'pdfb=1&v='+Date.now(),scopes:'email,public_profile',skipBrowserRedirect:true}});
      if(error)throw error;
      /* Android: Facebook se abre dentro de la misma app y vuelve sola, sin dejar pestañas de Chrome abiertas. */
      if(/android/i.test(navigator.userAgent)){location.href=data.url;return}
      const KEY='pidemas-tienda-cliente';let antes='';try{antes=localStorage.getItem(KEY)||''}catch(_){}
      let listo=false,t0=Date.now(),iv=null;
      const ver=()=>{if(listo)return;let v='';try{v=localStorage.getItem(KEY)||''}catch(_){}
        if(v&&v!==antes&&/access_token/.test(v)){listo=true;clearInterval(iv);removeEventListener('storage',st);document.removeEventListener('visibilitychange',ver);location.reload();return}
        if(Date.now()-t0>300000){clearInterval(iv);removeEventListener('storage',st);document.removeEventListener('visibilitychange',ver)}};
      const st=e=>{if(!e||e.key===KEY)ver()};
      addEventListener('storage',st);document.addEventListener('visibilitychange',ver);iv=setInterval(ver,800);
      const w=window.open(data.url,'pidemas-facebook');
      if(!w){clearInterval(iv);location.href=data.url}
    }catch(e){throw e}
  };
  /* Ventana de Facebook que vuelve a pidemas.pe (?pdfb=1): cuando la sesión queda guardada, se cierra sola.
     Si el teléfono no deja cerrarla, avisa que ya puede volver a la app. */
  (function(){try{
    const q=new URLSearchParams(location.search);if(q.get('pdfb')!=='1')return;
    const t0=Date.now();
    (async function esperar(){
      let ok=false;try{const {data}=await sb.auth.getSession();ok=!!(data&&data.session)}catch(_){}
      if(!ok&&Date.now()-t0<20000){setTimeout(esperar,400);return}
      try{history.replaceState(history.state,'',location.pathname)}catch(_){}
      if(!ok)return;
      /* Si ya estamos dentro de la app (volvió aquí mismo), no hay ventana que cerrar: seguir normal. */
      const enApp=(()=>{try{return matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true}catch(_){return false}})();
      if(enApp||!window.opener)return;
      try{window.close()}catch(_){}
      setTimeout(function(){
        const d=document.createElement('div');d.id='pdFbListo';
        d.style.cssText='position:fixed;inset:0;z-index:2147483600;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font-family:PdInter,Inter,system-ui,sans-serif;color:#1F1A17';
        d.innerHTML='<div style="font-size:22px;font-weight:800">Listo, ya entraste con Facebook</div><div style="font-size:16px;color:#6B5E55;line-height:1.45">Cierra esta ventana para volver a la app de Pidemás.</div><button type="button" style="margin-top:6px;height:52px;padding:0 26px;border:0;border-radius:16px;background:#C4410C;color:#fff;font-weight:800;font-size:17px">Volver a la app</button>';
        d.querySelector('button').onclick=function(){try{window.close()}catch(_){}d.remove()};
        document.body.appendChild(d);
      },500);
    })();
  }catch(_){}})();

  /* WhatsApp: el cliente escribe su celular, le llega un código por WhatsApp (gancho «Send SMS» de Supabase → función whatsapp-otp)
     y entra. Mientras el número de Pidemás no está conectado, el código le llega al administrador como aviso (modo prueba). */
  window.pdIngresarConWhatsApp=function(){
    const WAI='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/></svg>';
    let paso=1,num='',espera=0,tic=null,ocupado=false;
    const viejo=document.getElementById('pdWaLogin');if(viejo)viejo.remove();
    const m=document.createElement('div');m.id='pdWaLogin';
    m.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(31,26,23,.45);display:flex;align-items:flex-end;justify-content:center;font-family:PdInter,Inter,system-ui,sans-serif';
    document.body.appendChild(m);const ovB=document.body.style.overflow;document.body.style.overflow='hidden';
    const cerrar=()=>{clearInterval(tic);m.remove();document.body.style.overflow=ovB};
    const B='height:54px;border-radius:16px;border:0;font:700 16px PdInter,Inter,system-ui,sans-serif;width:100%;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;';
    const I='height:56px;border-radius:16px;border:1.5px solid #F1E4DA;background:#FFFFFF;padding:0 16px;font:600 20px PdInter,Inter,system-ui,sans-serif;color:#1F1A17;width:100%;box-sizing:border-box;outline:none;';
    function pintar(msg,tipo){
      const err=msg?`<div style="padding:10px 14px;border-radius:12px;font-size:14px;line-height:1.4;${tipo==='ok'?'background:#E9F6EE;color:#0F5E2E':'background:#FEF3F2;color:#B42318'}">${E(msg)}</div>`:'';
      const cab=`<div style="display:flex;align-items:center;gap:12px"><span style="width:44px;height:44px;border-radius:14px;background:#E9F6EE;color:#128C4B;display:flex;align-items:center;justify-content:center;flex:none">${WAI}</span><div style="flex:1;min-width:0"><b style="display:block;font-size:19px;color:#1F1A17">Entrar con WhatsApp</b><span style="font-size:14px;color:#6B5E55">${paso===1?'Te mandamos un código a tu WhatsApp':'Revisa tu WhatsApp'}</span></div><button type="button" data-w="x" aria-label="Cerrar" style="width:40px;height:40px;border-radius:12px;border:1px solid #F1E4DA;background:#FFFFFF;font-size:20px;color:#6B5E55;cursor:pointer">×</button></div>`;
      const cuerpo=paso===1
        ?`<label style="font-size:15px;font-weight:700;color:#1F1A17" for="pdWaNum">Tu número de celular</label>
          <div style="display:flex;gap:8px;align-items:center"><span style="height:56px;padding:0 14px;border-radius:16px;background:#FFF4EC;border:1.5px solid #F1E4DA;display:flex;align-items:center;font:700 18px PdInter,Inter,system-ui,sans-serif;color:#1F1A17">+51</span><input id="pdWaNum" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="11" placeholder="9XX XXX XXX" value="${E(num)}" style="${I}"></div>
          ${err}<button type="button" data-w="enviar" style="${B}background:#25D366;color:#FFFFFF">${WAI}${ocupado?'Enviando…':'Enviarme el código'}</button>`
        :`<span style="font-size:15px;color:#1F1A17;line-height:1.45">Escribe el código de 6 números que te llegó por WhatsApp al <b>${E(num)}</b>.</span>
          <input id="pdWaCod" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" style="${I}text-align:center;letter-spacing:10px;font-size:26px">
          ${err}<button type="button" data-w="entrar" style="${B}background:#C4410C;color:#FFFFFF">${ocupado?'Entrando…':'Entrar'}</button>
          <div style="display:flex;justify-content:space-between;gap:8px"><button type="button" data-w="cambiar" style="border:0;background:none;font:700 14px PdInter,Inter,system-ui,sans-serif;color:#6B5E55;padding:8px 0;cursor:pointer">Cambiar número</button><button type="button" data-w="reenviar" ${espera>0?'disabled':''} style="border:0;background:none;font:700 14px PdInter,Inter,system-ui,sans-serif;color:${espera>0?'#B7AAA0':'#C4410C'};padding:8px 0;cursor:pointer">${espera>0?'Reenviar en '+espera+' s':'Reenviar código'}</button></div>`;
      m.innerHTML=`<div style="width:100%;max-width:520px;background:#FFFFFF;border-radius:24px 24px 0 0;padding:20px 20px calc(env(safe-area-inset-bottom) + 20px);box-sizing:border-box;display:flex;flex-direction:column;gap:14px;box-shadow:0 -8px 30px rgba(0,0,0,.12)">${cab}${cuerpo}<small style="font-size:12.5px;color:#6B5E55;text-align:center">Solo usamos tu número para tus pedidos. <a href="/privacidad/" target="_blank" rel="noopener" style="color:#C4410C;font-weight:700">Privacidad</a></small></div>`;
      const inp=m.querySelector('#pdWaNum,#pdWaCod');if(inp){setTimeout(()=>{try{inp.focus()}catch(_){}},60);inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();m.querySelector('[data-w="enviar"],[data-w="entrar"]').click()}});
        if(inp.id==='pdWaCod')inp.addEventListener('input',()=>{inp.value=inp.value.replace(/\D/g,'').slice(0,6);if(inp.value.length===6)m.querySelector('[data-w="entrar"]').click()})}
    }
    const amable=e=>{const t=String(e&&e.message||e||'');
      if(/provider is not enabled|phone.*disabled|Unsupported phone provider/i.test(t))return 'El ingreso con WhatsApp aún no está activo. Entra con Google por ahora.';
      if(/expired|invalid|Token has expired/i.test(t))return 'El código no es correcto o ya venció. Revisa o pide uno nuevo.';
      if(/rate|too many|security purposes|seconds/i.test(t))return 'Espera un momento antes de pedir otro código.';
      if(/due to hook|hook/i.test(t))return 'No pudimos mandar el código ahora. Si pediste varios códigos seguidos, espera unos 15 minutos e inténtalo de nuevo.';
      return t&&t.length<160?t:'No se pudo completar. Inténtalo de nuevo.'};
    async function enviar(){
      const d=String((m.querySelector('#pdWaNum')||{}).value||num).replace(/\D/g,'').replace(/^51(?=9\d{8}$)/,'');num=d;
      if(!(d.length===9&&d.startsWith('9'))){pintar('Escribe tu celular de 9 números (empieza con 9).');return}
      ocupado=true;pintar();
      try{const {error}=await sb.auth.signInWithOtp({phone:'+51'+d});if(error)throw error;
        ocupado=false;paso=2;espera=60;clearInterval(tic);tic=setInterval(()=>{espera--;const b=m.querySelector('[data-w="reenviar"]');if(b){b.disabled=espera>0;b.textContent=espera>0?'Reenviar en '+espera+' s':'Reenviar código';b.style.color=espera>0?'#B7AAA0':'#C4410C'}if(espera<=0)clearInterval(tic)},1000);pintar()}
      catch(e){ocupado=false;pintar(amable(e))}}
    async function entrar(){
      const c=String((m.querySelector('#pdWaCod')||{}).value||'').replace(/\D/g,'');if(c.length!==6){pintar('Escribe los 6 números del código.');return}
      ocupado=true;pintar();
      try{const {error}=await sb.auth.verifyOtp({phone:'+51'+num,token:c,type:'sms'});if(error)throw error;
        pintar('¡Listo! Entrando…','ok');setTimeout(()=>location.reload(),400)}
      catch(e){ocupado=false;pintar(amable(e))}}
    m.addEventListener('click',e=>{if(e.target===m){cerrar();return}const b=e.target.closest('[data-w]');if(!b||b.disabled||ocupado)return;const a=b.dataset.w;
      if(a==='x')cerrar();if(a==='enviar')enviar();if(a==='entrar')entrar();if(a==='reenviar'){paso=1;enviar()}if(a==='cambiar'){paso=1;clearInterval(tic);pintar()}});
    pintar();
  };
  (async function volverACarta(){
    let p=null;try{p=JSON.parse(localStorage.getItem(VK)||'null')}catch(_){}
    if(!p||!p.id)return;
    if(Date.now()-Number(p.t||0)>20*60*1000){try{localStorage.removeItem(VK)}catch(_){}return}
    /* Espera a que la sesión de Google quede lista antes de moverse */
    let ok=false;for(let i=0;i<80&&!ok;i++){try{const {data}=await sb.auth.getSession();ok=!!data?.session?.user}catch(_){}if(!ok)await new Promise(r=>setTimeout(r,250))}
    try{localStorage.removeItem(VK)}catch(_){}
    if(!ok)return;
    if(p.enlace){if(negEnlace()!==p.id)location.replace(location.pathname+'?negocio='+encodeURIComponent(p.id)+location.hash);return}
    if(negEnlace())return;
    const abrir=()=>{try{window.pdCerrarCuentaCliente&&window.pdCerrarCuentaCliente()}catch(_){}window.showRestaurant(p.id)};
    for(let i=0;i<80;i++){try{if(Array.isArray(restaurants)&&restaurants.some(r=>String(r.id)===String(p.id))){abrir();
      /* Si algo de la tienda la cerró al terminar de cargar, se vuelve a abrir una vez */
      setTimeout(()=>{if(!cartaActual())abrir()},2500);return}}catch(_){}await new Promise(r=>setTimeout(r,250))}
  })();
  /* Buscador: dentro de la carta de un negocio busca productos de esa carta */
  (function(){
    const s=document.getElementById('search');if(!s)return;
    const base=s.getAttribute('placeholder')||'Buscar negocios y productos...';
    const pintar=()=>{const enCarta=!!negEnlace()||!!cartaActual();const ph=enCarta?'Buscar productos en la carta':base;if(s.placeholder!==ph){s.placeholder=ph;s.setAttribute('aria-label',ph)}};
    pintar();setInterval(pintar,700);
    /* Búsqueda dentro de la carta abierta: solo productos de ese negocio */
    const norm=v=>String(v??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    s.addEventListener('input',e=>{
      const id=negEnlace()||cartaActual();if(!id)return;
      e.stopImmediatePropagation();
      const q=norm(s.value.trim());
      let todos=[];try{todos=(products||[]).filter(p=>p.origen==='negocio'&&String(p.negocio_id)===String(id))}catch(_){}
      const lista=q?todos.filter(p=>norm([p.nombre,p.nombre_producto,p.descripcion,p.categoria,p.categoria_nombre].join(' ')).includes(q)):todos;
      const el=document.getElementById('products');
      try{renderProducts(lista)}catch(_){}
      if(q&&!lista.length&&el)el.innerHTML='<div class="empty" style="padding:24px 8px;text-align:center;grid-column:1/-1">No encontramos «'+E(s.value.trim())+'» en esta carta.</div>';
      try{const r=(restaurants||[]).find(x=>String(x.id)===String(id));if(r&&document.getElementById('cartaModalProducts')&&typeof actualizarContenidoModalCarta==='function')actualizarContenidoModalCarta(r)}catch(_){}
    },true);
  })();
  /* Reemplaza las funciones de la cuenta de la tienda */
  window.pdAbrirCuentaCliente=function(){const o=overlay();if(!o)return;o.hidden=false;document.body.classList.add('pc-abierto');borrador=null;usuario()?pintarPerfil():pintarLogin()};
  window.pdCerrarCuentaCliente=function(){const o=$('pdGoogleAuthOverlay');if(o)o.hidden=true;document.body.classList.remove('pc-abierto')};
  window.pdMostrarPerfilCliente=function(){window.pdAbrirCuentaCliente()};
  const actualizarOriginal=window.pdActualizarCuentaCliente;
  window.pdActualizarCuentaCliente=function(user){
    try{pdClienteSesion=user||null}catch(e){}
    const btn=$('pdCustomerAccountBtn');
    if(btn){
      const m=(user&&user.user_metadata)||{},foto=m.avatar_url||m.picture||'';
      btn.classList.toggle('pdLogged',!!user);btn.title=user?(user.email||'Mi cuenta'):'Mi cuenta';
      btn.innerHTML=IC.user+(user?'<span class="pcOk" aria-hidden="true"></span>':'');btn.setAttribute('aria-label',user?'Mi perfil':'Iniciar sesión');
      if(!user){btn.style.color='#1F1A17'}
    }
    const o=$('pdGoogleAuthOverlay');
    if(o&&!o.hidden){if(user){if(vista!=='perfil')pintarPerfil()}else pintarLogin()}
  };
  try{window.pdActualizarCuentaCliente(pdClienteSesion)}catch(e){}
  const cssBtn=document.createElement('style');cssBtn.textContent='html body #pdCustomerAccountBtn#pdCustomerAccountBtn,html body #pdCustomerAccountBtn#pdCustomerAccountBtn.pdLogged{position:relative!important;flex:0 0 auto!important;width:44px!important;height:44px!important;min-width:44px!important;padding:0!important;border:1px solid var(--fr-line)!important;border-radius:14px!important;background:#FFFFFF!important;color:var(--fr-ink)!important;box-shadow:none!important;display:grid!important;place-items:center!important;overflow:visible!important}html body #pdCustomerAccountBtn svg{width:22px!important;height:22px!important;display:block!important}html body #pdCustomerAccountBtn .pcOk{position:absolute;top:-4px;right:-4px;width:14px;height:14px;border-radius:50%;background:var(--fr-ink);border:2px solid #FFFFFF}';document.head.appendChild(cssBtn);

  /* Al pedir, este teléfono recuerda también la dirección y la ubicación usadas */
  if(typeof window.saveCustomerInfo==='function'){
    window.saveCustomerInfo=function(name,tel){
      const v=id=>{const el=$(id);return el?String(el.value||'').trim():''};
      const o={nombre_cliente:name||'',telefono_cliente:tel||''};
      if(v('cDireccion'))o.direccion=v('cDireccion');if(v('cReferencia'))o.referencia=v('cReferencia');
      if(v('cLat')&&v('cLng')){o.lat=Number(v('cLat'));o.lng=Number(v('cLng'))}
      LS.set(o);
    };
  }
  /* Si el cliente toma su ubicación al pedir y aún no tenía una guardada, queda guardada en su cuenta */
  if(typeof window.useCurrentLocation==='function'){
    const o=window.useCurrentLocation;
    window.useCurrentLocation=function(){
      const out=o.apply(this,arguments);
      if(usuario()&&datos().lat==null){let n=0;const iv=setInterval(()=>{n++;const la=$('cLat')?.value,ln=$('cLng')?.value;if(la&&ln){clearInterval(iv);guardarUbicacion(Number(la),Number(ln)).catch(()=>{})}else if(n>40)clearInterval(iv)},500)}
      return out;
    };
  }
  /* Formulario de entrega: se llena con los datos y la ubicación guardados */
  const abrirCheckoutOriginal=window.openCheckout;
  if(typeof abrirCheckoutOriginal==='function'){
    window.openCheckout=function(){
      const out=abrirCheckoutOriginal.apply(this,arguments);
      try{
        const d=datos(),put=(id,v)=>{const el=$(id);if(el&&!String(el.value||'').trim()&&v)el.value=v};
        put('cNombre',d.nombre);put('cTelefono',d.telefono);put('cDireccion',d.direccion);put('cReferencia',d.referencia);
        if(d.lat!=null&&d.lng!=null&&$('cLat')&&!$('cLat').value){
          $('cLat').value=d.lat;$('cLng').value=d.lng;
          const st=$('cLocationStatus');if(st)st.textContent='Usando tu ubicación guardada.';
          const mp=$('cMapLink');if(mp)mp.innerHTML='<a href="https://www.google.com/maps?q='+d.lat+','+d.lng+'" target="_blank" rel="noopener" style="color:var(--fr-ink);font-weight:700">Ver en el mapa</a> · Si no estás ahí, toca «Usar mi ubicación actual».';
          try{updateDeliveryFarePreview()}catch(e){}
        }
        const sheet=$('cNombre')&&$('cNombre').closest('.sheet');
        if(sheet&&(d.nombre||d.direccion||d.lat!=null)&&!sheet.querySelector('.pcUsado')){
          const n=document.createElement('div');n.className='pcUsado';n.innerHTML='Completamos tus datos guardados. <b>Revísalos antes de enviar.</b>';
          const top=sheet.querySelector('.sheetTop');if(top)top.after(n);
        }
      }catch(e){console.warn('No se pudieron llenar los datos guardados',e)}
      return out;
    };
  }
})();
