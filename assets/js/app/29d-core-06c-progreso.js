// Modulo "core-06c-progreso": Rango / Racha / Cicatrices de Batalla con datos REALES + la
// ventana "Mi Progreso" (se abre tocando la tarjeta de identidad del menu lateral).
// Pedido de Juan (dic-2026): los rangos son tiburones que van creciendo (como en un juego donde
// tu tiburon come y crece) - Tigre chiquito -> Martillo -> Mako -> Toro -> Gran Blanco -> Ballena ->
// Megalodon. Los IDs internos (cria/explorador/cazador/depredador/alfa) NO cambian: los usa la
// tabla user_exchange_volume y el robot scripts/update_bitunix_volume.py; solo cambia lo visible.
// "Insignias" pasa a llamarse "Cicatrices de Batalla" (nombre que eligio Juan).
//
// De donde sale cada dato (nada inventado):
// - Rango y progreso: user_exchange_volume (volumen del MES EN CURSO, se reinicia el dia 1).
//   Dueño y probadores de TESTER_BITUNIX_UIDS = Megalodon, igual que loadRankStatus.
// - Racha: filas 'daily_visit' del ledger de Sharkoins (user_colmillos_events) + 'streak_shield'
//   (salvavidas comprado con Sharkoins para tapar UN dia perdido).
// - Cicatrices: conteos de filas que ya existen en ese ledger (trivia, minijuego, compras...).
//
// Fase 1 (esto): tiburones dibujados en lineas (SVG, toman el color del tema). Fase 2: cambiar
// skcSharkSVG por ilustraciones pintadas (ver docs/rangos-tiburones-cicatrices.md).
// Todo el DOM de la ventana se arma desde aqui (no vive en index.html) para que exista en
// TODAS las paginas propias sin tocar BUNDLES.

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

/* ---- los 5 tiburones en lineas (mismo estilo que los iconos del sitio: stroke=currentColor).
   Todos miran a la derecha; cada especie con su rasgo: rayas (tigre), cabeza de martillo,
   mako delgado de hocico largo, toro macizo, contrasombra (blanco), mandibula abierta
   con dientes (megalodon). ---- */
// Fase 2: ilustraciones pintadas (assets/img/rangos/<id>.webp, fondo transparente, mirando a la
// derecha, proporcion 122:66 igual que los SVG). Un rango con imagen la usa; sin imagen, el SVG.
const SKC_RANK_IMG = Object.fromEntries(['cria', 'explorador', 'cazador', 'depredador', 'gran_blanco', 'ballena', 'alfa']
  .map((id, i) => [i, `/assets/img/rangos/${id}.webp`])); // las 7 (originales de Juan en assets/img/rangos/originales/)
function skcSharkSVG(idx, extraAttrs){
  if(SKC_RANK_IMG[idx]) return `<img class="skc-shark-img" src="${SKC_RANK_IMG[idx]}" alt="" width="900" height="487" loading="lazy" decoding="async" draggable="false">`;
  return skcSharkLines(idx, extraAttrs);
}
function skcSharkLines(idx, extraAttrs){
  const base = 'M20 30C35 18 70 14 98 22C106 24 112 27 114 31C110 35 100 38 88 39C66 42 38 40 20 32Z';
  const tail = '<path d="M21 30 5 13 12 31 6 47 22 33"/>';
  const fin = '<path d="M78 38 69 52 89 39"/>';
  const gills = '<path d="M88 26v8M91.5 25.5v8.5M95 25.5v8"/>';
  let body = '';
  if(idx === 0){ // tigre
    body = `<path d="${base}"/>${tail}<path d="M57 18 64 4 73 18"/>${fin}${gills}` +
      '<path d="M36 22l3 7M45 19.5l3 7.5M54 18.5l2.5 7M66 18.5l2.5 7M76 19.5l2 6"/>' +
      '<circle cx="104" cy="27.5" r="1.4" fill="currentColor"/><path d="M106 34q-5 2-9 1"/>';
  } else if(idx === 1){ // martillo
    body = '<path d="M20 30C35 19 68 16 96 23C100 24 103 26 104 28L104 33C100 36 94 38 86 39C64 42 38 40 20 32Z"/>' +
      tail + '<path d="M56 19 63 1 72 19"/>' + fin + '<path d="M86 26v8M89.5 25.5v8.5"/>' +
      '<path d="M104 28 104 14Q108 12 112 14L112 46Q108 48 104 46L104 33"/>' +
      '<circle cx="108" cy="16.5" r="1.3" fill="currentColor"/><circle cx="108" cy="43.5" r="1.3" fill="currentColor"/>';
  } else if(idx === 2){ // mako: delgado, hocico largo en punta, cola de media luna
    body = '<path d="M22 30C38 20 70 17 96 23C106 25 113 28 118 31C112 34 102 37 90 38C68 41 40 39 22 32Z"/>' +
      '<path d="M23 30 7 11Q12 24 13 31Q12 38 7 50L24 33"/><path d="M58 19 64 5 72 19"/><path d="M80 37 72 50 90 38"/>' +
      '<path d="M88 26v8M91.5 25.5v8.5M95 25.5v8"/>' +
      '<circle cx="106" cy="27.5" r="1.7" fill="currentColor"/><path d="M110 34q-6 2-11 1"/>';
  } else if(idx === 3){ // toro: macizo, hocico corto y ancho
    body = '<path d="M18 30C30 14 80 12 102 22C110 26 113 31 109 35C98 43 50 45 18 34Z"/>' +
      '<path d="M19 30 4 14 11 32 5 47 20 34"/><path d="M55 16 62 1 72 16"/>' +
      '<path d="M78 40 68 54 90 40"/><path d="M86 25v10M89.5 24.5v10.5M93 25v9"/>' +
      '<circle cx="102" cy="26.5" r="1.2" fill="currentColor"/><path d="M107 34q-5 2-10 1"/>';
  } else if(idx === 4){ // gran blanco
    body = `<path d="${base}"/>${tail}<path d="M55 18 64 0 75 19"/>${fin}${gills}` +
      '<path d="M112 32C92 35 55 37 24 32" stroke-dasharray="3 3"/>' +
      '<circle cx="104" cy="27.5" r="1.5" fill="currentColor"/><path d="M107 34q-6 2.5-11 1.5"/>';
  } else if(idx === 5){ // ballena: enorme, cabeza ancha y plana, boca al frente, manchas
    body = '<path d="M16 30C30 14 84 12 106 21C113 24 116 28 116 31C116 34 112 37 104 39C80 45 40 44 16 34Z"/>' +
      '<path d="M17 30 2 10 9 31 3 50 18 34"/><path d="M52 15 60 3 68 15"/><path d="M76 40 66 54 90 41"/>' +
      '<path d="M116 31H105"/><path d="M30 25C55 21 80 21 100 24M32 35C55 38 80 38 98 36"/>' +
      '<g fill="currentColor" stroke="none"><circle cx="40" cy="22" r="1"/><circle cx="50" cy="20" r="1"/><circle cx="60" cy="19.5" r="1"/><circle cx="72" cy="19.5" r="1"/><circle cx="84" cy="20" r="1"/><circle cx="45" cy="29" r="1"/><circle cx="58" cy="28.5" r="1"/><circle cx="70" cy="28.5" r="1"/><circle cx="82" cy="29" r="1"/></g>' +
      '<circle cx="104" cy="26" r="1.2" fill="currentColor"/>';
  } else { // megalodon
    body = '<path d="M16 30C32 15 70 11 98 20C106 22 112 25 116 29L104 31 114 37C106 41 98 42 86 42C62 45 34 42 16 33Z"/>' +
      '<path d="M17 30 0 9 9 31 2 51 18 34"/><path d="M53 17 63-3 75 17"/><path d="M78 41 66 57 90 42"/>' +
      '<path d="M86 25v10M89.5 24v11M93 24v11"/><path d="M104 31 106.5 33.5 108 31.5 110 35 111.5 33"/>' +
      '<circle cx="104" cy="25" r="1.6" fill="currentColor"/>';
  }
  return `<svg viewBox="-2 -6 122 66" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extraAttrs || ''}>${body}</svg>`;
}

/* ---- Cicatrices de Batalla: cada una con 1 o 3 niveles (bronce/plata/oro). ---- */
const SKC_SCAR_ICONS = {
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  flame: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1.5 1 2 2 2 3 1-2 1-5 1-7z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  pad: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="16" cy="11.5" r="1"/><circle cx="18" cy="14" r="1"/>',
  bag: '<path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/>',
  anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 12H2a10 10 0 0 0 20 0h-3"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M17 6h3v1a3 3 0 0 1-3 3M7 6H4v1a3 3 0 0 0 3 3"/>',
};
const SKC_SCARS = [
  { id: 'fiel',      name: 'Fiel a la Manada',   icon: 'calendar', metric: 'visits',     tiers: [7, 30, 100], unit: 'días de visita',   how: 'Entra a la plataforma (cada día distinto cuenta).' },
  { id: 'racha',     name: 'Racha Imparable',    icon: 'flame',    metric: 'bestStreak', tiers: [3, 7, 30],   unit: 'días seguidos',    how: 'Entra varios días seguidos sin fallar.' },
  { id: 'cerebro',   name: 'Cerebro de Tiburón', icon: 'bulb',     metric: 'trivia',     tiers: [1, 10, 50],  unit: 'trivias acertadas', how: 'Acierta la trivia diaria de Sharkoins.' },
  { id: 'arcade',    name: 'Cazador Arcade',     icon: 'pad',      metric: 'minigame',   tiers: [1, 10, 30],  unit: 'días +1.500 pts',  how: 'Pasa 1.500 puntos en el minijuego (una vez por día).' },
  { id: 'coleccion', name: 'Coleccionista',      icon: 'bag',      metric: 'purchases',  tiers: [1, 5, 15],   unit: 'compras',          how: 'Compra en la tienda de Sharkoins.' },
  // Fase 3: Bitacora de trading (trade_journal_trades; la Bitacora vive en La Guarida)
  { id: 'disparo',   name: 'Primer Disparo',     icon: 'target',   metric: 'journal',    tiers: [1, 25, 100], unit: 'operaciones',      how: 'Registra operaciones cerradas en tu Bitácora de trading.' },
  { id: 'ganadora',  name: 'Mano Ganadora',      icon: 'trophy',   metric: 'wins',       tiers: [1, 10, 50],  unit: 'ganadas',          how: 'Cierra operaciones en ganancia en tu Bitácora.' },
  { id: 'perfil',    name: 'Identidad Propia',   icon: 'user',     metric: 'profile',    tiers: [1],          unit: '',                 how: 'Completa tu perfil.' },
  { id: 'telegram',  name: 'Radio de la Manada', icon: 'send',     metric: 'telegram',   tiers: [1],          unit: '',                 how: 'Conecta tu Telegram.' },
  { id: 'bitunix',   name: 'Aguas Profundas',    icon: 'anchor',   metric: 'bitunix',    tiers: [1],          unit: '',                 how: 'Conecta tu cuenta de Bitunix.' },
];
const SKC_TIER_NAMES = ['Bronce', 'Plata', 'Oro'];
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
  const [visits, shields, volRes, conn, visitsTotal, profile, telegram, bitunix, trivia, minigame, purchases, journal, wins] = await Promise.all([
    keys('daily_visit'), keys('streak_shield'),
    sbClient.from('user_exchange_volume').select('month,month_volume_usd,trade_count,current_rank').eq('user_id', uid).maybeSingle(),
    sbClient.from('user_exchange_connections').select('status,uid').eq('user_id', uid).eq('exchange', 'bitunix').maybeSingle(),
    countOf(base().eq('event_type', 'daily_visit')),
    countOf(base().eq('event_type', 'profile_completed')),
    countOf(base().eq('event_type', 'telegram_connected')),
    countOf(base().eq('event_type', 'bitunix_connected')),
    countOf(base().eq('event_type', 'trivia_correct')),
    countOf(base().eq('event_type', 'minigame_played')),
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
  const isAlfaFixed = uid === OWNER_USER_ID || !!(c && TESTER_BITUNIX_UIDS.includes(c.uid));
  const vol = volRes.data && volRes.data.month === month ? volRes.data : null;
  let rankIdx = -1, volume = 0, trades = 0;
  if(isAlfaFixed) rankIdx = SKC_RANKS.length - 1;
  else if(vol){
    volume = Number(vol.month_volume_usd || 0); trades = vol.trade_count || 0;
    rankIdx = SKC_RANKS.findIndex(r => r.id === vol.current_rank);
  }

  // salvavidas: solo si AYER falta y ANTEAYER esta (la racha se corto por exactamente un dia)
  const todayMs = skcKeyMs(todayKeyUTC());
  const yesterday = skcMsKey(todayMs - SKC_DAY), before = skcMsKey(todayMs - 2 * SKC_DAY);
  let shieldOffer = null;
  if(!allDays.has(yesterday) && allDays.has(before)){
    let lost = 0; for(let t = todayMs - 2 * SKC_DAY; allDays.has(skcMsKey(t)); t -= SKC_DAY) lost++;
    shieldOffer = { day: yesterday, lost };
  }

  const metrics = {
    visits: Math.max(visitsTotal, visitDays.size), bestStreak: streak.best, trivia, minigame, purchases, journal, wins,
    profile, telegram, bitunix: bitunix || (c && c.status === 'connected' ? 1 : 0),
  };
  const scarsEarned = SKC_SCARS.reduce((n, s) => n + skcScarLevel(s, metrics), 0);
  skcProgressCache = {
    uid, month, rankIdx, volume, trades, isAlfaFixed, conn: c, visitDays, shieldDays, streak, shieldOffer,
    metrics, scarsEarned,
  };
  return skcProgressCache;
}

function skcDaysLeftInMonth(){
  const now = new Date();
  const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1);
  return Math.max(1, Math.ceil((end - now.getTime()) / SKC_DAY));
}
const skcFmtUsd = n => '$' + Math.round(n).toLocaleString('es-CO');

// texto + porcentaje de la barra "progreso al siguiente rango" (lo usan la tarjeta y la ventana)
function skcRankProgress(p){
  const last = SKC_RANKS.length - 1;
  if(p.rankIdx === last) return { pct: 100, label: 'Rango máximo este mes', almost: false };
  if(!p.conn) return { pct: 0, label: 'Conecta Bitunix para empezar a crecer', almost: false, needConnect: true };
  if(p.conn.status !== 'connected') return { pct: 0, label: 'Tu conexión con Bitunix está en revisión', almost: false };
  if(p.rankIdx < 0) return { pct: 0, label: 'Tu 1ª operación del mes te da Tiburón Tigre', almost: false };
  const cur = SKC_RANKS[p.rankIdx], next = SKC_RANKS[p.rankIdx + 1];
  const pct = Math.max(0, Math.min(100, (p.volume - cur.min) / (next.min - cur.min) * 100));
  return { pct, label: `Te faltan ${skcFmtUsd(next.min - p.volume)} para ${next.short}`, almost: pct >= 75, next };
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
  skcApplyRankFrame(p.rankIdx);
  skcCheckCelebrations(p);
  if(document.getElementById('skcProgressOverlay')) skcRenderProgress(p);
}

/* ---- Fase 3: marco de la foto segun el rango (foto del menu lateral + boton de cuenta de arriba).
   -1 = sin rango / sin sesion: quita el marco. Colores en app.css ([data-skc-rank]). ---- */
function skcApplyRankFrame(idx){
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
    const rk = `skc_rank_seen_${p.uid}_${p.month}`;
    const prevRank = localStorage.getItem(rk);
    localStorage.setItem(rk, String(p.rankIdx));
    if(prevRank !== null && p.rankIdx > Number(prevRank) && p.rankIdx >= 0){
      skcShowRankUp(Number(prevRank), p.rankIdx);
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

/* ===================== ventana "Mi Progreso" ===================== */
function skcOpenProgress(){
  // sin sesion: se abre igual, en modo "vista previa" con todo bloqueado (pedido de Juan) y un
  // boton para iniciar sesion; al entrar, loadSidebarIdentityStats la vuelve a pintar con sus datos
  if(document.getElementById('skcProgressOverlay')) return;
  const ov = document.createElement('div');
  ov.className = 'skc-prog-overlay';
  ov.id = 'skcProgressOverlay';
  ov.innerHTML = '<div class="skc-prog-panel" role="dialog" aria-modal="true" aria-label="Mi progreso">' +
    '<button type="button" class="skc-prog-close" aria-label="Cerrar">&times;</button>' +
    '<div class="skc-prog-body"><p class="skc-prog-loading">Cargando tu progreso…</p></div></div>';
  const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if(e.key === 'Escape') close(); };
  ov.addEventListener('click', e => { if(e.target === ov || e.target.closest('.skc-prog-close')) close(); });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(ov);
  if(!currentUser){ skcRenderProgress(skcGuestProgress()); return; }
  if(skcProgressCache && skcProgressCache.uid === currentUser.id) skcRenderProgress(skcProgressCache);
  skcFetchProgress().then(p => { if(p && document.getElementById('skcProgressOverlay')) skcRenderProgress(p); });
}

function skcGuestProgress(){
  return { guest: true, uid: null, rankIdx: -1, volume: 0, trades: 0, isAlfaFixed: false, conn: null,
    visitDays: new Set(), shieldDays: new Set(), streak: { current: 0, best: 0 }, shieldOffer: null, scarsEarned: 0,
    metrics: { visits: 0, bestStreak: 0, trivia: 0, minigame: 0, purchases: 0, journal: 0, wins: 0, profile: 0, telegram: 0, bitunix: 0 } };
}
function skcRenderProgress(p){
  const body = document.querySelector('#skcProgressOverlay .skc-prog-body');
  if(!body) return;
  const name = p.guest ? 'Tu tiburón te espera' : (typeof getDisplayName === 'function' ? getDisplayName(currentUser) : '');
  const prog = skcRankProgress(p);
  const daysLeft = skcDaysLeftInMonth();
  const cur = p.rankIdx >= 0 ? SKC_RANKS[p.rankIdx] : null;
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  // ---- 1. rango actual
  let html = '<div class="skc-prog-eyebrow">MI PROGRESO</div>' +
    `<h2 class="skc-prog-title">${esc(name)}</h2>` +
    (p.guest ? '<div class="skc-guest"><span class="skc-guest-lock" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>' +
      '<div><b>Todo esto está bloqueado.</b> Inicia sesión gratis para tener tu tiburón, sumar racha y ganar Cicatrices de Batalla.</div>' +
      '<button type="button" class="skc-prog-btn" data-act="login">Iniciar sesión</button></div>' : '') +
    '<section class="skc-prog-hero">' +
      `<div class="skc-prog-hero-shark ${cur ? '' : 'is-empty'}">${skcSharkSVG(Math.max(0, p.rankIdx))}</div>` +
      '<div class="skc-prog-hero-info">' +
        '<div class="skc-prog-label">Rango de este mes</div>' +
        `<div class="skc-prog-rank">${cur ? cur.name : 'Sin rango todavía'}</div>` +
        (cur ? `<p class="skc-prog-fact">${cur.fact}</p>` : '<p class="skc-prog-fact">Tu tiburón nace con tu primera operación del mes en Bitunix.</p>') +
        (p.guest ? '<div class="skc-prog-barlabel">Inicia sesión y conecta Bitunix para empezar a crecer</div>' : '') +
        (!p.isAlfaFixed && p.conn && p.conn.status === 'connected'
          ? `<div class="skc-prog-stats"><span><b>${skcFmtUsd(p.volume)}</b> volumen del mes</span><span><b>${p.trades}</b> operaci${p.trades === 1 ? 'ón' : 'ones'}</span></div>` : '') +
        (p.guest ? '' : `<div class="skc-prog-bar"><div style="width:${prog.pct.toFixed(1)}%"></div></div>` +
        `<div class="skc-prog-barlabel">${prog.label}</div>`) +
        (prog.next ? `<div class="skc-prog-callout ${prog.almost ? 'is-almost' : ''}">${prog.almost ? '¡Casi lo logras! ' : ''}Quedan <b>${daysLeft} día${daysLeft === 1 ? '' : 's'}</b> para que termine el mes y el rango se reinicie.</div>` : '') +
        (prog.needConnect && !p.guest ? '<button type="button" class="skc-prog-btn" data-act="connect">Conectar Bitunix</button>' : '') +
      '</div>' +
    '</section>';

  // ---- 2. escalera de tiburones
  html += '<h3 class="skc-prog-h">Así crece tu tiburón</h3><div class="skc-ladder">';
  SKC_RANKS.forEach((r, i) => {
    const state = i < p.rankIdx ? 'is-done' : i === p.rankIdx ? 'is-current' : 'is-locked';
    html += `<button type="button" class="skc-ladder-step ${state}" data-rank="${i}" style="--s:${(0.5 + i * 0.083).toFixed(3)}">` +
      `<span class="skc-ladder-shark">${skcSharkSVG(i)}</span>` +
      `<span class="skc-ladder-name">${r.short}</span><span class="skc-ladder-need">${r.need}</span>` +
      (i === p.rankIdx ? '<span class="skc-ladder-you">Tú</span>' : '') + '</button>';
  });
  html += `</div><p class="skc-ladder-info" id="skcLadderInfo">${cur ? `<b>${cur.name}:</b> ${cur.fact}` : 'Toca un tiburón para conocerlo.'}</p>` +
    '<p class="skc-prog-note">El rango se calcula con tu volumen del mes en curso en Bitunix y se reinicia el día 1 de cada mes. Tu foto de perfil lleva el marco de tu tiburón.</p>';

  // ---- 3. racha
  const todayMs = skcKeyMs(todayKeyUTC());
  const dow = (new Date(todayMs).getUTCDay() + 6) % 7; // 0 = lunes
  const startMs = todayMs - (dow + 28) * SKC_DAY; // lunes de hace 4 semanas
  html += '<h3 class="skc-prog-h">Racha</h3><section class="skc-streak">' +
    '<div class="skc-streak-nums">' +
      `<div><b>🔥 ${p.streak.current}</b><span>día${p.streak.current === 1 ? '' : 's'} seguidos</span></div>` +
      `<div><b>${p.streak.best}</b><span>mejor racha</span></div>` +
      `<div><b>${p.metrics.visits}</b><span>días en total</span></div>` +
    '</div><div class="skc-cal">' + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span class="skc-cal-h">${d}</span>`).join('');
  for(let i = 0; i < 35; i++){
    const ms = startMs + i * SKC_DAY, k = skcMsKey(ms);
    const cls = ms > todayMs ? 'is-future' : (p.visitDays.has(k) || (ms === todayMs && !p.guest)) ? 'is-on' : p.shieldDays.has(k) ? 'is-shield' : 'is-off';
    const tip = ms > todayMs ? '' : `${k}${cls === 'is-shield' ? ' (salvavidas)' : cls === 'is-on' ? ' ✓' : ''}`;
    html += `<span class="skc-cal-d ${cls}${ms === todayMs ? ' is-today' : ''}" title="${tip}">${new Date(ms).getUTCDate()}</span>`;
  }
  html += '</div>';
  if(p.shieldOffer){
    html += '<div class="skc-shield">' +
      `<div><b>Ayer no entraste</b> y tu racha de ${p.shieldOffer.lost} día${p.shieldOffer.lost === 1 ? '' : 's'} se cortó. Usa un salvavidas y recupérala.</div>` +
      `<button type="button" class="skc-prog-btn" data-act="shield">Usar salvavidas · ${SKC_SHIELD_COST} Sharkoins</button>` +
      '<div class="skc-shield-msg" id="skcShieldMsg"></div></div>';
  } else {
    html += `<p class="skc-prog-note">Si un día se te pasa entrar, al día siguiente aparece aquí un <b>salvavidas</b> (${SKC_SHIELD_COST} Sharkoins) para no perder tu racha.</p>`;
  }
  html += '</section>';

  // ---- 4. cicatrices de batalla
  html += `<h3 class="skc-prog-h">Cicatrices de Batalla <span class="skc-prog-count">${p.scarsEarned} / ${SKC_SCAR_MAX}</span></h3><div class="skc-scars">`;
  SKC_SCARS.forEach(s => {
    const lvl = skcScarLevel(s, p.metrics), v = p.metrics[s.metric] || 0;
    const multi = s.tiers.length > 1;
    const next = s.tiers[lvl];
    const tierCls = lvl === 0 ? 'is-locked' : multi ? `tier-${lvl}` : 'tier-3';
    const marks = s.tiers.map((_, i) => `<path class="${i < lvl ? 'on' : ''}" d="M${4 + i * 6} 4l4 16"/>`).join('');
    html += `<div class="skc-scar ${tierCls}">` +
      `<span class="skc-scar-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SKC_SCAR_ICONS[s.icon]}</svg></span>` +
      `<span class="skc-scar-name">${s.name}</span>` +
      `<span class="skc-scar-tier">${lvl === 0 ? 'Bloqueada' : multi ? SKC_TIER_NAMES[lvl - 1] : 'Conseguida'}</span>` +
      `<svg class="skc-scar-marks" viewBox="0 0 24 24" fill="none" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">${marks}</svg>` +
      (next !== undefined
        ? (multi ? `<span class="skc-scar-next">${Math.min(v, next)} / ${next} ${s.unit}</span>` : '') + `<span class="skc-scar-how">${s.how}</span>`
        : '<span class="skc-scar-how">¡Nivel máximo!</span>') +
      '</div>';
  });
  html += '</div>';

  // ---- 5. compartir (y, solo para el dueño, probar la animacion: el siempre es Megalodon)
  html += '<div class="skc-prog-actions">' +
    (p.rankIdx >= 0 ? '<button type="button" class="skc-prog-btn" data-act="share">Compartir mi tiburón</button>' : '') +
    (currentUser?.id === OWNER_USER_ID ? '<button type="button" class="skc-prog-btn ghost" data-act="demo">Ver animación de evolución (prueba)</button>' : '') +
    '</div>';

  body.innerHTML = html;
  body.onclick = async e => {
    const step = e.target.closest('.skc-ladder-step');
    if(step){
      const r = SKC_RANKS[Number(step.dataset.rank)];
      document.getElementById('skcLadderInfo').innerHTML = `<b>${r.name}</b> · ${r.need}. ${r.fact}`;
      return;
    }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if(act === 'login'){ document.getElementById('skcProgressOverlay')?.remove(); if(typeof openAuthModal === 'function') openAuthModal(); }
    else if(act === 'connect' && typeof openBitunixModal === 'function'){ document.getElementById('skcProgressOverlay')?.remove(); openBitunixModal(); }
    else if(act === 'share') skcOpenShareCard(p.rankIdx);
    else if(act === 'demo') skcShowRankUp(5, 6);
    else if(act === 'shield') skcUseShield(p, e.target.closest('button'));
  };
}

async function skcUseShield(p, btn){
  const msg = document.getElementById('skcShieldMsg');
  btn.disabled = true; btn.textContent = 'Usando salvavidas…';
  const { error } = await sbClient.from('user_colmillos_events').insert({
    user_id: currentUser.id, event_type: 'streak_shield', period_key: p.shieldOffer.day, amount: -SKC_SHIELD_COST,
  });
  if(error && error.code !== '23505'){
    btn.disabled = false; btn.textContent = `Usar salvavidas · ${SKC_SHIELD_COST} Sharkoins`;
    if(msg) msg.textContent = error.code === 'P0001' ? 'No te alcanzan los Sharkoins para el salvavidas.' : 'No se pudo usar el salvavidas. Intenta de nuevo.';
    return;
  }
  if(typeof loadColmillosBalance === 'function') loadColmillosBalance(true);
  loadSidebarIdentityStats();
}

/* ===================== animacion de evolucion ===================== */
// Secuencia (~3 s, todo CSS, sin video: pesa 0 KB extra y sirve para los 7 rangos):
// el tiburon anterior entra nadando chiquito -> destello y onda -> aparece el nuevo creciendo
// con rayos de luz detras y chispas doradas -> titulo, dato y botones. Ver .skc-evo en app.css.
function skcShowRankUp(fromIdx, toIdx){
  document.querySelector('.skc-evo')?.remove();
  const to = SKC_RANKS[toIdx];
  const sparks = Array.from({ length: 16 }, (_, i) => {
    const ang = (i / 16) * Math.PI * 2 + (i % 2 ? 0.2 : 0), dist = 150 + (i % 4) * 45;
    return `<i style="--dx:${(Math.cos(ang) * dist).toFixed(0)}px;--dy:${(Math.sin(ang) * dist * 0.6).toFixed(0)}px;--d:${(i % 5) * 0.05}s"></i>`;
  }).join('');
  const ov = document.createElement('div');
  ov.className = 'skc-evo';
  ov.innerHTML = '<div class="skc-evo-bubbles" aria-hidden="true">' + '<i></i>'.repeat(14) + '</div>' +
    '<div class="skc-evo-panel" role="dialog" aria-modal="true" aria-label="Tu tiburón evolucionó">' +
      '<div class="skc-evo-eyebrow">¡TU TIBURÓN CRECIÓ!</div>' +
      '<div class="skc-evo-stage">' +
        '<div class="skc-evo-rays" aria-hidden="true"></div>' +
        '<div class="skc-evo-ring" aria-hidden="true"></div>' +
        '<div class="skc-evo-flash" aria-hidden="true"></div>' +
        (fromIdx >= 0 && fromIdx !== toIdx ? `<div class="skc-evo-old">${skcSharkSVG(fromIdx)}</div>` : '') +
        `<div class="skc-evo-new"><div class="skc-evo-swim">${skcSharkSVG(toIdx)}</div></div>` +
        `<div class="skc-evo-sparks" aria-hidden="true">${sparks}</div>` +
      '</div>' +
      `<div class="skc-evo-level">NIVEL ${toIdx + 1} DE ${SKC_RANKS.length}</div>` +
      `<h2 class="skc-evo-title">Ahora eres ${to.name}</h2>` +
      `<p class="skc-evo-fact">${to.fact}</p>` +
      '<div class="skc-evo-actions">' +
        '<button type="button" class="skc-prog-btn ghost" data-act="close">Cerrar</button>' +
        '<button type="button" class="skc-prog-btn ghost" data-act="progress">Ver mi progreso</button>' +
        '<button type="button" class="skc-prog-btn" data-act="share">Compartir</button>' +
      '</div></div>';
  ov.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if(e.target === ov || act === 'close') ov.remove();
    else if(act === 'progress'){ ov.remove(); skcOpenProgress(); }
    else if(act === 'share') skcOpenShareCard(toIdx);
  });
  document.body.appendChild(ov);
}

/* ===================== tarjeta para compartir (1080x1350) ===================== */
function skcLoadQrLib(){
  if(typeof qrcode === 'function') return Promise.resolve(true);
  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = '/assets/js/vendor/qrcode.js';
    s.onload = () => resolve(true); s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
}
function skcSvgImage(svg, color){
  const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" color="${color}" `));
  return new Promise(resolve => { const im = new Image(); im.onload = () => resolve(im); im.onerror = () => resolve(null); im.src = src; });
}
async function skcBuildShareCanvas(rankIdx){
  const W = 1080, H = 1350, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const r = SKC_RANKS[rankIdx], p = skcProgressCache;
  const name = typeof getDisplayName === 'function' ? getDisplayName(currentUser) : '';
  try{ await document.fonts.load('700 40px "Space Grotesk"'); }catch(e){}
  const FONT = '"Space Grotesk", Inter, sans-serif';
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0b1a33'); g.addColorStop(1, '#050913');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(124,196,255,.25)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(24, 24, W - 48, H - 48, 36); ctx.stroke();
  ctx.fillStyle = '#8b8f9a'; ctx.font = '600 30px ' + FONT;
  ctx.fillText('SKILLCASH  ·  LA MANADA', 80, 110);
  // burbujas
  ctx.strokeStyle = 'rgba(124,196,255,.18)'; ctx.lineWidth = 3;
  [[160, 300, 18], [930, 260, 26], [880, 560, 12], [200, 640, 22], [540, 200, 10]].forEach(([x, y, rad]) => { ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.stroke(); });
  const img = SKC_RANK_IMG[rankIdx]
    ? await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = SKC_RANK_IMG[rankIdx]; })
    : await skcSvgImage(skcSharkLines(rankIdx), '#7cc4ff');
  if(img){ const w = 760, h = w * 66 / 122; ctx.drawImage(img, (W - w) / 2, 200, w, h); }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8b8f9a'; ctx.font = '600 34px ' + FONT;
  ctx.fillText((name || 'Mi tiburón').toUpperCase().slice(0, 22) + ' ES', W / 2, 740);
  ctx.fillStyle = '#ffffff'; ctx.font = '700 84px ' + FONT;
  ctx.fillText(r.name.toUpperCase(), W / 2, 840, W - 120);
  if(p){
    const cols = [['RACHA', p.streak.current + ' días'], ['CICATRICES', p.scarsEarned + '/' + SKC_SCAR_MAX], ['RANGO', (rankIdx + 1) + '/' + SKC_RANKS.length]];
    cols.forEach(([label, val], i) => {
      const cx = W / 2 + (i - 1) * 300;
      ctx.fillStyle = '#ffffff'; ctx.font = '700 56px ' + FONT; ctx.fillText(String(val), cx, 970);
      ctx.fillStyle = '#8b8f9a'; ctx.font = '600 24px ' + FONT; ctx.fillText(label, cx, 1010);
    });
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff'; ctx.font = '700 34px ' + FONT;
  ctx.fillText('Crece conmigo en la manada', 80, 1220);
  ctx.fillStyle = '#8b8f9a'; ctx.font = '500 28px ' + FONT;
  ctx.fillText('Opera en Bitunix · juanskillcash.com', 80, 1262);
  if(await skcLoadQrLib()){
    const qr = qrcode(0, 'M'); qr.addData(SKC_REF_LINK); qr.make();
    const n = qr.getModuleCount(), box = 170, cell = box / (n + 2), qx = W - 80 - box, qy = 1120;
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(qx, qy, box, box, 12); ctx.fill();
    ctx.fillStyle = '#050913';
    for(let y = 0; y < n; y++) for(let x = 0; x < n; x++) if(qr.isDark(y, x)) ctx.fillRect(qx + (x + 1) * cell, qy + (y + 1) * cell, Math.ceil(cell), Math.ceil(cell));
  }
  return c;
}
async function skcOpenShareCard(rankIdx){
  const canvas = await skcBuildShareCanvas(Math.max(0, rankIdx));
  const url = canvas.toDataURL('image/png'); // data: y no blob: (CSP img-src)
  const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
  const file = new File([blob], 'mi-rango-skillcash.png', { type: 'image/png' });
  const ov = document.createElement('div');
  ov.className = 'share-card-overlay skc-share-top';
  ov.innerHTML = '<div class="share-card-panel" role="dialog" aria-label="Compartir mi rango"><img alt="Tarjeta para compartir">' +
    '<div class="share-card-actions"><button type="button" data-act="close">Cerrar</button><button type="button" data-act="download">Descargar</button>' +
    '<button type="button" class="primary" data-act="share">Compartir</button></div>' +
    '<p class="share-card-note">Súbela a tus historias o estados: el QR lleva al registro de Bitunix de la manada.</p></div>';
  ov.querySelector('img').src = url;
  const shareBtn = ov.querySelector('[data-act="share"]');
  if(!(navigator.canShare && navigator.canShare({ files: [file] }))) shareBtn.style.display = 'none';
  ov.addEventListener('click', async e => {
    const act = e.target.dataset && e.target.dataset.act;
    if(e.target === ov || act === 'close') ov.remove();
    else if(act === 'download'){ const a = document.createElement('a'); a.href = url; a.download = file.name; a.click(); }
    else if(act === 'share'){ try{ await navigator.share({ files: [file], text: `Ahora soy ${SKC_RANKS[Math.max(0, rankIdx)].name} en SkillCash 🦈 ${SKC_REF_LINK}` }); }catch(err){} }
  });
  document.body.appendChild(ov);
}

/* ---- la tarjeta del menu abre "Mi Progreso" (y los tiburones de la escalera de La Guarida
   se dibujan con el mismo SVG, si esa seccion existe en la pagina) ---- */
(function skcWireProgress(){
  const card = document.getElementById('sbIdentityUser');
  if(card){
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', 'Ver mi progreso');
    card.addEventListener('click', skcOpenProgress);
    card.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); skcOpenProgress(); } });
  }
  // "Tu Rango" (menu lateral, seccion Comunidad) abre la misma ventana; antes no hacia nada
  document.getElementById('sbTuRangoBtn')?.addEventListener('click', skcOpenProgress);
  document.querySelectorAll('#rankRuler .rank-step').forEach(step => {
    const i = SKC_RANKS.findIndex(r => r.id === step.dataset.rank);
    const dot = step.querySelector('.rank-step-dot');
    if(i >= 0 && dot) dot.innerHTML = skcSharkSVG(i);
  });
})();
