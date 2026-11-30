// Cloudflare Worker: dispara a la hora exacta los workflows de GitHub Actions que antes
// dependian del "schedule" nativo de GitHub (que en este repo llega atrasado VARIAS HORAS bajo
// carga) o de una tarea programada de Claude (que gastaba tokens en cada despertada, 30-nov-2026).
//
// Como funciona:
//   - En Cloudflare hay UN SOLO Cron Trigger, que corre cada minuto ("* * * * *"). Se hace asi
//     porque el plan gratis de Cloudflare solo permite unos pocos Cron Triggers por cuenta, y
//     aqui hacen falta ~20 horarios distintos.
//   - En cada minuto, el Worker revisa la tabla SCHEDULE de abajo y dispara (workflow_dispatch,
//     igual que darle "Run workflow" a mano en la pestana Actions) los workflows cuyo horario
//     coincide con ese minuto. La mayoria de minutos no coincide nada y el Worker no hace nada.
//   - Cada workflow CONSERVA su "schedule" nativo de GitHub como respaldo a proposito: todos sus
//     scripts son seguros si corren de mas (upsert sobre la misma fila, o anti-duplicado propio,
//     revisado uno por uno el 30-nov-2026). Ademas casi todos tienen "concurrency" en su .yml.
//
// Formato de cada horario: el mismo de cron, "minuto hora dia-del-mes mes dia-de-semana".
// Se aceptan: numero, asterisco, asterisco/N (cada N), rango a-b y listas con coma.
// Dia de semana: 0 = domingo, 1 = lunes ... 6 = sabado.
// tz: 'UTC' por defecto. Para los datos macro de EEUU se usa la hora de Nueva York directamente,
// asi Cloudflare ajusta solo el cambio EST/EDT (ya no hace falta programar las dos horas UTC).
//
// Necesita los secretos GITHUB_TOKEN (PAT fine-grained, Actions: Read and write, solo este repo)
// y TEST_KEY (para las pruebas manuales por URL) - ver README.md de esta carpeta.

const OWNER = 'JuanSkillCash';
const REPO = 'JuanSkillCash';

const SCHEDULE = [
  // cada 30 min - calendario economico
  { cron: '*/30 * * * *', workflow: 'update-economic-calendar-ff.yml', alias: 'calendario' },
  // cada 30 min - historial de noticias + alertas de noticias cripto en Telegram
  { cron: '*/30 * * * *', workflow: 'update-news-archive.yml', alias: 'noticias' },
  // 13:00 UTC = 8:00am Colombia - boletin cripto en Telegram
  { cron: '0 13 * * *', workflow: 'post-crypto-bulletin-telegram-daily.yml', alias: 'boletin' },
  // cada 15 min - radar Gate (deslistados + nuevos listados)
  { cron: '*/15 * * * *', workflow: 'update-gate-frequent.yml', alias: 'gate' },
  // cada hora en el minuto 20 - rango de manada Bitunix
  { cron: '20 * * * *', workflow: 'update-bitunix-rank.yml', alias: 'bitunix' },
  // cada hora en punto - Miedo y Codicia CMC en vivo
  { cron: '0 * * * *', workflow: 'update-cmc-fng-latest.yml', alias: 'cmc' },
  // cada hora en punto - radar de deslistados
  { cron: '0 * * * *', workflow: 'update-exchange-delistings.yml', alias: 'deslistados' },
  // cada hora en el minuto 15 - radar de nuevos listados
  { cron: '15 * * * *', workflow: 'update-new-listings.yml', alias: 'listados' },
  // 00:30 UTC - historicos diarios (la vela diaria de TradingView ya cerro)
  { cron: '30 0 * * *', workflow: 'update-cryptocap-daily.yml', alias: 'diario' },
  // 04:59 UTC = 11:59pm Colombia - Bitacora via Partner API (pedido explicito de Juan)
  { cron: '59 4 * * *', workflow: 'sync-journal-partner-daily.yml', alias: 'bitacora' },
  // Datos macro de EEUU, lunes a viernes, hora de Nueva York (ver update-macro-realtime.yml):
  // 8:50 CPI/empleo/PIB, 10:20 ISM PMI, 13:20 M2, 13:40 RRP, 14:20 FOMC, 16:20 TGA,
  // 16:50 balance Fed, 18:00 curva del Tesoro
  { cron: '50 8 * * 1-5', tz: 'America/New_York', workflow: 'update-macro-realtime.yml', alias: 'macro' },
  { cron: '20 10 * * 1-5', tz: 'America/New_York', workflow: 'update-macro-realtime.yml' },
  { cron: '20,40 13 * * 1-5', tz: 'America/New_York', workflow: 'update-macro-realtime.yml' },
  { cron: '20 14 * * 1-5', tz: 'America/New_York', workflow: 'update-macro-realtime.yml' },
  { cron: '20,50 16 * * 1-5', tz: 'America/New_York', workflow: 'update-macro-realtime.yml' },
  { cron: '0 18 * * 1-5', tz: 'America/New_York', workflow: 'update-macro-realtime.yml' },
  // lunes 00:10 UTC - premios del ranking semanal del minijuego (anti-duplicado por periodo)
  { cron: '10 0 * * 1', workflow: 'award-colm-leaderboard-weekly.yml', alias: 'premio-semanal' },
  // dia 1 de cada mes 00:15 UTC - premios del ranking mensual (anti-duplicado por periodo)
  { cron: '15 0 1 * *', workflow: 'award-colm-leaderboard-monthly.yml', alias: 'premio-mensual' },
];

// --- coincidencia de horarios -------------------------------------------------------------

function fieldMatches(field, value) {
  return field.split(',').some((part) => {
    let [range, step] = part.split('/');
    step = step ? parseInt(step, 10) : 1;
    let lo, hi;
    if (range === '*') { lo = 0; hi = 59; }
    else if (range.includes('-')) { [lo, hi] = range.split('-').map((n) => parseInt(n, 10)); }
    else { lo = hi = parseInt(range, 10); }
    if (value < lo || value > hi) return false;
    return (value - lo) % step === 0;
  });
}

const WEEKDAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

// Parte la fecha en minuto/hora/dia/mes/dia-de-semana en la zona horaria pedida.
function partsInZone(date, tz) {
  if (tz === 'UTC') {
    return { minute: date.getUTCMinutes(), hour: date.getUTCHours(), day: date.getUTCDate(),
      month: date.getUTCMonth() + 1, weekday: date.getUTCDay() };
  }
  const p = {};
  for (const { type, value } of new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', weekday: 'short', year: 'numeric', month: 'numeric',
    day: 'numeric', hour: 'numeric', minute: 'numeric',
  }).formatToParts(date)) p[type] = value;
  return { minute: +p.minute, hour: +p.hour % 24, day: +p.day, month: +p.month, weekday: WEEKDAYS[p.weekday] };
}

function cronMatches(cron, date, tz = 'UTC') {
  const [mi, h, dom, mon, dow] = cron.trim().split(/\s+/);
  const t = partsInZone(date, tz);
  return fieldMatches(mi, t.minute) && fieldMatches(h, t.hour) && fieldMatches(dom, t.day)
    && fieldMatches(mon, t.month) && fieldMatches(dow, t.weekday);
}

// Workflows que tocan en ese minuto (sin repetir, por si dos lineas coinciden a la vez).
function dueWorkflows(date) {
  const due = new Set();
  for (const s of SCHEDULE) if (cronMatches(s.cron, date, s.tz || 'UTC')) due.add(s.workflow);
  return [...due];
}

// --- disparo en GitHub ---------------------------------------------------------------------

async function dispatchWorkflow(workflowFile, token) {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${workflowFile}/dispatches`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'skillcash-cron-dispatcher',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ref: 'main' }),
    });
    return { workflowFile, status: res.status, ok: res.status === 204 };
  } catch (e) {
    return { workflowFile, status: 0, ok: false, error: String(e) };
  }
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj, null, 2), { status, headers: { 'Content-Type': 'application/json' } });
}

export default {
  async scheduled(event, env, ctx) {
    // scheduledTime = el minuto en que DEBIA correr (no la hora real), asi un retraso de unos
    // segundos de Cloudflare nunca hace que se salte un horario.
    const date = new Date(event.scheduledTime);
    const due = dueWorkflows(date);
    if (!due.length) return;
    const results = await Promise.all(due.map((w) => dispatchWorkflow(w, env.GITHUB_TOKEN)));
    console.log(JSON.stringify({ at: date.toISOString(), results }));
  },

  // Pruebas manuales por URL (todas requieren ?key=<TEST_KEY>):
  //   ?workflow=calendario        dispara ese workflow ya (alias de la tabla o nombre del .yml)
  //   ?lista=1                    muestra la tabla de horarios y los alias disponibles
  //   ?simular=2026-12-01T13:50Z  dice que workflows tocarian en ese minuto, SIN dispararlos
  async fetch(request, env, ctx) {
    const u = new URL(request.url);
    if (!env.TEST_KEY || u.searchParams.get('key') !== env.TEST_KEY) {
      return new Response('No autorizado', { status: 401 });
    }
    if (u.searchParams.has('lista')) return json(SCHEDULE);
    const sim = u.searchParams.get('simular');
    if (sim) {
      const d = new Date(sim);
      if (isNaN(d)) return json({ error: 'fecha invalida' }, 400);
      return json({ at: d.toISOString(), workflows: dueWorkflows(d) });
    }
    const which = u.searchParams.get('workflow') || 'calendario';
    const entry = SCHEDULE.find((s) => s.alias === which || s.workflow === which);
    if (!entry) return json({ error: 'workflow desconocido', disponibles: SCHEDULE.filter((s) => s.alias).map((s) => s.alias) }, 400);
    return json(await dispatchWorkflow(entry.workflow, env.GITHUB_TOKEN));
  },
};
