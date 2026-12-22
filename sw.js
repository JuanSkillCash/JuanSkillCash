/* Service worker. Hace DOS cosas y nada mas:
   1) Que el sitio se pueda "instalar" como app (Chrome/Android lo exige).
   2) Guardar en el navegador los .js y .css del sitio que llevan version en la direccion (?v= = las primeras 8 letras
      del sha1 de su contenido, las pone scripts/build_pages.py). Sin esto, cada 4 horas el navegador volvia a preguntar
      por los ~35 archivos antes de mostrar la pagina. Si el archivo cambia, cambia su ?v= y se baja el nuevo.
   NUNCA guarda datos: paginas, precios, indicadores, Supabase y APIs van directo a la red, como siempre.
   Antes de guardar algo comprueba que su contenido sea de verdad el de esa version: justo despues de publicar, la red
   puede entregar unos segundos el archivo viejo con la direccion nueva, y guardado asi se quedaria pegado. */
const CAJA = 'skc-archivos-v1';
const VERSION = /^\/assets\/[\w./-]+\.(?:js|css)$/;

self.addEventListener('install', (event) => {
  // Las paginas y los datos ni siquiera pasan por aqui (navegadores que lo permiten): asi no se espera a que este
  // archivo despierte para empezar a cargar.
  const directo = (condition) => { try { if(event.addRoutes) event.waitUntil(event.addRoutes({ condition, source: 'network' }).catch(() => {})); } catch(e){} };
  directo({ requestMode: 'navigate' });
  try {
    const { protocol, hostname, port } = self.location;
    directo({ not: { urlPattern: new URLPattern({ protocol: protocol.slice(0, -1), hostname, port, pathname: '/assets/*', search: 'v=*' }) } });
  } catch(e){}
  self.skipWaiting();
});

self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for(const k of await caches.keys()) if(k.startsWith('skc-archivos-') && k !== CAJA) await caches.delete(k);
  await self.clients.claim();
})()));

async function esDeEsaVersion(respuesta, v){
  const h = new Uint8Array(await crypto.subtle.digest('SHA-1', await respuesta.arrayBuffer()));
  return [...h.slice(0, 4)].map(b => b.toString(16).padStart(2, '0')).join('') === v;
}
async function guarda(url, v, respuesta){
  try {
    if(!await esDeEsaVersion(respuesta.clone(), v)) return;
    const caja = await caches.open(CAJA);
    await caja.put(url.href, respuesta);
    // solo queda la version vigente de cada archivo
    for(const r of await caja.keys()){ const u = new URL(r.url); if(u.pathname === url.pathname && u.search !== url.search) await caja.delete(r); }
  } catch(e){} // sin espacio o en modo privado: se sigue por la red
}

self.addEventListener('fetch', (event) => {
  const r = event.request;
  if(r.method !== 'GET' || r.headers.has('range')) return;
  const url = new URL(r.url), v = url.searchParams.get('v') || '';
  if(url.origin !== self.location.origin || !VERSION.test(url.pathname) || !/^[0-9a-f]{8}$/.test(v)) return;
  event.respondWith((async () => {
    const guardado = await caches.match(url.href, { cacheName: CAJA }).catch(() => null);
    if(guardado) return guardado;
    const respuesta = await fetch(r);
    if(respuesta.ok && respuesta.type === 'basic') event.waitUntil(guarda(url, v, respuesta.clone()));
    return respuesta;
  })());
});
