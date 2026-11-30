// Cloudflare Worker: reemplaza las tareas que esta sesión de Claude disparaba a mano cada
// 30 minutos (calendario económico) y una vez al día (boletín cripto), porque el "schedule"
// nativo de GitHub Actions en este repo llega atrasado varias horas. Un Cron Trigger de
// Cloudflare SÍ dispara puntual, y no gasta tokens de la conversación de Claude en cada
// disparo (antes, cada despertada de la tarea programada consumía un turno completo de esa
// sesión, con todo el contexto cargado - de ahí salía el consumo alto que notó Juan,
// 30-nov-2026).
//
// Qué hace: en cada "tick" del Cron Trigger, llama al endpoint de GitHub que dispara un
// workflow_dispatch - el mismo efecto que darle "Run workflow" a mano en la pestaña Actions
// de GitHub. No necesita binding de Workers AI ni nada más que el secreto GITHUB_TOKEN
// (ver README.md de esta carpeta para los pasos de configuración, uno por uno).
//
// Dos Cron Triggers distintos llegan a esta misma función - event.cron dice cuál fue:
//   cada 30 min (ver CRON_TO_WORKFLOW abajo)  -> update-economic-calendar-ff.yml
//   una vez al dia, 13:00 UTC = 8:00am Colombia (sin horario de verano)
//     -> post-crypto-bulletin-telegram-daily.yml

const OWNER = 'JuanSkillCash';
const REPO = 'JuanSkillCash';

const CRON_TO_WORKFLOW = {
  '*/30 * * * *': 'update-economic-calendar-ff.yml',
  '0 13 * * *': 'post-crypto-bulletin-telegram-daily.yml',
};

async function dispatchWorkflow(workflowFile, token) {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${workflowFile}/dispatches`;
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
}

export default {
  async scheduled(event, env, ctx) {
    const workflowFile = CRON_TO_WORKFLOW[event.cron];
    if (!workflowFile) return;
    const result = await dispatchWorkflow(workflowFile, env.GITHUB_TOKEN);
    console.log(JSON.stringify(result));
  },

  // GET manual a la URL del Worker: sirve para probarlo a mano sin esperar al cron
  // (?workflow=calendario o ?workflow=boletin). Requiere ?key=<lo que pongas en TEST_KEY>
  // para que no cualquiera en internet pueda disparar tus workflows con solo visitar la URL.
  async fetch(request, env, ctx) {
    const u = new URL(request.url);
    const key = u.searchParams.get('key');
    if (!env.TEST_KEY || key !== env.TEST_KEY) {
      return new Response('No autorizado', { status: 401 });
    }
    const which = u.searchParams.get('workflow');
    const workflowFile = which === 'boletin'
      ? 'post-crypto-bulletin-telegram-daily.yml'
      : 'update-economic-calendar-ff.yml';
    const result = await dispatchWorkflow(workflowFile, env.GITHUB_TOKEN);
    return new Response(JSON.stringify(result), { headers: { 'Content-Type': 'application/json' } });
  },
};
