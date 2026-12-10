// Robot del BLS (10-dic-2026). Lo lanza el Worker del calendario (skillcash-calendario) a las 8:20
// de Nueva York los días con datos del BLS: IPC, nóminas (NFP), desempleo, salarios por hora y PPI
// (ver CRON_ROBOT_IPC y BLS_MAP en workers/economic-calendar/worker.js; la lista de series se lee
// del propio Worker, en /robot-ipc-estado, para no tenerla repetida aquí).
// Espera a la hora del dato, le pregunta al BLS cada 3 s y, apenas el BLS publica el mes nuevo,
// se lo entrega al Worker (POST /bls-ipc). El BLS desde Cloudflare casi nunca contesta (límite por
// segundo por IP compartida); desde los servidores de GitHub sí.
// Variables: BLS_API_KEY (secreto del repo, la misma que en Cloudflare). PRUEBA=si: no espera ni
// guarda; calcula el último mes publicado de TODAS las series y, si hay FRED_API_KEY, compara los
// índices con FRED (comprueba que los códigos de serie son los correctos).
const WORKER = 'https://skillcash-calendario.juanchodigital86.workers.dev';
const BLS_URL = 'https://api.bls.gov/publicAPI/v2/timeseries/data/';
const KEY = process.env.BLS_API_KEY || '';
const PRUEBA = process.env.PRUEBA === 'si';
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const mesClave = (y, m) => { while (m < 1) { m += 12; y--; } return y + '-' + String(m).padStart(2, '0'); };

if (!KEY) { console.log('::error::Falta el secreto BLS_API_KEY en GitHub (Settings → Secrets and variables → Actions).'); process.exit(1); }

let estado = null;
for (let i = 0; i < 4 && !estado; i++) {
  try { estado = await (await fetch(WORKER + '/robot-ipc-estado')).json(); } catch (e) { log('no pude leer el calendario:', String(e)); await dormir(3000); }
}
if (!estado || !estado.series) { console.log('::error::No pude leer la lista de series del Worker.'); process.exit(1); }
const hoy = estado.hoyNY;
const blsHoy = estado.blsHoy;
if (!blsHoy && !PRUEBA) { log('Hoy (' + hoy + ') no hay datos del BLS en el calendario. Nada que hacer.'); process.exit(0); }
const claves = PRUEBA ? Object.keys(estado.series) : blsHoy.claves.filter((k) => estado.series[k]);
const SERIES = Object.fromEntries(claves.map((k) => [k, estado.series[k]]));
const mesEsperado = PRUEBA ? null : estado.mesEsperado;
log(PRUEBA ? 'MODO PRUEBA' : 'Hoy a las ' + blsHoy.hora + ': ' + claves.join(', ') + ' (mes ' + mesEsperado + ')');

let indiceUltimo = null;
async function consultaBls() {
  const y = Number(hoy.slice(0, 4));
  const r = await fetch(BLS_URL, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ seriesid: [...new Set(Object.values(SERIES).map((s) => s.serie))], startyear: String(y - 2), endyear: String(y), registrationkey: KEY }),
  });
  const txt = await r.text();
  let data; try { data = JSON.parse(txt); } catch (_) { return { error: r.status + ' ' + txt.slice(0, 120) }; }
  if (data.status !== 'REQUEST_SUCCEEDED') return { error: data.status + ' ' + JSON.stringify(data.message).slice(0, 200) };
  const idx = {};
  for (const se of data.Results.series) {
    idx[se.seriesID] = {};
    for (const d of se.data) if (/^M(0[1-9]|1[0-2])$/.test(d.period)) idx[se.seriesID][d.year + '-' + d.period.slice(1)] = Number(d.value);
  }
  indiceUltimo = idx;
  const valores = {};
  for (const [ev, s] of Object.entries(SERIES)) {
    const datos = idx[s.serie] || {};
    const mes = mesEsperado || Object.keys(datos).sort().pop();
    const a = datos[mes];
    if (!Number.isFinite(a)) continue;
    if (s.calc === 'directo') { valores[ev] = a; continue; }
    const [yy, mm] = mes.split('-').map(Number);
    const b = datos[mesClave(yy, mm - s.meses)];
    if (!Number.isFinite(b)) continue;
    valores[ev] = s.calc === 'difK' ? Math.round(a - b) : Math.round((a / b - 1) * 1000) / 10;
    if (PRUEBA) valores[ev + ' (' + mes + ')'] = valores[ev];
  }
  const completos = claves.every((k) => valores[k] != null);
  return { valores, completos };
}

if (!PRUEBA) {
  const espera = Date.parse(blsHoy.hora) - Date.now() - 2000;
  if (espera > 0) { log('durmiendo ' + Math.round(espera / 1000) + ' s hasta la hora del dato'); await dormir(espera); }
}
const limite = Date.now() + (PRUEBA ? 60000 : 45 * 60000);
let res = null, entregados = {};
async function entrega(valores) {
  const nuevos = Object.fromEntries(Object.entries(valores).filter(([k, v]) => SERIES[k] && entregados[k] !== v));
  if (!Object.keys(nuevos).length) return true;
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(WORKER + '/bls-ipc' + (PRUEBA ? '?prueba=1' : ''), {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Clave': KEY },
        body: JSON.stringify({ dia: hoy, mes: mesEsperado || estado.mesEsperado, valores: nuevos }),
      });
      log('Worker respondió', r.status, await r.text());
      if (r.ok) { Object.assign(entregados, nuevos); return true; }
    } catch (e) { log('error entregando al Worker:', String(e)); }
    await dormir(2000);
  }
  return false;
}
while (Date.now() < limite) {
  try { res = await consultaBls(); } catch (e) { res = { error: String(e) }; }
  if (res.valores && Object.keys(res.valores).length) {
    // entrega apenas aparece cada dato (no espera a que estén todos)
    if (!PRUEBA) await entrega(res.valores);
    if (res.completos) break;
  }
  log(res.error ? 'BLS: ' + res.error : 'BLS todavía sin todo el mes ' + mesEsperado + ' (' + Object.keys(res.valores || {}).length + '/' + claves.length + ')');
  await dormir(3000);
}
if (!res || !res.valores || !Object.keys(res.valores).length) { console.log('::error::El BLS no publicó el dato a tiempo.'); process.exit(1); }
log('BLS:', JSON.stringify(res.valores));
if (PRUEBA) {
  const solo = Object.fromEntries(Object.entries(res.valores).filter(([k]) => SERIES[k]));
  await entrega(solo);
  // compara los índices del BLS con FRED (mismos datos, otra fuente) para confirmar los códigos
  const FRED = { CUSR0000SA0: 'CPIAUCSL', CUSR0000SA0L1E: 'CPILFESL', CUUR0000SA0: 'CPIAUCNS', CUUR0000SA0L1E: 'CPILFENS', CES0000000001: 'PAYEMS', LNS14000000: 'UNRATE', CES0500000003: 'CES0500000003', WPSFD4: 'PPIFIS', WPSFD49104: 'PPIFES' };
  if (process.env.FRED_API_KEY && indiceUltimo) {
    for (const [bls, fred] of Object.entries(FRED)) {
      try {
        const j = await (await fetch(`https://api.stlouisfed.org/fred/series/observations?series_id=${fred}&api_key=${process.env.FRED_API_KEY}&file_type=json&sort_order=desc&limit=3`)).json();
        const f = (j.observations || []).filter((o) => o.value !== '.').map((o) => o.date.slice(0, 7) + '=' + o.value);
        const b = Object.entries(indiceUltimo[bls] || {}).sort().reverse().slice(0, 3).map(([k, v]) => k + '=' + v);
        log('COMPARA', bls, 'BLS', b.join(' '), '| FRED', fred, f.join(' '));
      } catch (e) { log('COMPARA', bls, 'error FRED', String(e)); }
    }
  }
  // candidatos extra (solo diagnóstico): PRUEBA_SERIES=cod1,cod2 -> imprime sus últimos valores
  if (process.env.PRUEBA_SERIES) {
    const y = Number(hoy.slice(0, 4));
    const j = await (await fetch(BLS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seriesid: process.env.PRUEBA_SERIES.split(','), startyear: String(y - 1), endyear: String(y), registrationkey: KEY, catalog: true }) })).json();
    for (const se of (j.Results && j.Results.series) || []) log('CANDIDATA', se.seriesID, (se.catalog && se.catalog.series_title) || '', se.data.slice(0, 3).map((d) => d.year + d.period + '=' + d.value).join(' '));
  }
  process.exit(0);
}
process.exit(Object.keys(entregados).length ? 0 : 1);
