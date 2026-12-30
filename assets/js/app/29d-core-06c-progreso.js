// Modulo "core-06c-progreso": la parte LIVIANA de Rango / Racha / Cicatrices de Batalla, la que
// va en TODAS las paginas: leer los datos reales, la tarjeta del menu lateral, el marco de la foto
// y detectar subidas de rango/cicatrices nuevas. La pagina "Tu Rango" (/herramientas/progreso,
// seccion .tool-section[data-category="progreso"] de index.html) se pinta con
// assets/js/progreso.js, que carga solo al abrirla (skcEnsureProgresoJs) - pedido de Juan.
// Rangos = tiburones que crecen (Tigre -> Martillo -> Mako -> Toro -> Gran Blanco -> Ballena ->
// Megalodon); los IDs internos (cria...alfa) los usa user_exchange_volume y el robot
// scripts/update_bitunix_volume.py. "Insignias" se llama "Cicatrices de Batalla" (Juan).
//
// De donde sale cada dato (nada inventado):
// - Rango y progreso: user_exchange_volume. MES VENCIDO (Juan, dic-2026): current_rank = el tiburon
//   que se TIENE este mes (lo que se opero el mes anterior); live_rank = lo que da lo operado este
//   mes (= el tiburon del mes que viene); rank_source 'bienvenida' = primer mes, sube en vivo.
//   El volumen nunca se acumula: cada mes empieza en cero.
//   Dueño y probador (SKCAcceso.esProbador, assets/js/acceso.js) = Megalodon, igual que loadRankStatus.
// - Racha: filas 'daily_visit' del ledger de Sharkoins (user_colmillos_events) + 'streak_shield'.
// - Cicatrices: conteos de filas del ledger + trade_journal_trades (Bitacora).
// Ver docs/rangos-tiburones-cicatrices.md.

const SKC_RANKS = [ // 7 niveles desde dic-2026 (Juan). 'gran_blanco' y 'ballena' son los IDs nuevos.
  { id: 'cria',        short: 'Tigre',       name: 'Tiburón Tigre',       min: 0,      need: '1ª operación del mes', fact: 'Rayado y curioso: come casi de todo. Así empieza todo tiburón de la manada.' },
  { id: 'explorador',  short: 'Martillo',    name: 'Tiburón Martillo',    min: 10000,  need: '$10.000 de volumen',  fact: 'Su cabeza en forma de martillo le deja ver casi 360°: ya detectas oportunidades.' },
  { id: 'cazador',     short: 'Mako',        name: 'Tiburón Mako',        min: 50000,  need: '$50.000 de volumen',  fact: 'El tiburón más rápido del océano: pasa de 0 a 70 km/h en segundos.' },
  { id: 'depredador',  short: 'Toro',        name: 'Tiburón Toro',        min: 150000, need: '$150.000 de volumen', fact: 'Macizo y agresivo: no le teme a nada, ni al agua dulce.' },
  { id: 'gran_blanco', short: 'Gran Blanco', name: 'Gran Tiburón Blanco', min: 300000, need: '$300.000 de volumen', fact: 'El depredador más famoso del océano. Pocos llegan hasta aquí.' },
  { id: 'ballena',     short: 'Ballena',     name: 'Tiburón Ballena',     min: 400000, need: '$400.000 de volumen', fact: 'El pez más grande que existe hoy: un gigante que se mueve con calma.' },
  { id: 'alfa',        short: 'Megalodón',   name: 'Megalodón',           min: 500000, need: '$500.000 de volumen', fact: 'El tiburón más grande que ha existido. La cima de la manada.' },
];
const SKC_SHIELD_COST = 150;
const SKC_REF_LINK = 'https://www.bitunix.com/es-es/register?vipCode=SKLL20';

// ilustraciones de los 7 tiburones (assets/img/rangos/<id>.webp: fondo transparente, mirando a la
// derecha, 900x487). Los dibujos de lineas de la Fase 1 se quitaron: ya hay imagen para todos.
const SKC_RANK_IMG = Object.fromEntries(['cria', 'explorador', 'cazador', 'depredador', 'gran_blanco', 'ballena', 'alfa']
  .map((id, i) => [i, `/assets/img/rangos/${id}.webp`])); // las 7 (originales de Juan en assets/img/rangos/originales/)
// los tiburones nadan (assets/js/nado.js): se llama cada vez que aparece una imagen de rango. Se carga cuando la pagina ya esta lista
// y, si el equipo no puede, se queda la imagen quieta. raiz = donde buscar (La Guarida 3D vive en su propio shadow DOM)
let skcNadoCola = null;
function skcPideNado(raiz){
  if(skcNadoCola){ skcNadoCola.add(raiz || document); return; }
  const cola = skcNadoCola = new Set([raiz || document]);
  const va = () => { skcNadoCola = null;
    const busca = () => cola.forEach(r => window.skcNado.busca(r));
    if(window.skcNado) busca();
    else if([...cola].some(r => r.querySelector('img[src*="/assets/img/rangos/"]'))) loadScriptOnce('/assets/js/nado.js?v=f853bfc3').then(busca).catch(() => {}); };
  if(window.skcNado || document.readyState === 'complete') setTimeout(va, 50);
  else window.addEventListener('load', () => setTimeout(va, 700), { once: true });
}
function skcSharkSVG(idx){
  skcPideNado();
  return `<img class="skc-shark-img" src="${SKC_RANK_IMG[idx] || SKC_RANK_IMG[0]}" alt="" width="900" height="487" loading="lazy" decoding="async" draggable="false">`;
}
const SKC_SCARS = [
  { id: 'fiel',      name: 'Fiel a la Manada',   icon: 'calendar', metric: 'visits',     tiers: [7, 30, 100, 200], unit: 'días de visita',   how: 'Entra a la plataforma (cada día distinto cuenta).' },
  { id: 'racha',     name: 'Racha Imparable',    icon: 'flame',    metric: 'bestStreak', tiers: [3, 7, 30, 60],   unit: 'días seguidos',    how: 'Entra varios días seguidos sin fallar.' },
  { id: 'cerebro',   name: 'Cerebro de Tiburón', icon: 'bulb',     metric: 'trivia',     tiers: [1, 10, 50, 100],  unit: 'trivias acertadas', how: 'Acierta la trivia diaria de Sharkoins.' },
  { id: 'coleccion', name: 'Coleccionista',      icon: 'bag',      metric: 'purchases',  tiers: [1, 5, 15, 40],   unit: 'compras',          how: 'Compra en la tienda de Sharkoins.' },
  // Fase 3: Bitacora de trading (trade_journal_trades; la Bitacora vive en La Guarida)
  { id: 'disparo',   name: 'Primer Disparo',     icon: 'target',   metric: 'journal',    tiers: [1, 25, 100, 500], unit: 'operaciones',      how: 'Registra operaciones cerradas en tu Bitácora de trading.' },
  { id: 'ganadora',  name: 'Mano Ganadora',      icon: 'trophy',   metric: 'wins',       tiers: [1, 10, 50, 250],  unit: 'ganadas',          how: 'Cierra operaciones en ganancia en tu Bitácora.' },
  // Constancia con el mes vencido: meses en que tuvo tiburon (user_exchange_volume_history propio,
  // ver scripts/sql/rank_veterano.sql). No tienen que ser seguidos.
  { id: 'veterano',  name: 'Tiburón Veterano',   icon: 'hourglass', metric: 'months',    tiers: [3, 6, 12, 24],   unit: 'meses con tiburón', how: 'Ten tiburón varios meses (opera cada mes en Bitunix).' },
  // dic-2026 (Juan: "que duren muchos meses o hasta un año en lograr"): cicatrices de LARGO plazo.
  // Las reglas estan repetidas en scripts/sql/create_rank_leaderboard.sql (clasificacion mundial).
  { id: 'leyenda',   name: 'Leyenda del Arrecife', icon: 'crown',  metric: 'visits',     tiers: [150, 250, 365, 730], unit: 'días de visita', how: 'Entra a la plataforma durante casi todo un año.' },
  { id: 'hierro',    name: 'Racha de Hierro',    icon: 'shield',   metric: 'bestStreak', tiers: [60, 120, 365, 500], unit: 'días seguidos',    how: 'Una racha larguísima: hasta un año entero sin fallar un día.' },
  { id: 'perfecto',  name: 'Mes Perfecto',       icon: 'calcheck', metric: 'perfectMonths', tiers: [1, 3, 6, 12], unit: 'meses completos', how: 'Entra TODOS los días de un mes (los salvavidas cuentan).' },
  { id: 'raices',    name: 'Raíces Profundas',   icon: 'roots',    metric: 'age',        tiers: [3, 6, 12, 24],     unit: 'meses en la manada', how: 'Sigue en la manada: cuenta desde el día en que creaste tu cuenta.' },
  { id: 'dominio',   name: 'Dominio del Océano', icon: 'wave',     metric: 'bigMonths',  tiers: [1, 3, 6, 12],      unit: 'meses Gran Blanco+', how: 'Cierra meses siendo Gran Blanco, Ballena o Megalodón.' },
  { id: 'oraculo',   name: 'Oráculo de la Manada', icon: 'eye',    metric: 'trivia',     tiers: [100, 180, 365, 730], unit: 'trivias acertadas', how: 'Acierta la trivia diaria durante meses.' },
  { id: 'perfil',    name: 'Identidad Propia',   icon: 'user',     metric: 'profile',    tiers: [1],          unit: '',                 how: 'Completa tu perfil.' },
  { id: 'telegram',  name: 'Radio de la Manada', icon: 'send',     metric: 'telegram',   tiers: [1],          unit: '',                 how: 'Conecta tu Telegram.' },
  { id: 'bitunix',   name: 'Aguas Profundas',    icon: 'anchor',   metric: 'bitunix',    tiers: [1],          unit: '',                 how: 'Conecta tu cuenta de Bitunix.' },
];
// dic-2026 (Juan: "para las más difíciles una categoría tipo rubí o diamante"): 4º nivel Diamante,
// mucho mas dificil que Oro (mas o menos el doble). Tambien en scripts/sql/create_rank_leaderboard.sql.
const SKC_TIER_NAMES = ['Bronce', 'Plata', 'Oro', 'Diamante'];
const SKC_SCAR_MAX = SKC_SCARS.reduce((n, s) => n + s.tiers.length, 0);
function skcScarLevel(scar, m){ const v = m[scar.metric] || 0; return scar.tiers.filter(t => v >= t).length; }

/* ---- fechas (todo en UTC, igual que todayKeyUTC/period_key del ledger) ---- */
const SKC_DAY = 86400000;
const skcKeyMs = k => Date.parse(k + 'T00:00:00Z');
const skcMsKey = ms => new Date(ms).toISOString().slice(0, 10);
function skcStreaks(daySet){
  // daySet: Set de 'YYYY-MM-DD' (visitas + salvavidas). Hoy cuenta siempre (entrar ES la visita).
  const set = new Set(daySet); const today = todayKeyUTC(); set.add(today);
  let current = 0;
  for(let t = skcKeyMs(today); set.has(skcMsKey(t)); t -= SKC_DAY) current++;
  let best = 0, run = 0, prev = null;
  [...set].sort().forEach(k => { const ms = skcKeyMs(k); run = (prev !== null && ms - prev === SKC_DAY) ? run + 1 : 1; prev = ms; if(run > best) best = run; });
  return { current, best };
}

/* ---- lee TODO lo necesario de Supabase (una sola vez por llamada, en paralelo) ---- */
let skcProgressCache = null;
async function skcFetchProgress(){
  if(!currentUser || typeof sbClient === 'undefined') return null;
  const uid = currentUser.id;
  const countOf = q => q.then(({ count, error }) => error ? 0 : (count || 0));
  const base = () => sbClient.from('user_colmillos_events').select('id', { count: 'exact', head: true }).eq('user_id', uid);
  const keys = type => sbClient.from('user_colmillos_events').select('period_key').eq('user_id', uid).eq('event_type', type)
    .order('period_key', { ascending: false }).limit(1000);
  const [visits, shields, volRes, conn, months, visitsTotal, profile, telegram, bitunix, trivia, purchases, journal, wins] = await Promise.all([
    keys('daily_visit'), keys('streak_shield'),
    sbClient.from('user_exchange_volume').select('month,month_volume_usd,trade_count,current_rank,live_rank,rank_source').eq('user_id', uid).maybeSingle()
      .then(r => r.error ? sbClient.from('user_exchange_volume').select('month,month_volume_usd,trade_count,current_rank').eq('user_id', uid).maybeSingle() : r),
    sbClient.from('user_exchange_connections').select('status,uid').eq('user_id', uid).eq('exchange', 'bitunix').maybeSingle(),
    sbClient.from('user_exchange_volume_history').select('month,current_rank').eq('user_id', uid).limit(500),
    countOf(base().eq('event_type', 'daily_visit')),
    countOf(base().eq('event_type', 'profile_completed')),
    countOf(base().eq('event_type', 'telegram_connected')),
    countOf(base().eq('event_type', 'bitunix_connected')),
    countOf(base().eq('event_type', 'trivia_correct')),
    countOf(base().like('event_type', 'purchase_%').neq('event_type', 'purchase_raffle_ticket')),
    countOf(sbClient.from('trade_journal_trades').select('id', { count: 'exact', head: true }).eq('user_id', uid).eq('status', 'closed')),
    countOf(sbClient.from('trade_journal_trades').select('id', { count: 'exact', head: true }).eq('user_id', uid).eq('status', 'closed').gt('pnl', 0)),
  ]);
  if(currentUser?.id !== uid) return null; // cerro sesion / cambio de cuenta mientras se leia

  const visitDays = new Set((visits.data || []).map(r => r.period_key));
  const shieldDays = new Set((shields.data || []).map(r => r.period_key));
  const allDays = new Set([...visitDays, ...shieldDays]);
  const streak = skcStreaks(allDays);

  const month = todayKeyUTC().slice(0, 7);
  const c = conn.data || null;
  const isAlfaFixed = SKCAcceso.esProbador(uid); // el dueño y el probador
  const idxOf = id => SKC_RANKS.findIndex(r => r.id === id);
  const row = volRes.data || null;
  let rankIdx = -1, liveIdx = -1, volume = 0, trades = 0, welcome = !row;
  if(isAlfaFixed){
    rankIdx = liveIdx = SKC_RANKS.length - 1; welcome = false;
    // el dueño/probadores son Megalodon fijo, pero su volumen del mes igual se muestra (resumen)
    if(row && row.month === month){ volume = Number(row.month_volume_usd || 0); trades = row.trade_count || 0; }
  }
  else if(row && row.month === month){
    volume = Number(row.month_volume_usd || 0); trades = row.trade_count || 0;
    rankIdx = idxOf(row.current_rank);
    liveIdx = row.live_rank ? idxOf(row.live_rank) : rankIdx; // sin la columna nueva: regla vieja
    welcome = !row.rank_source || row.rank_source === 'bienvenida';
  } else if(row){
    // primer rato del dia 1: el robot (cada hora) todavia no recalculo el mes nuevo. El tiburon
    // de este mes es el que se gano el mes pasado (su live_rank); volumen de este mes = 0. Una fila mas vieja ya no cuenta.
    rankIdx = SKCAcceso.nivelDeFila(row);
    welcome = false;
  }

  // salvavidas: solo si AYER falta y ANTEAYER esta (la racha se corto por exactamente un dia)
  const todayMs = skcKeyMs(todayKeyUTC());
  const yesterday = skcMsKey(todayMs - SKC_DAY), before = skcMsKey(todayMs - 2 * SKC_DAY);
  let shieldOffer = null;
  if(!allDays.has(yesterday) && allDays.has(before)){
    let lost = 0; for(let t = todayMs - 2 * SKC_DAY; allDays.has(skcMsKey(t)); t -= SKC_DAY) lost++;
    shieldOffer = { day: yesterday, lost };
  }

  // historial de meses (mes vencido): con tiburon (Veterano) y Gran Blanco o mas (Dominio del Oceano)
  const hist = (months && months.data) || [];
  const BIG = ['gran_blanco', 'ballena', 'alfa'];
  // meses completos (pasados) con TODOS sus dias visitados o tapados con salvavidas (Mes Perfecto)
  const perDay = {};
  allDays.forEach(k => { const m = k.slice(0, 7); perDay[m] = (perDay[m] || 0) + 1; });
  const perfectMonths = Object.entries(perDay).filter(([m, n]) => m < month &&
    n >= new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate()).length;
  // meses desde que creo la cuenta (Raices Profundas)
  const created = Date.parse(currentUser.created_at || '') || Date.now();
  const age = Math.max(0, Math.floor((Date.now() - created) / (30.44 * SKC_DAY)));
  const metrics = {
    visits: Math.max(visitsTotal, visitDays.size), bestStreak: streak.best, trivia, purchases, journal, wins,
    months: hist.filter(h => h.current_rank && h.current_rank !== 'sin_rango').length,
    bigMonths: hist.filter(h => BIG.includes(h.current_rank)).length, perfectMonths, age,
    profile, telegram, bitunix: bitunix || (c && c.status === 'connected' ? 1 : 0),
  };
  const scarsEarned = SKC_SCARS.reduce((n, s) => n + skcScarLevel(s, metrics), 0);
  // temporadas del mazo de cartas: un mazo por mes con el tiburon que TUVO ese mes (historial;
  // el dueño/probadores siempre Megalodon). El mes actual se agrega aparte (rankIdx).
  const seasons = hist.filter(h => h.month && h.month < month && h.current_rank && h.current_rank !== 'sin_rango')
    .map(h => ({ month: h.month, rank: isAlfaFixed ? SKC_RANKS.length - 1 : idxOf(h.current_rank) })).filter(x => x.rank >= 0);
  skcProgressCache = {
    sinDato: !!volRes.error, seasons, uid, month, rankIdx, liveIdx, welcome, volume, trades, isAlfaFixed, conn: c, visitDays, shieldDays, streak, shieldOffer,
    metrics, scarsEarned,
  };
  return skcProgressCache;
}

const SKC_MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function skcNextMonthName(){ return SKC_MONTHS[(new Date().getUTCMonth() + 1) % 12]; }

function skcDaysLeftInMonth(){
  const now = new Date();
  const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1);
  return Math.max(1, Math.ceil((end - now.getTime()) / SKC_DAY));
}
const skcFmtUsd = n => '$' + Math.round(n).toLocaleString('es-CO');

// texto + porcentaje de la barra "progreso al siguiente rango" (lo usan la tarjeta y la ventana)
// Mes vencido: la barra mide lo operado ESTE mes contra el tiburon del MES QUE VIENE. Si todavia no
// alcanza para mantener el que tiene, la meta es mantenerlo; si ya lo mantiene, la meta es el siguiente.
// En el mes de bienvenida el tiburon sube en vivo, asi que la meta es el siguiente de una vez.
function skcRankProgress(p){
  const last = SKC_RANKS.length - 1;
  if(p.isAlfaFixed) return { pct: 100, label: 'Rango máximo', almost: false };
  if(!p.conn) return { pct: 0, label: 'Conecta Bitunix para empezar a crecer', almost: false, needConnect: true };
  if(p.conn.status !== 'connected') return { pct: 0, label: 'Tu conexión con Bitunix está en revisión', almost: false };
  const mes = skcNextMonthName();
  const live = p.liveIdx ?? p.rankIdx;
  if(live === last) return { pct: 100, label: p.welcome ? 'Rango máximo: ¡eres Megalodón!' : `Megalodón asegurado para ${mes}`, almost: false };
  if(live < 0 && p.welcome) return { pct: 0, label: 'Tu 1ª operación te da Tiburón Tigre', almost: false, next: SKC_RANKS[0] };
  const keep = !p.welcome && p.rankIdx > live;
  const target = SKC_RANKS[keep ? p.rankIdx : live + 1];
  const base = live >= 0 ? SKC_RANKS[live].min : 0;
  const pct = target.min > base ? Math.max(0, Math.min(100, (p.volume - base) / (target.min - base) * 100)) : 0;
  const falta = target.min > 0 ? `Te faltan ${skcFmtUsd(target.min - p.volume)}` : 'Haz 1 operación';
  const label = p.welcome ? `${falta} para ${target.short}`
    : keep ? `${falta} para seguir siendo ${target.short} en ${mes}`
    : `${falta} para ser ${target.short} en ${mes}`;
  return { pct, label, almost: pct >= 75, next: target, keep };
}

/* ===================== tarjeta del menu lateral ===================== */
async function loadSidebarIdentityStats(){
  const rankEl = document.getElementById('sbIdRank');
  if(!rankEl || !currentUser) return;
  const p = await skcFetchProgress();
  if(!p) return;
  rankEl.innerHTML = p.rankIdx >= 0
    ? `<span class="skc-rank-mini">${skcSharkSVG(p.rankIdx)}</span>${SKC_RANKS[p.rankIdx].short}`
    : 'Sin rango';
  const streakEl = document.getElementById('sbIdStreak');
  if(streakEl){
    streakEl.textContent = p.streak.current === 1 ? '🔥 1 día' : `🔥 ${p.streak.current} días`;
    streakEl.title = `Mejor racha: ${p.streak.best} día${p.streak.best === 1 ? '' : 's'}`;
  }
  const prog = skcRankProgress(p);
  const progLabel = document.getElementById('sbIdProgressLabel');
  const progFill = document.getElementById('sbIdProgressFill');
  if(progLabel) progLabel.textContent = prog.label;
  if(progFill) progFill.style.width = prog.pct.toFixed(1) + '%';
  const badgesEl = document.getElementById('sbIdBadges');
  if(badgesEl) badgesEl.textContent = `${p.scarsEarned} / ${SKC_SCAR_MAX}`;
  skcApplyRankFrame(p.rankIdx, p.sinDato);
  skcCheckCelebrations(p);
  if(skcProgressPageVisible() && typeof skcRenderProgress === 'function') skcRenderProgress(p);
}

/* ---- Fase 3: marco de la foto segun el rango (foto del menu lateral + boton de cuenta de arriba).
   -1 = sin rango / sin sesion: quita el marco. Colores en app.css ([data-skc-rank]). ---- */
function skcApplyRankFrame(idx, sinDato){
  if(currentUser) skcGuaridaCandados(sinDato ? undefined : idx); else if(window.skcAuthDone) skcGuaridaCandados(); // sin dato (fallo la lectura) no se cierra nada
  ['sbIdentityAvatar', 'accountMiniBtn'].forEach(id => {
    const el = document.getElementById(id);
    if(!el) return;
    if(idx >= 0){ el.dataset.skcRank = String(idx); el.title = 'Marco de ' + SKC_RANKS[idx].name; }
    else { delete el.dataset.skcRank; el.removeAttribute('title'); }
  });
}

/* ---- evolucion (subio de rango) y cicatriz nueva: se comparan con lo ultimo que se vio en ESTE
   navegador (localStorage). La primera vez solo se guarda, sin festejar, para no lanzar la
   animacion a todo el mundo el dia que esto sale al aire. ---- */
function skcCheckCelebrations(p){
  try{
    // sin el mes en la llave: con mes vencido el tiburon sube justo el dia 1 (y eso SI se festeja)
    const rk = `skc_rank_seen2_${p.uid}`;
    const prevRank = localStorage.getItem(rk);
    localStorage.setItem(rk, String(p.rankIdx));
    if(prevRank !== null && p.rankIdx > Number(prevRank) && p.rankIdx >= 0){
      const from = Number(prevRank);
      skcEnsureProgresoJs().then(() => skcShowRankUp(from, p.rankIdx)).catch(() => {});
      return;
    }
    const sk = `skc_scars_seen_${p.uid}`;
    const now = SKC_SCARS.map(s => s.id + ':' + skcScarLevel(s, p.metrics));
    const prevScars = localStorage.getItem(sk);
    localStorage.setItem(sk, now.join(','));
    if(prevScars !== null){
      const before = Object.fromEntries(prevScars.split(',').map(x => x.split(':')).map(([id, l]) => [id, Number(l)]));
      const fresh = SKC_SCARS.find(s => skcScarLevel(s, p.metrics) > (before[s.id] || 0));
      if(fresh) skcToast(`Nueva cicatriz de batalla: ${fresh.name}` + (fresh.tiers.length > 1 ? ` (${SKC_TIER_NAMES[skcScarLevel(fresh, p.metrics) - 1]})` : ''));
    }
  }catch(e){ /* sin localStorage (modo privado estricto): sin festejos, nada mas */ }
}

function skcToast(text){
  const t = document.createElement('div');
  t.className = 'skc-toast';
  t.innerHTML = `<span class="skc-toast-scar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 4l5 16M11 3l5 16M16 4l4 12"/></svg></span><span></span>`;
  t.lastChild.textContent = text;
  t.addEventListener('click', () => { t.remove(); skcOpenProgress(); });
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 4800);
  setTimeout(() => t.remove(), 5400);
}

/* ===================== pagina "Tu Rango" (/herramientas/progreso) ===================== */
function skcEnsureProgresoJs(){ return loadScriptOnce('/assets/js/progreso.js?v=148142db'); } // ?v= lo pone build_pages.py
function skcProgressPageVisible(){ const el = document.getElementById('skcProgressPage'); return !!(el && el.offsetParent); }
// "Tu Rango" del menu, la tarjeta de identidad, el aviso de cicatriz y "Ver mi progreso" de la
// animacion llegan aqui: abrir la categoria 'progreso' (en una pagina que no la trae, eso es una
// carga real hacia /herramientas/progreso - ver showCategoryDetail/skcPageHas)
function skcOpenProgress(){
  document.getElementById('sidebar')?.classList.remove('mobile-open');
  document.getElementById('sbBackdrop')?.classList.remove('show');
  showCategoryDetail('progreso');
}
// la llama showCategoryDetail('progreso') (01-core-01-base.js) cada vez que se muestra la pagina
function skcShowProgressPage(){
  const box = document.getElementById('skcProgressPage');
  if(!box) return;
  if(!box.dataset.painted) box.innerHTML = '<p class="skc-prog-loading">Cargando tu progreso…</p>';
  skcPreguntaAviso();
  skcEnsureProgresoJs().then(() => {
    if(!currentUser){
      // entrada directa por la URL: la sesion llega un instante despues - no mostrar "bloqueado"
      // a alguien que si inicio sesion
      if(!window.skcAuthDone && window.skcAuthReady){ window.skcAuthReady.then(skcShowProgressPage); return; }
      skcRenderProgress(skcGuestProgress());
      return;
    }
    if(skcProgressCache && skcProgressCache.uid === currentUser.id) skcRenderProgress(skcProgressCache);
    skcFetchProgress().then(p => { if(p) skcRenderProgress(p); });
  }).catch(() => { box.innerHTML = '<p class="skc-prog-loading">No se pudo cargar. Revisa tu conexión y vuelve a intentar.</p>'; });
}
// al cerrar sesion con la pagina abierta: volver a la vista bloqueada (lo llama renderAuthState)
function skcRefreshProgressPage(){ if(skcProgressPageVisible()) skcShowProgressPage(); }

/* ===================== permiso para los avisos por Telegram (22-dic-2026) =====================
   Juan: conectar Telegram NO es permiso para escribirle a la gente. Se pregunta una vez, con una ventanita, al entrar a Tu Rango o a
   La Guarida (skcAvisoVentana, en progreso.js; solo por los avisos que falte contestar), y se cambia cuando se quiera con los
   interruptores (data-aviso="racha" / "tiburon": en Tu Rango y en la ventana de Telegram). La respuesta vive en la cuenta
   (user_metadata.aviso_*: true / false; sin ella = no ha contestado = no se le escribe) y la leen los robots con permiso_de_aviso()
   (scripts/telegram_notify.py). Cerrar sin contestar = se vuelve a preguntar en 30 dias. */
const SKC_AVISOS = {
  racha:   { t: 'Avísame si mi racha se va a cortar', si: 'Te escribo por Telegram, máximo una vez al día.' },
  tiburon: { t: 'Avísame cuando suba o baje mi tiburón', si: 'Te escribo por Telegram solo cuando cambia.' },
  // dic-2026: se pregunta DENTRO de Grafico Pro, al marcar "Telegram" en una alerta (aparte = no entra en la ventanita de aqui);
  // el interruptor sale solo si ya contesto. Lo vigila un servidor (workers/grafico): al cambiarlo hay que decirselo
  alertas: { t: 'Avísame cuando se cumplan mis alertas de Gráfico Pro', si: 'Te escribo por Telegram solo por las alertas que marques.', aparte: true, guardado: () => skcGraficoCuenta('/telegram') },
};
/* le avisa al servidor de Grafico Pro que cambio algo de la cuenta: el permiso o el Telegram (/telegram), o que se borra todo (/borrar) */
async function skcGraficoCuenta(ruta){
  const { data } = await sbClient.auth.getSession(), tok = data && data.session && data.session.access_token; if(!tok) return false;
  const r = await skcFetch('https://skillcash-grafico.juanchodigital86.workers.dev' + ruta, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: '{}' }, 12000);
  return r.ok;
}
const SKC_AVISO_LUEGO = 'skc-aviso-racha-luego';
function skcAvisoEstado(k){ const v = currentUser && (currentUser.user_metadata || {})['aviso_' + k]; return v === true || v === false ? v : null; }
const skcAvisosFaltan = () => Object.keys(SKC_AVISOS).filter(k => !SKC_AVISOS[k].aparte && skcAvisoEstado(k) === null);
async function skcAvisoGuarda(resp){ // { racha: true, tiburon: false }: solo lo que se contesto
  const d = {}, f = new Date().toISOString();
  Object.keys(resp).forEach(k => { d['aviso_' + k] = !!resp[k]; d['aviso_' + k + '_fecha'] = f; });
  const { data, error } = await sbClient.auth.updateUser({ data: d });
  if(error || !data || !data.user) throw error || new Error('sin respuesta');
  if(currentUser && currentUser.id === data.user.id) currentUser = data.user;
  skcAvisoPinta();
  for(const k of Object.keys(resp)) if(SKC_AVISOS[k]?.guardado && !await SKC_AVISOS[k].guardado().catch(() => false)){
    // el servidor que manda el aviso no se entero: se deja como estaba, para que el interruptor no diga una cosa y pase otra
    const v = await sbClient.auth.updateUser({ data: { ['aviso_' + k]: !resp[k] } }); if(v.data && v.data.user) currentUser = v.data.user; skcAvisoPinta(); throw new Error('el servidor no contestó');
  }
}
const skcAvisoConTelegram = () => !!document.getElementById('openTelegramPillBtn')?.classList.contains('connected');
function skcAvisoPinta(){ // los interruptores: todo elemento con data-aviso
  document.querySelectorAll('[data-aviso]').forEach(el => {
    const a = SKC_AVISOS[el.dataset.aviso]; if(!a) return;
    const on = skcAvisoEstado(el.dataset.aviso) === true;
    const nota = !on ? 'Apagado: no te escribo.' : skcAvisoConTelegram() ? a.si
      : 'Falta un paso: <button type="button" class="skc-aviso-link" data-aviso-conectar>conecta tu Telegram</button>';
    const html = `<div><b>${a.t}</b><span>${nota}</span></div><button type="button" class="skc-sw" role="switch" aria-checked="${on}" aria-label="${a.t}"></button>`;
    el.hidden = !currentUser || (!!a.aparte && skcAvisoEstado(el.dataset.aviso) === null);
    if(el.dataset.v !== html){ el.dataset.v = html; el.innerHTML = html; }
  });
}
document.addEventListener('click', async e => {
  if(!e.target.closest) return;
  if(e.target.closest('[data-aviso-conectar]')){ openTelegramModal(); return; }
  const sw = e.target.closest('.skc-sw'), k = sw && sw.closest('[data-aviso]')?.dataset.aviso;
  if(!k || !currentUser || sw.disabled) return;
  const si = sw.getAttribute('aria-checked') !== 'true';
  sw.disabled = true;
  try{ await skcAvisoGuarda({ [k]: si }); if(si && !skcAvisoConTelegram()) openTelegramModal(); }
  catch(err){ showWipToast('No se pudo guardar. Revisa tu conexión e intenta otra vez.'); }
  sw.disabled = false;
});
let skcAvisoReloj = 0;
function skcPreguntaAviso(){ // la llaman Tu Rango y La Guarida cada vez que se muestran; solo pregunta si hace falta y nada mas esta abierto
  clearTimeout(skcAvisoReloj);
  let n = 0;
  const aqui = () => categoryDetailView.style.display === 'block' && ['progreso', 'rangos'].includes(categoryDetailView.dataset.activeCategory);
  const falta = () => {
    let t = 0; try{ t = Number(localStorage.getItem(SKC_AVISO_LUEGO)) || 0; }catch(e){}
    return skcAvisosFaltan().length > 0 && Date.now() - t > 30 * SKC_DAY;
  };
  const ocupado = () => !currentUser || document.hidden || (document.documentElement.classList.contains('g3d-on') && !(window.__g3d && window.__g3d())) ||
    !!document.querySelector('.modal-overlay.open:not(.inline-mode), .skc-evo, .share-card-overlay, .gv-pregunta, #toolDetailSlot .tool-detail-card, .sidebar.mobile-open');
  const mira = async () => {
    if(!aqui() || (window.skcAuthDone && !currentUser) || (currentUser && !falta())) return;
    if(ocupado()){ if(++n < 25) skcAvisoReloj = setTimeout(mira, 1000); return; }
    try{
      // pudo contestar en otro aparato: se mira lo guardado en la cuenta antes de preguntar. Sin conexion no se pregunta
      const uid = currentUser.id, { data, error } = await sbClient.auth.getUser();
      if(error || !data || !data.user || !currentUser || currentUser.id !== uid || data.user.id !== uid) return;
      currentUser = data.user; skcAvisoPinta();
      if(!falta()) return;
      await skcEnsureProgresoJs();
      if(aqui() && currentUser && !ocupado()) skcAvisoVentana();
    }catch(e){ /* otro dia sera */ }
  };
  skcAvisoReloj = setTimeout(mira, 1400);
}

(function skcWireProgress(){
  const card = document.getElementById('sbIdentityUser');
  if(card){
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', 'Ver mi progreso');
    card.addEventListener('click', skcOpenProgress);
    card.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); skcOpenProgress(); } });
  }
  document.querySelectorAll('#rankRuler .rank-step').forEach(step => {
    const i = SKC_RANKS.findIndex(r => r.id === step.dataset.rank);
    const dot = step.querySelector('.rank-step-dot');
    if(i >= 0 && dot) dot.innerHTML = skcSharkSVG(i);
    // las herramientas de cada franja salen de las tarjetas de ese tiburon: un solo lugar para nombrarlas
    const lista = step.querySelector('.rank-step-tools');
    if(lista) lista.replaceChildren(...[...document.querySelectorAll('.gz[data-rango="' + step.dataset.rank + '"] .guarida-tool h3')].map(h => Object.assign(document.createElement('li'), { textContent: h.textContent })));
    if(lista && !lista.children.length) lista.append(Object.assign(document.createElement('li'), { textContent: 'Muy pronto', className: 'rk-pronto' }));
  });
})();

/* la lupita del Historial de pruebas (Juan, 23-dic-2026): cada palabra escrita tiene que estar en la tarjeta, sin importar tildes ni mayusculas */
(function skcWireHistorial(){
  const inp = document.getElementById('histBusca'), lista = document.getElementById('histLista'), nada = document.getElementById('histNada');
  if(!inp || !lista) return;
  const plano = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const filtra = () => {
    const pal = plano(inp.value).split(/\s+/).filter(Boolean); let n = 0;
    lista.querySelectorAll('.guarida-tool').forEach(t => {
      const txt = plano([...t.querySelectorAll('h3, .tool-card-sub, p')].map(e => e.textContent).join(' ')), va = pal.every(w => txt.includes(w));
      t.hidden = !va; if(va) n++;
    });
    nada.hidden = n > 0; nada.textContent = n ? '' : 'No hay ninguna prueba con «' + inp.value.trim() + '».';
  };
  inp.addEventListener('input', filtra);
  inp.addEventListener('keydown', e => { if(e.key === 'Escape'){ e.stopPropagation(); inp.value = ''; filtra(); inp.blur(); } });
})();

/* ===================== candados de La Guarida simple (Juan, 23-dic-2026; abierta al publico el 30-dic-2026) =====================
   "Si no tienes el nivel, un vidrio encima o un candado, igual que se pueda leer lo que es cada cosa". Que tiburon abre cada una y que dias esta abierta para todos
   sale de assets/js/acceso.js; aqui solo se pinta. El dueño y el probador son siempre Megalodon: para ver lo que ve la gente tienen "Ver como". */
let skcGuaridaNivel = null, skcGuaridaComo = null; // el tiburon de la persona (null = aun no se sabe) y lo que esta mirando con "Ver como": { n, sinGratis }
let skcGuaridaReloj = 0;
function skcGuaridaCandados(idx){
  const caja = document.getElementById('guaridaTodas'), A = SKCAcceso;
  if(!caja) return;
  const id = A.usuario(), jefe = A.esProbador(id), como = caja.parentNode.querySelector('.gd-como');
  if(idx !== undefined){ skcGuaridaNivel = idx; if(id && !jefe) A.recuerda(id, idx); }
  if(como){ como.hidden = !jefe; if(!jefe) skcGuaridaComo = null; }
  const c = skcGuaridaComo, mio = c ? c.n : !id ? -1 : jefe ? A.TODO : skcGuaridaNivel, ahora = Date.now(), t = c && c.sinGratis ? Date.UTC(2027, 0, 20) : ahora; // el 20 de enero no es dia gratis
  caja.querySelectorAll('.guarida-lista').forEach(x => {
    // sin sesion se pinta como la veria alguien sin tiburon: al tocarla le pide entrar
    const r = mio === null ? { ok: true } : A.puede(x.dataset.tool, mio, c || !id ? 'nadie' : id, t), sub = x.querySelector('.g-hasta');
    x.classList.toggle('g-cerrada', !r.ok);
    sub.hidden = !r.gratis; sub.textContent = r.gratis ? 'Gratis hasta el ' + A.ultimo(r.gratis) : '';
  });
  // el aviso de arriba: que esta abierto hoy y cuando se cierra (o cuando vuelve a abrir)
  const av = document.getElementById('guaridaAviso'), g = A.gratis(t);
  if(av){
    const lista = [...caja.querySelectorAll('.gz[data-rango] .guarida-lista')].filter(x => A.TABLA[x.dataset.tool].n <= A.MES).map(x => A.TABLA[x.dataset.tool].t), dicho = lista.slice(0, -1).join(', ') + ' y ' + lista[lista.length - 1];
    const dia1 = A.dia(A.proxima(t)).replace(/^1 /, '1 al ' + A.DIAS + ' '), entrar = id ? '' : ' Solo necesitas tu cuenta, y crearla es gratis.';
    const [h, txt] = g && g.n === A.TODO ? ['Todo abierto hasta el ' + A.ultimo(g), 'Regalo de fin de año: puedes usar todas las herramientas hasta las 12 de la noche del ' + A.ultimo(g) + ' (hora de Colombia).' + entrar + ' Después, cada una se abre con su tiburón.']
      : g ? ['Días abiertos: hasta el ' + A.ultimo(g), dicho + ' están abiertas para todos hasta las 12 de la noche del ' + A.ultimo(g) + ' (hora de Colombia).' + entrar + ' Pasa los primeros ' + A.DIAS + ' días de cada mes.']
      : ['Próximos días abiertos: del ' + dia1, 'Los primeros ' + A.DIAS + ' días de cada mes, ' + dicho + ' se abren para todos. El resto del mes, cada herramienta se abre con su tiburón.'];
    av.hidden = false; av.classList.toggle('g-aviso-hoy', !!g);
    av.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (g ? '<rect x="5" y="11" width="14" height="9" rx="2.4"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7"/>' : '<rect x="4" y="5.5" width="16" height="14.5" rx="2.4"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>') +
      '</svg><div><b></b><p></p></div>' + (id ? '' : '<a class="a-btn" href="/login/?next=%2Fherramientas%2Frangos">Entrar o crear mi cuenta</a>');
    av.querySelector('b').textContent = h; av.querySelector('p').textContent = txt;
  }
  // si la pagina queda abierta, se cierra (o se abre) sola a la hora exacta
  clearTimeout(skcGuaridaReloj); const cuando = (A.gratis(ahora) || { hasta: A.proxima(ahora) }).hasta - ahora; if(cuando < 2e9) skcGuaridaReloj = setTimeout(() => { skcGuaridaCandados(); const g = window.__g3d && window.__g3d(); if(g && g.estado().vivo) g.refresca(); }, cuando + 1500);
}
document.addEventListener('visibilitychange', () => { if(!document.hidden) skcGuaridaCandados(); });
(function skcWireGuarida(){
  const caja = document.getElementById('guaridaTodas');
  if(!caja) return;
  const candado = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.4"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  caja.querySelectorAll('.guarida-lista').forEach(t => {
    const n = SKCAcceso.TABLA[t.dataset.tool].n, cab = t.querySelector('.tool-card-head'), btn = t.querySelector('.tool-card-btn');
    // la etiqueta debajo del nombre dice de que tiburon es y con cuanto volumen del mes se abre
    const tag = cab.querySelector('.tool-card-tag') || cab.appendChild(document.createElement('div'));
    tag.className = 'tool-card-tag'; tag.textContent = n < 0 ? 'GRATIS' : (SKC_RANKS[n].name.replace(/^(Gran )?Tiburón /, '$1') + ' · ' + SKCAcceso.monto(n)).toUpperCase();
    cab.insertAdjacentHTML('afterend', '<div class="tool-card-sub g-hasta" hidden></div>');
    if(n < 0) return;
    t.insertAdjacentHTML('beforeend', '<span class="g-vidrio" aria-hidden="true"><i>' + candado + '</i></span>');
    if(btn) btn.insertAdjacentHTML('beforeend', '<span class="g-cerr">Bloqueada</span>');
  });
  // la ultima tarjeta (para Juan, el Laboratorio) cierra la caja: ocupa lo que sobra de la ultima fila (toda, si no sobra nada). Asi nunca queda un hueco al sumar una herramienta
  const todas = caja.querySelectorAll('.guarida-tool'), lab = todas[todas.length - 1], n = todas.length - 2; // sin ella ni Grafico Pro, que va solo arriba
  let ancho = 0;
  if(lab && window.ResizeObserver) new ResizeObserver(() => {
    if(!caja.offsetWidth || caja.offsetWidth === ancho) return;
    ancho = caja.offsetWidth; lab.style.gridColumn = '1/-1'; // primero a todo el ancho: si no, sus columnas de mas tambien se cuentan
    const c = getComputedStyle(caja).gridTemplateColumns.split(' ').length;
    if(n % c) lab.style.gridColumn = 'span ' + (c - n % c);
  }).observe(caja);
  // tocar una cerrada no la abre: dice como se consigue. En la 3D no aplica: ella tiene sus propios candados
  caja.addEventListener('click', e => {
    const t = e.target.closest('.g-cerrada');
    if(!t || document.documentElement.classList.contains('g3d-on') || e.target.closest('.fav-star')) return;
    e.preventDefault(); e.stopPropagation();
    showWipToast(SKCAcceso.corto(t.dataset.tool, 'rango'));
  }, true);
  const como = document.getElementById('guaridaComo');
  if(como){
    como.innerHTML = '<option value="">Mi tiburón</option><option value="hoy">La gente, hoy (sin tiburón)</option><optgroup label="Sin los días gratis"><option value="-1">Sin tiburón</option>' + SKC_RANKS.map((r, i) => '<option value="' + i + '">' + r.name + '</option>').join('') + '</optgroup>';
    como.addEventListener('change', () => { skcGuaridaComo = como.value === '' ? null : como.value === 'hoy' ? { n: -1 } : { n: Number(como.value), sinGratis: true }; skcGuaridaCandados(); });
  }
  skcGuaridaNivel = SKCAcceso.memoria(SKCAcceso.usuario()); // lo ultimo que se supo de esta persona, para pintar de una
  skcGuaridaCandados();
})();
