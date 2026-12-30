// La Guarida tiene dos versiones: la Simple (la de siempre, el HTML de index.html) y la 3D (assets/js/guarida3d.js; su fuente esta en
// scripts/guarida3d/ y se compila con construir.sh). Este archivo SOLO decide cual se ve, pregunta la primera vez y recuerda la eleccion.
// La 3D no duplica nada: lee las tarjetas de la version simple y, para abrir una herramienta, le da clic a su tarjeta de verdad.
(function(){
  const sec = document.querySelector('.tool-section[data-category="rangos"]');
  if(!sec) return;
  const K = 'skc-guarida-version', raiz = document.documentElement, RUTA = '/herramientas/rangos';
  let host = null, app = null, montando = null, activo = false, pend = null, webgl = null;
  const pref = () => { try{ return localStorage.getItem(K); }catch(e){ return 'simple'; } };
  const recuerda = v => { try{ localStorage.setItem(K, v); }catch(e){} };
  const puede = () => { if(webgl === null){ try{ webgl = !!document.createElement('canvas').getContext('webgl2'); }catch(e){ webgl = false; } } return webgl; };
  const enGuarida = () => categoryDetailView.dataset.activeCategory === 'rangos' && categoryDetailView.style.display === 'block';
  const en3d = () => !!(history.state && history.state.g3d);

  // cuanto espacio libre queda al lado del menu y debajo de la fila de arriba
  function medidas(){
    const sb = document.getElementById('sidebar'), r = sb && getComputedStyle(sb).position !== 'fixed' ? sb.getBoundingClientRect() : null;
    let arr = 0;
    document.querySelectorAll('.mobile-topbar, #topbarBackBtn').forEach(e => { const b = e.getBoundingClientRect(); if(b.height) arr = Math.max(arr, b.bottom); });
    return { izq: r && r.width ? r.right + 12 : 0, der: 0, arr: Math.min(arr + 2, 190) };
  }
  const ops = {
    medidas,
    simple(){ recuerda('simple'); apagar(); sec.scrollTop = 0; window.scrollTo({ top: 0 }); if(en3d()) history.back(); pinta(); },
    salir(){ const b = document.getElementById('catBackBtn'); if(b) b.click(); },
    rango(){ if(typeof window.skcOpenProgress === 'function') window.skcOpenProgress(); else if(typeof skcOpenProgress === 'function') skcOpenProgress(); },
    falla(){ webgl = false; apagar(); pinta(); showWipToast('Tu equipo no pudo con la vista 3D. Te dejamos la simple.'); },
    // un paso en el historial por cada entrada a una sala: asi "atras" (tambien el del celular) vuelve al mapa
    entro(){ if(!en3d()) history.pushState({ skillcashDepth: 'guarida', de: '', g3d: 1 }, '', RUTA); },
    atras(){ if(!en3d()) return false; history.back(); return true; },
    async progreso(){ const p = typeof skcFetchProgress === 'function' ? await skcFetchProgress() : null; return p ? { rankIdx: p.sinDato ? SKCAcceso.memoria(p.uid) ?? -1 : p.rankIdx, volumen: p.volume || 0, cima: !!p.isAlfaFixed } : null; }
  };
  function apagar(){ if(!activo) return; activo = false; raiz.classList.remove('g3d-on'); if(app) app.ocultar(); }
  function pinta(){ // lo de la version simple: el interruptor y la pregunta de la primera vez
    const p = pref(), pregunta = !p && !sec.dataset.vista && puede();
    sec.classList.toggle('gv-pregunta', pregunta && !activo);
    const m = document.getElementById('guaridaModo'); if(m) m.hidden = !puede();
  }
  async function encender(donde){
    if(!host){
      host = document.createElement('div'); host.id = 'g3dHost'; host.innerHTML = '<div class="g3d-carga"><b>Bajando a La Guarida</b><i></i></div>'; sec.appendChild(host);
      // si la seccion se esconde (otra categoria, la Bitacora encima...) el 3D se apaga solo
      new ResizeObserver(() => { if(activo && !host.offsetWidth) apagar(); }).observe(host);
      // al esconder o sacar el menu lateral, o si cambia la fila de arriba, la 3D se acomoda al espacio que queda (sigue la animacion del menu, cuadro a cuadro)
      let cs = 0; const ro = new ResizeObserver(() => { if(cs) return; cs = requestAnimationFrame(() => { cs = 0; if(activo && app) app.refresca(); }); });
      document.querySelectorAll('#sidebar, .mobile-topbar, #topbarBackBtn').forEach(e => ro.observe(e));
    }
    activo = true; sec.classList.remove('gv-pregunta'); raiz.classList.add('g3d-on'); window.scrollTo(0, 0); setTimeout(() => { if(activo) window.scrollTo(0, 0); }, 700);
    try{
      if(!app){ montando = montando || loadScriptOnce('/assets/js/guarida3d.js?v=7393fe67').then(() => window.SkcGuarida3D.montar(host, ops)); app = await montando; }
      if(!activo) return;
      if(donde) ops.entro(); else if(en3d()) history.replaceState({ skillcashDepth: 'guarida', de: '' }, '', RUTA);
      await app.mostrar(donde);
    }catch(e){ console.warn('Guarida 3D', e); montando = null; apagar(); webgl = app ? webgl : false; pinta(); showWipToast('No se pudo abrir la vista 3D. Te dejamos la simple.'); }
  }
  const volverA = () => { try{ const k = 'skc-g3d-volver', d = JSON.parse(sessionStorage.getItem(k)); sessionStorage.removeItem(k); return d && Date.now() - d.t < 432e5 ? d : null; }catch(e){ return null; } };
  // la llama guaridaVista() cada vez que se muestra La Guarida; v = pantalla del Laboratorio pedida en la direccion, o ''
  window.guarida3dVista = v => {
    const primero = pend === null; pend = v; if(!primero) return;
    Promise.resolve().then(() => {
      const w = pend; pend = null;
      if(!enGuarida()){ apagar(); return; }
      if(pref() !== '3d' || !puede()){ apagar(); pinta(); return; }
      let donde = activo ? null : volverA();
      if(w){ guaridaVista(''); pend = null; replaceRoute(history.state, RUTA); donde = donde || { s: 'lab', v: 'herr' }; setPageTitle(CATEGORY_LABELS.rangos); }
      if(activo && app && !donde){ app.alMapa(); return; }
      if(activo && !app) return; // todavia cargando
      encender(donde);
    });
  };
  window.guarida3dSube = () => activo && !!app && app.estado().vista !== 'mapa' && ops.atras();
  function elegir(v){ if(v === '3d'){ if(!puede()){ showWipToast('Tu navegador no tiene activada la vista 3D.'); return; } recuerda('3d'); encender(null); } else { recuerda('simple'); pinta(); window.scrollTo({ top: 0 }); } }
  sec.querySelectorAll('[data-guarida-version]').forEach(b => b.addEventListener('click', () => elegir(b.dataset.guaridaVersion)));
  window.addEventListener('pageshow', e => { if(e.persisted && activo && app){ app.volvio(); app.refresca(); } });
  let tR; window.addEventListener('resize', () => { clearTimeout(tR); tR = setTimeout(() => { if(activo && app) app.refresca(); }, 120); });
  window.__g3d = () => app; // para las pruebas automaticas
})();
