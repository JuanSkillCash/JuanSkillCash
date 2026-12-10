// Robot del IPC (10-dic-2026). Lo lanza el Worker del calendario (skillcash-calendario) a las
// 8:20 de Nueva York los días de IPC (ver CRON_ROBOT_IPC en workers/economic-calendar/worker.js).
// Espera a la hora del dato, le pregunta al BLS cada 3 s y, apenas el BLS publica el mes nuevo,
// se lo entrega al Worker (POST /bls-ipc). El BLS desde Cloudflare casi nunca contesta (límite por
// segundo por IP compartida); desde los servidores de GitHub sí.
// Variables: BLS_API_KEY (secreto del repo, la misma que en Cloudflare), PRUEBA=si para probar
// sin esperar ni guardar (trae el último mes publicado y el Worker solo confirma que lo recibió).
const WORKER = 'https://skillcash-calendario.juanchodigital86.workers.dev';
const BLS_URL = 'https://api.bls.gov/publicAPI/v2/timeseries/data/';
const SERIES = {
  'cpi m/m': { serie: 'CUSR0000SA0', meses: 1 },
  'core cpi m/m': { serie: 'CUSR0000SA0L1E', meses: 1 },
  'cpi y/y': { serie: 'CUUR0000SA0', meses: 12 },
  'core cpi y/y': { serie: 'CUUR0000SA0L1E', meses: 12 },
};
const KEY = process.env.BLS_API_KEY || '';
const PRUEBA = process.env.PRUEBA === 'si';
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const fechaNY = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const mesClave = (y, m) => { while (m < 1) { m += 12; y--; } return y + '-' + String(m).padStart(2, '0'); };

if (!KEY) { console.log('::error::Falta el secreto BLS_API_KEY en GitHub (Settings → Secrets and variables → Actions).'); process.exit(1); }

const hoy = fechaNY(new Date());
let horaDato = null;
for (let i = 0; i < 3 && !horaDato; i++) {
  try {
    const r = await fetch(WORKER + '/robot-ipc-estado');
    horaDato = (await r.json()).ipcHoy;
  } catch (e) { log('no pude leer el calendario:', String(e)); await dormir(3000); }
}
if (!horaDato && !PRUEBA) { log('Hoy (' + hoy + ') no hay IPC de EE.UU. en el calendario. Nada que hacer.'); process.exit(0); }

const [y, m] = hoy.split('-').map(Number);
const mesEsperado = PRUEBA ? null : mesClave(y, m - 1);
log(PRUEBA ? 'MODO PRUEBA' : 'IPC hoy a las ' + horaDato + ', esperando el mes ' + mesEsperado);

async function consultaBls() {
  const r = await fetch(BLS_URL, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ seriesid: Object.values(SERIES).map((s) => s.serie), startyear: String(y - 2), endyear: String(y), registrationkey: KEY }),
  });
  const txt = await r.text();
  let data; try { data = JSON.parse(txt); } catch (_) { return { error: r.status + ' ' + txt.slice(0, 120) }; }
  if (data.status !== 'REQUEST_SUCCEEDED') return { error: data.status + ' ' + JSON.stringify(data.message).slice(0, 200) };
  const idx = {};
  for (const se of data.Results.series) {
    idx[se.seriesID] = {};
    for (const d of se.data) if (/^M(0[1-9]|1[0-2])$/.test(d.period)) idx[se.seriesID][d.year + '-' + d.period.slice(1)] = Number(d.value);
  }
  // mes a usar: el esperado, o en prueba el más nuevo que tengan las 4 series
  let mes = mesEsperado;
  if (!mes) {
    const comunes = Object.values(SERIES).map((s) => Object.keys(idx[s.serie] || {}));
    mes = comunes[0].filter((k) => comunes.every((c) => c.includes(k))).sort().pop();
  }
  const valores = {};
  for (const [ev, s] of Object.entries(SERIES)) {
    const [yy, mm] = mes.split('-').map(Number);
    const a = (idx[s.serie] || {})[mes], b = (idx[s.serie] || {})[mesClave(yy, mm - s.meses)];
    if (!Number.isFinite(a) || !Number.isFinite(b)) return { esperando: true };
    valores[ev] = Math.round((a / b - 1) * 1000) / 10;
  }
  return { mes, valores };
}

if (!PRUEBA) {
  const espera = Date.parse(horaDato) - Date.now() - 2000;
  if (espera > 0) { log('durmiendo ' + Math.round(espera / 1000) + ' s hasta la hora del dato'); await dormir(espera); }
}
const limite = Date.now() + (PRUEBA ? 60000 : 45 * 60000);
let res = null;
while (Date.now() < limite) {
  try { res = await consultaBls(); } catch (e) { res = { error: String(e) }; }
  if (res.valores) break;
  log(res.error ? 'BLS: ' + res.error : 'BLS todavía sin el mes ' + mesEsperado);
  await dormir(3000);
}
if (!res || !res.valores) { console.log('::error::El BLS no publicó el dato a tiempo.'); process.exit(1); }
log('BLS publicó', res.mes, JSON.stringify(res.valores));

for (let i = 0; i < 5; i++) {
  try {
    const r = await fetch(WORKER + '/bls-ipc' + (PRUEBA ? '?prueba=1' : ''), {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Clave': KEY },
      body: JSON.stringify({ dia: hoy, mes: res.mes, valores: res.valores }),
    });
    const t = await r.text();
    log('Worker respondió', r.status, t);
    if (r.ok) process.exit(0);
  } catch (e) { log('error entregando al Worker:', String(e)); }
  await dormir(2000);
}
console.log('::error::No pude entregar el dato al Worker.');
process.exit(1);
