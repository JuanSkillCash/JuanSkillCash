// Modulo "core-07-arranque": el ruteo inicial (link directo / recarga). Antes vivia al final del
// rango de 28-core-05-panorama, pero llama funciones definidas en modulos posteriores (ej.
// logToolUsage en 29-core-06-extras) - en un solo archivo eso funcionaba por el "hoisting" de
// las funciones, partido en archivos no. Por eso va SIEMPRE de ultimo.
/* si alguien entra directo a una URL como /indicadores/dominancia-btc o
   /herramientas/trading/calculadora (link compartido, marcador, recarga de página), esto arma la
   vista correspondiente al arrancar — el resto del sitio nunca necesita llamar a esto, todo lo
   demás ya pasa por showCategoryDetail/jumpToIndicator/click en la tarjeta de herramienta, que
   son los mismos que ya actualizan la URL en cada navegación normal */
(function applyInitialRoute(){
  // la ruta real de entrada ya quedo guardada en window.__initialRoutePath por el script al
  // ppio de <head> (ver su comentario) - la URL del documento ya la reseteo a "/" desde
  // entonces, asi que no se puede releer de location.pathname aca
  const path = (window.__initialRoutePath || location.pathname).replace(/\/+$/, '') || '/';
  // debajo queda el inicio, para que "atras" lleve alla; debajo de las campañas queda Aliados, que es de donde salen
  replaceRoute(null, path === '/herramientas/campanas' ? '/herramientas/partners' : '/');
  if(path === '/') return;
  suppressInitialScroll = true;
  applyRoute(path);
  suppressInitialScroll = false;
})();
skcModulosListos(); // ya cargo todo: si la sesion se supo antes, se piden ahora los datos de la cuenta (ver 07-core-04-cuenta.js)

