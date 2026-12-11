/* Grafico Pro - TEMA antes de pintar (dic-2026). Se carga en el <head> (sincrono, chiquito) para que la pagina
   aparezca de una vez con el tema guardado (azul / blanco / negro) sin un parpadeo del tema azul.
   Tambien decide el modo liviano (html.gp-lite: sin desenfoques de cristal) en aparatos de poca capacidad o si
   el sistema pide reducir transparencias. El cambio de tema en si lo hace app.js (applyTheme). */
(function(){
  var t = 'azul';
  try { var s = JSON.parse(localStorage.getItem('skc-gp-estado-v1') || '{}'); if(s && /^(azul|blanco|negro)$/.test(s.theme)) t = s.theme; } catch(e){}
  var h = document.documentElement;
  h.setAttribute('data-gp-theme', t);
  var lite = false;
  try {
    var mm = window.matchMedia;
    lite = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
      !!(mm && mm('(prefers-reduced-transparency: reduce)').matches);
  } catch(e){}
  if(lite) h.classList.add('gp-lite');
  var mc = document.querySelector('meta[name="theme-color"]');
  if(mc) mc.setAttribute('content', t === 'blanco' ? '#f8f9fc' : t === 'negro' ? '#0e0e11' : '#0c1126');
})();
