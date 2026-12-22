// Pagina "Tu Rango" (/herramientas/progreso) - parte PESADA de Rango / Racha / Cicatrices:
// pintar la pagina, salvavidas, animacion de evolucion y tarjeta para compartir. Carga BAJO
// DEMANDA (pedido de Juan: "que cargue solo cuando la abrimos"): la pide skcEnsureProgresoJs()
// de assets/js/app/29d-core-06c-progreso.js al abrir la pagina o al subir de rango. Todo lo que
// usa de alla (SKC_RANKS, SKC_SCARS, skcFetchProgress, skcSharkSVG...) ya esta cargado siempre.
// Ver docs/rangos-tiburones-cicatrices.md.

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
  hourglass: '<path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 10 0V2M7 22v-4a5 5 0 0 1 10 0v4"/>',
  crown: '<path d="M3 18h18M4 18 3 7l5 4 4-6 4 6 5-4-1 11"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="M9 12l2 2 4-4"/>',
  calcheck: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  roots: '<path d="M12 3v10M12 13c-3 0-5 2-6 6M12 13c3 0 5 2 6 6M12 13v8M8 7c1 0 4 1 4 3M16 7c-1 0-4 1-4 3"/>',
  wave: '<path d="M2 15c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1"/><path d="M2 20c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1"/><path d="M10 11 14 3l2 8"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M17 6h3v1a3 3 0 0 1-3 3M7 6H4v1a3 3 0 0 0 3 3"/>',
};
/* ===================== ventana "Mi Progreso" ===================== */
const SKC_HERO_RIVETS = '<span class="hp-rv hp-rv-t1" aria-hidden="true"></span><span class="hp-rv hp-rv-t2" aria-hidden="true"></span><span class="hp-rv hp-rv-t3" aria-hidden="true"></span><span class="hp-rv hp-rv-t4" aria-hidden="true"></span><span class="hp-rv hp-rv-b1" aria-hidden="true"></span><span class="hp-rv hp-rv-b2" aria-hidden="true"></span><span class="hp-rv hp-rv-b3" aria-hidden="true"></span><span class="hp-rv hp-rv-b4" aria-hidden="true"></span><span class="hp-rv hp-rv-l2" aria-hidden="true"></span><span class="hp-rv hp-rv-r2" aria-hidden="true"></span>';

function skcGuestProgress(){
  return { guest: true, uid: null, rankIdx: -1, volume: 0, trades: 0, isAlfaFixed: false, conn: null,
    visitDays: new Set(), shieldDays: new Set(), streak: { current: 0, best: 0 }, shieldOffer: null, scarsEarned: 0,
    metrics: { months: 0, visits: 0, bestStreak: 0, trivia: 0, minigame: 0, purchases: 0, journal: 0, wins: 0, profile: 0, telegram: 0, bitunix: 0 } };
}
function skcRenderProgress(p){
  const body = document.getElementById('skcProgressPage');
  if(!body) return;
  body.dataset.painted = '1';
  const name = p.guest ? 'Tu tiburón te espera' : (typeof getDisplayName === 'function' ? getDisplayName(currentUser) : '');
  const prog = skcRankProgress(p);
  const daysLeft = skcDaysLeftInMonth();
  const cur = p.rankIdx >= 0 ? SKC_RANKS[p.rankIdx] : null;
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  // ---- 0. encabezado: misma placa de vidrio con remaches (.cat-hero-plate) de todas las categorias
  let html = '<div class="cat-hero-plate">' + SKC_HERO_RIVETS +
    '<div class="tool-section-banner"><div class="tool-section-banner-text"><div class="tool-section-banner-title">Tu Rango</div></div></div>' +
    `<div class="section-intro-title">${p.guest || !name ? esc(name || 'Tu tiburón') : 'Hola, ' + esc(name)}</div>` +
    '<p class="section-intro-text">Lo que operas en Bitunix en un mes define tu tiburón de todo el mes siguiente. Suma racha entrando cada día, gana Cicatrices de Batalla y mira cómo vas frente a la manada.</p>' +
    (p.guest ? '<div class="skc-guest"><span class="skc-guest-lock" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>' +
      '<div><b>Todo esto está bloqueado.</b> Inicia sesión gratis para tener tu tiburón, sumar racha y ganar Cicatrices de Batalla.</div>' +
      '<button type="button" class="skc-prog-btn" data-act="login">Iniciar sesión</button></div>' : '') +
    '</div>' +
    '<section class="skc-plate skc-me"><h3 class="skc-prog-h is-first">Mi tiburón</h3><div class="skc-prog-hero">' +
      `<div class="skc-prog-hero-shark ${cur ? '' : 'is-empty'}" id="skcHeroShark">${skcSharkSVG(Math.max(0, p.rankIdx))}</div>` +
      '<div class="skc-prog-hero-info" id="skcHeroInfo">' +
        '<div class="skc-prog-label">Rango de este mes</div>' +
        `<div class="skc-prog-rank">${cur ? cur.name : 'Sin rango todavía'}</div>` +
        (cur ? `<p class="skc-prog-fact">${cur.fact}</p>` : `<p class="skc-prog-fact">${p.welcome || p.guest ? 'Tu tiburón nace con tu primera operación en Bitunix.' : `Opera este mes y tendrás tiburón en ${skcNextMonthName()}.`}</p>`) +
        (!p.guest && !p.isAlfaFixed && p.conn && p.conn.status === 'connected'
          ? (p.welcome
            ? `<div class="skc-prog-mode is-welcome"><b>Mes de bienvenida:</b> este mes tu tiburón sube en vivo. Desde ${skcNextMonthName()}, tu tiburón será el que ganes con lo que operes el mes anterior.</div>`
            : `<div class="skc-prog-mode">Con lo que llevas este mes, en ${skcNextMonthName()} serás: <b>${p.liveIdx >= 0 ? SKC_RANKS[p.liveIdx].name : 'sin tiburón'}</b></div>`)
          : '') +
        (p.guest ? '<div class="skc-prog-barlabel">Inicia sesión y conecta Bitunix para empezar a crecer</div>' : '') +
        (!p.isAlfaFixed && p.conn && p.conn.status === 'connected'
          ? `<div class="skc-prog-stats"><span><b>${skcFmtUsd(p.volume)}</b> volumen del mes</span><span><b>${p.trades}</b> operaci${p.trades === 1 ? 'ón' : 'ones'}</span></div>` : '') +
        (p.guest ? '' : `<div class="skc-prog-bar"><div style="width:${prog.pct.toFixed(1)}%"></div></div>` +
        `<div class="skc-prog-barlabel">${prog.label}</div>`) +
        (prog.next ? `<div class="skc-prog-callout ${prog.almost ? 'is-almost' : ''}">${prog.almost ? '¡Casi lo logras! ' : ''}Quedan <b>${daysLeft} día${daysLeft === 1 ? '' : 's'}</b> de este mes${p.welcome ? '' : `: lo que operes define tu tiburón de ${skcNextMonthName()}`}.</div>` : '') +
        (prog.needConnect && !p.guest ? '<button type="button" class="skc-prog-btn" data-act="connect">Conectar Bitunix</button>' : '') +
      '</div>' +
    '</div>' +
    // resumen (Juan, dic-2026: "que se vea mi rango, racha, cicatrices, volumen... sin ir hasta
    // abajo"). Cada cajita lleva a su seccion. El puesto se llena cuando carga la clasificacion.
    (p.guest ? '' : '<div class="skc-sum">' +
      `<button type="button" class="skc-sum-i" data-goto="skcLadderCap"><span>Rango</span><b>${cur ? cur.short || cur.name : '—'}</b><i>${p.rankIdx >= 0 ? `nivel ${p.rankIdx + 1}/${SKC_RANKS.length}` : 'sin tiburón'}</i></button>` +
      // dueño y probadores: la API de socio de Bitunix no ve sus operaciones (no son referidos), asi
      // que su volumen siempre llegaria en $0 - en vez de eso se dice que no aplica (Juan, dic-2026)
      (p.isAlfaFixed
        ? `<button type="button" class="skc-sum-i"><span>Volumen del mes</span><b>No aplica</b><i>cuenta de ${p.uid === OWNER_USER_ID ? 'socio' : 'probador'}</i></button>`
        : `<button type="button" class="skc-sum-i"><span>Volumen del mes</span><b>${skcFmtUsd(p.volume)}</b><i>${p.trades} operaci${p.trades === 1 ? 'ón' : 'ones'}</i></button>`) +
      `<button type="button" class="skc-sum-i" data-goto="skcSecRacha"><span>Racha</span><b>🔥 ${p.streak.current} día${p.streak.current === 1 ? '' : 's'}</b><i>mejor: ${p.streak.best}</i></button>` +
      `<button type="button" class="skc-sum-i" data-goto="skcSecScars"><span>Cicatrices</span><b>${p.scarsEarned}/${SKC_SCAR_MAX}</b><i>de batalla</i></button>` +
      `<button type="button" class="skc-sum-i" data-goto="skcSecLb"><span>Puesto en la manada</span><b id="skcSumPos">…</b><i>clasificación mundial</i></button>` +
    '</div>') +
    (p.rankIdx >= 0 || currentUser?.id === OWNER_USER_ID ? '<div class="skc-prog-actions">' +
      (p.rankIdx >= 0 ? '<button type="button" class="skc-prog-btn" data-act="share">Compartir mi tiburón</button>' : '') +
      (currentUser?.id === OWNER_USER_ID ? '<button type="button" class="skc-prog-btn ghost" data-act="demo">Ver animación de evolución (prueba)</button>' : '') +
      '</div>' : '');
  const skcActions = html.slice(html.lastIndexOf('<div class="skc-prog-actions">'));
  if(html.includes('<div class="skc-prog-actions">')) html = html.slice(0, html.lastIndexOf('<div class="skc-prog-actions">'));

  // ---- 2. escalera de tiburones, DENTRO de la misma placa "Mi tiburón" (Juan, dic-2026: "no que
  // me cree otro abajo... seleccionarlo y que me cambie el tiburón grande"): tocar uno cambia el
  // tiburon grande de arriba (skcHeroShow); los que faltan salen como silueta con su candado.
  html += '<div class="skc-ladder-cap" id="skcLadderCap">Así crece tu tiburón · toca uno para verlo</div><div class="skc-ladder">';
  SKC_RANKS.forEach((r, i) => {
    const state = i < p.rankIdx ? 'is-done' : i === p.rankIdx ? 'is-current' : 'is-locked';
    html += `<button type="button" class="skc-ladder-step ${state}" data-rank="${i}" style="--s:${(0.5 + i * 0.083).toFixed(3)}">` +
      `<span class="skc-ladder-shark">${skcSharkSVG(i)}</span>` +
      `<span class="skc-ladder-name">${r.short}</span><span class="skc-ladder-need">${r.need}</span>` +
      (i === p.rankIdx ? '<span class="skc-ladder-you">Tú</span>' : '') + '</button>';
  });
  html += '</div>' +
    '<p class="skc-prog-note"><b>Mes vencido:</b> lo que operas en un mes es tu tiburón durante todo el mes siguiente. El volumen no se acumula: cada mes empieza en cero. En tu primer mes, tu tiburón sube en vivo. Tu foto de perfil lleva el marco de tu tiburón.</p>' +
    (p.guest ? '' : '<div class="skc-aviso-fila" data-aviso="tiburon"></div>') +
    (skcActions.startsWith('<div class="skc-prog-actions">') ? skcActions : '') + '</section>';

  // ---- 3. racha (Juan, dic-2026): calendario a la IZQUIERDA y los numeros a la DERECHA. Cada dia
  // dice claramente que paso: racha actual (fuego), entraste (check), no entraste (x), salvavidas.
  // Los dias seguidos de una misma semana se unen con una barrita (cadena de racha).
  const todayMs = skcKeyMs(todayKeyUTC());
  const dow = (new Date(todayMs).getUTCDay() + 6) % 7; // 0 = lunes
  const startMs = todayMs - (dow + 28) * SKC_DAY; // lunes de hace 4 semanas
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const isOn = ms => ms <= todayMs && (p.visitDays.has(skcMsKey(ms)) || p.shieldDays.has(skcMsKey(ms)) || (ms === todayMs && !p.guest));
  const streakFrom = p.guest ? Infinity : todayMs - (Math.max(1, p.streak.current) - 1) * SKC_DAY;
  let cal = '<div class="skc-cal">' + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span class="skc-cal-h">${d}</span>`).join('');
  for(let i = 0; i < 35; i++){
    const ms = startMs + i * SKC_DAY, k = skcMsKey(ms), dt = new Date(ms);
    let cls, icon, tip;
    if(ms > todayMs){ cls = 'is-future'; icon = ''; tip = ''; }
    else if(p.shieldDays.has(k) && !p.visitDays.has(k)){ cls = 'is-shield'; icon = '🛟'; tip = 'salvavidas'; }
    else if(isOn(ms)){ cls = ms >= streakFrom ? 'is-streak' : 'is-on'; icon = ms >= streakFrom ? '🔥' : '✓'; tip = ms >= streakFrom ? 'racha actual' : 'entraste'; }
    else { cls = 'is-off'; icon = '✕'; tip = 'no entraste'; }
    const joinL = i % 7 !== 0 && ms <= todayMs && isOn(ms) && isOn(ms - SKC_DAY) ? ' j-l' : '';
    const label = dt.getUTCDate() === 1 ? `${MES[dt.getUTCMonth()]}` : '';
    cal += `<span class="skc-cal-d ${cls}${joinL}${ms === todayMs ? ' is-today' : ''}" style="--i:${i}" title="${k}${tip ? ' · ' + tip : ''}">` +
      `<b>${dt.getUTCDate()}</b>${label ? `<small>${label}</small>` : ''}${icon ? `<i>${icon}</i>` : ''}</span>`;
  }
  cal += '</div><div class="skc-cal-legend"><span><i class="lg-streak"></i>Racha actual</span><span><i class="lg-on"></i>Entraste</span><span><i class="lg-off"></i>No entraste</span><span><i class="lg-shield"></i>Salvavidas</span></div>';
  // proximo nivel de la cicatriz "Racha Imparable" (3 / 7 / 30) para darle una meta
  const rTiers = (SKC_SCARS.find(x => x.id === 'racha') || { tiers: [3, 7, 30] }).tiers;
  const goal = rTiers.find(t => t > p.streak.current);
  const sc = p.streak.current;
  const msg = p.guest ? 'Inicia sesión y entra cada día para encender tu racha.'
    : goal ? `Te falta${goal - sc === 1 ? '' : 'n'} <b>${goal - sc} día${goal - sc === 1 ? '' : 's'}</b> para llegar a ${goal} y subir la cicatriz <b>Racha Imparable</b>.`
    : '¡Racha legendaria! Ya tienes la cicatriz Racha Imparable al máximo.';
  html += '<section class="skc-plate skc-streak" id="skcSecRacha"><h3 class="skc-prog-h is-first">Racha</h3><div class="skc-streak-grid">' +
    `<div class="skc-streak-cal">${cal}</div>` +
    '<div class="skc-streak-side">' +
      `<div class="skc-streak-hero${sc >= 3 ? ' is-hot' : ''}"><span class="skc-streak-flame" aria-hidden="true">🔥</span>` +
        `<div><b>${sc}</b><span>día${sc === 1 ? '' : 's'} seguido${sc === 1 ? '' : 's'}</span></div></div>` +
      `<p class="skc-streak-msg">${msg}</p>` +
      `<div class="skc-streak-goal"><div style="width:${goal ? Math.min(100, sc / goal * 100).toFixed(0) : 100}%"></div></div>` +
      '<div class="skc-streak-nums">' +
        `<div><b>${p.streak.best}</b><span>mejor racha</span></div>` +
        `<div><b>${p.metrics.visits}</b><span>días en total</span></div>` +
      '</div>';
  if(p.shieldOffer){
    html += '<div class="skc-shield">' +
      `<div><b>Ayer no entraste</b> y tu racha de ${p.shieldOffer.lost} día${p.shieldOffer.lost === 1 ? '' : 's'} se cortó. Usa un salvavidas y recupérala.</div>` +
      `<button type="button" class="skc-prog-btn" data-act="shield">Usar salvavidas · ${SKC_SHIELD_COST} Sharkoins</button>` +
      '<div class="skc-shield-msg" id="skcShieldMsg"></div></div>';
  } else {
    html += `<p class="skc-prog-note">Si un día se te pasa entrar, al día siguiente aparece aquí un <b>salvavidas</b> 🛟 (${SKC_SHIELD_COST} Sharkoins) para no perder tu racha.</p>`;
  }
  if(!p.guest) html += '<div class="skc-aviso-fila" data-aviso="racha"></div>'; // permiso del aviso por Telegram (skcAvisoPinta)
  html += '</div></div></section>';

  // ---- 4. cicatrices de batalla
  // filtros (Juan, dic-2026): Todas / Conseguidas / Me faltan / Bronce / Plata / Oro. En un metal
  // se ve cada cicatriz de varios niveles EN ESE metal: brillante si ya lo tienes, oscura si falta.
  const multiScars = SKC_SCARS.filter(x => x.tiers.length > 1);
  const lvlOf = x => skcScarLevel(x, p.metrics);
  const chips = [
    ['all', 'Todas', `${p.scarsEarned}/${SKC_SCAR_MAX}`],
    ['got', 'Conseguidas', SKC_SCARS.filter(x => lvlOf(x) > 0).length],
    ['miss', 'Me faltan', SKC_SCARS.filter(x => lvlOf(x) < x.tiers.length).length],
    ...SKC_TIER_NAMES.map((n, i) => [String(i + 1), n, `${multiScars.filter(x => lvlOf(x) > i).length}/${multiScars.length}`])
  ];
  html += `<section class="skc-plate" id="skcSecScars"><h3 class="skc-prog-h is-first">Cicatrices de Batalla <span class="skc-prog-count">${p.scarsEarned} / ${SKC_SCAR_MAX}</span></h3>` +
    '<div class="skc-scar-filters" role="tablist">' + chips.map(([k, n, c], i) =>
      `<button type="button" class="skc-scar-filter${i === 0 ? ' is-on' : ''}${+k ? ' m-' + k : ''}" data-scar-filter="${k}" role="tab" aria-selected="${i === 0}">${n} <b>${c}</b></button>`).join('') +
    `</div><div class="skc-scars" id="skcScars">${skcScarsHTML(p, 'all')}</div></section>`;

  // ---- 5. clasificacion mundial (rango, cicatrices y racha; NUNCA volumen). Se llena aparte
  // (skcLoadLeaderboard) para no frenar el resto de la pagina.
  html += '<section class="skc-plate" id="skcSecLb"><h3 class="skc-prog-h is-first">Clasificación mundial <span class="skc-prog-count">la manada</span></h3>' +
    '<div class="skc-lb" id="skcLb"><div class="skc-prog-loading">Cargando la manada…</div></div>' +
    '<p class="skc-prog-note">Orden: tiburón del mes, después Cicatrices de Batalla y después mejor racha. Aquí nunca se muestra el volumen de nadie.</p></section>';

  body.innerHTML = html;
  skcAvisoPinta();
  const heroHome = { shark: skcSharkSVG(Math.max(0, p.rankIdx)), info: document.getElementById('skcHeroInfo')?.innerHTML,
    empty: document.getElementById('skcHeroShark')?.classList.contains('is-empty') };
  skcHeroShow(p, Math.max(0, p.rankIdx), heroHome, true);
  skcLoadLeaderboard(p);
  body.onclick = async e => {
    const step = e.target.closest('.skc-ladder-step');
    if(step){
      const i = Number(step.dataset.rank);
      skcHeroShow(p, i, heroHome);
      return;
    }
    const go = e.target.closest('[data-goto]');
    if(go){ document.getElementById(go.dataset.goto)?.scrollIntoView({ behavior:'smooth', block:'start' }); return; }
    const sf = e.target.closest('[data-scar-filter]');
    if(sf){
      body.querySelectorAll('.skc-scar-filter').forEach(x => { const on = x === sf; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); });
      const grid = document.getElementById('skcScars');
      if(grid) grid.innerHTML = skcScarsHTML(p, sf.dataset.scarFilter);
      return;
    }
    if(e.target.closest('[data-act="hero-back"]')){
      skcHeroShow(p, Math.max(0, p.rankIdx), heroHome);
      return;
    }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if(act === 'login'){ if(typeof openAuthModal === 'function') openAuthModal(); }
    else if(act === 'connect' && typeof openBitunixModal === 'function'){ openBitunixModal(); }
    else if(act === 'share') skcOpenShareCard(p.rankIdx);
    else if(act === 'demo') skcShowRankUp(5, 6);
    else if(act === 'shield') skcUseShield(p, e.target.closest('button'));
  };
}

/* ===================== "¿te aviso?": la pregunta de los avisos por Telegram =====================
   La abre skcPreguntaAviso() (29d-core-06c-progreso.js) con los avisos que falte contestar. Las respuestas se guardan en la cuenta; la X,
   Esc o tocar afuera = despues. */
const SKC_PREGUNTAS = {
  racha: { ic: '🔥', t: '¿Te aviso antes de que se corte tu racha?', op: 'Si mi racha se va a cortar', nota: 'Desde 3 días seguidos, antes de las 7 p.m. de Colombia. Máximo un mensaje al día.',
    d: 'Si llevas 3 días seguidos o más y un día se te olvida entrar, te escribo por Telegram antes de que cierre el día (7 p.m. de Colombia). Si se corta, te digo cómo recuperarla. Máximo un mensaje al día.' },
  tiburon: { ic: '🦈', t: '¿Te aviso cuando cambie tu tiburón?', op: 'Cuando suba o baje mi tiburón', nota: 'Solo cuando cambia. Si baja, te digo cómo recuperarlo.',
    d: 'Te escribo por Telegram solo cuando tu tiburón suba o baje de rango. Si baja, te digo cuánto operar para recuperarlo.' },
};
function skcAvisoVentana(){
  const faltan = skcAvisosFaltan();
  if(!faltan.length || document.querySelector('.skc-permiso')) return;
  const ov = document.createElement('div'), antes = document.activeElement, una = faltan.length === 1 ? SKC_PREGUNTAS[faltan[0]] : null;
  ov.className = 'skc-permiso';
  ov.innerHTML = '<div class="skc-permiso-caja" role="dialog" aria-modal="true" aria-labelledby="skcPermisoT" aria-describedby="skcPermisoD" tabindex="-1">' +
    '<button type="button" class="skc-permiso-x" data-p="luego" aria-label="Cerrar">✕</button>' +
    `<span class="skc-permiso-ic" aria-hidden="true">${una ? una.ic : '🔔'}</span>` +
    `<h3 id="skcPermisoT">${una ? una.t : '¿Te aviso por Telegram?'}</h3>` +
    `<p id="skcPermisoD">${una ? una.d : 'Elige de qué quieres que te escriba.'}</p>` +
    (una ? '' : '<div class="skc-permiso-ops">' + faltan.map(k => `<label class="skc-permiso-op"><input type="checkbox" data-k="${k}" checked><span><b>${SKC_PREGUNTAS[k].op}</b><i>${SKC_PREGUNTAS[k].nota}</i></span></label>`).join('') + '</div>') +
    '<div class="skc-permiso-b"><button type="button" class="skc-prog-btn" data-p="si">Sí, avísame</button><button type="button" class="skc-prog-btn ghost" data-p="no">No, gracias</button></div>' +
    '<small>Lo cambias cuando quieras en Tu Rango.</small></div>';
  const caja = ov.firstChild, tit = caja.querySelector('h3'), txt = caja.querySelector('p'), bot = caja.querySelector('.skc-permiso-b'), nota = caja.querySelector('small'), ops = [...caja.querySelectorAll('input[data-k]')];
  let contesto = false;
  const cierra = () => { ov.remove(); document.removeEventListener('keydown', tecla, true); window.removeEventListener('popstate', cierra); if(antes && antes.focus) antes.focus({ preventScroll: true }); };
  const luego = () => { if(!contesto) try{ localStorage.setItem(SKC_AVISO_LUEGO, String(Date.now())); }catch(e){} cierra(); };
  const tecla = e => {
    if(e.key === 'Escape'){ e.stopPropagation(); luego(); return; }
    if(e.key !== 'Tab') return;
    const f = [...caja.querySelectorAll('button:not(:disabled),input')], i = f.indexOf(document.activeElement);
    e.preventDefault(); if(f.length) f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  };
  ops.forEach(o => o.addEventListener('change', () => { bot.querySelector('[data-p="si"]').disabled = !ops.some(x => x.checked); }));
  ov.addEventListener('click', async e => {
    if(e.target === ov){ luego(); return; }
    const b = e.target.closest('[data-p]'); if(!b) return;
    const q = b.dataset.p;
    if(q === 'luego'){ luego(); return; }
    if(q === 'conectar'){ cierra(); openTelegramModal(); return; }
    const botones = bot.querySelectorAll('button'); botones.forEach(x => { x.disabled = true; });
    try{ await skcAvisoGuarda(Object.fromEntries(faltan.map(k => [k, q === 'si' && (!ops.length || ops.find(o => o.dataset.k === k).checked)]))); }
    catch(err){ botones.forEach(x => { x.disabled = false; }); nota.textContent = 'No se pudo guardar. Revisa tu conexión e intenta otra vez.'; nota.classList.add('is-mal'); return; }
    contesto = true;
    if(q === 'no'){ cierra(); return; }
    caja.querySelector('.skc-permiso-ops')?.remove();
    const { data } = await sbClient.from('user_telegram_links').select('linked_at').eq('user_id', currentUser.id).maybeSingle();
    if(!ov.isConnected) return;
    const ya = !!(data && data.linked_at);
    tit.textContent = ya ? 'Listo, te aviso por Telegram' : 'Falta un paso: conecta tu Telegram';
    txt.textContent = ya ? 'Solo te escribo de lo que elegiste.' : 'Por ahí te llega el aviso. Se hace una sola vez y toma menos de un minuto.';
    bot.innerHTML = ya ? '<button type="button" class="skc-prog-btn" data-p="luego">Entendido</button>'
      : '<button type="button" class="skc-prog-btn" data-p="conectar">Conectar</button><button type="button" class="skc-prog-btn ghost" data-p="luego">Después</button>';
    nota.textContent = 'Lo cambias cuando quieras en Tu Rango.';
    bot.firstChild.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', tecla, true);
  window.addEventListener('popstate', cierra);
  document.body.appendChild(ov);
  caja.focus({ preventScroll: true });
}

/* ===================== clasificacion mundial =====================
   RPC get_rank_leaderboard() (scripts/sql/create_rank_leaderboard.sql): top 50 + mi fila. */
async function skcLoadLeaderboard(p){
  const box = document.getElementById('skcLb');
  if(!box) return;
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  if(p.guest || typeof sbClient === 'undefined' || !sbClient){
    box.innerHTML = '<div class="skc-lb-msg"><b>Bloqueada.</b> Inicia sesión para ver en qué puesto de la manada estás.</div>';
    return;
  }
  const { data, error } = await sbClient.rpc('get_rank_leaderboard');
  if(!document.body.contains(box)) return; // la pagina se volvio a pintar mientras cargaba
  if(error || !Array.isArray(data) || !data.length){ const pe = document.getElementById('skcSumPos'); if(pe) pe.textContent = '—'; }
  if(error || !Array.isArray(data)){
    box.innerHTML = '<div class="skc-lb-msg">La clasificación mundial se abre muy pronto.</div>';
    return;
  }
  if(!data.length){ box.innerHTML = '<div class="skc-lb-msg">Todavía no hay nadie en la manada.</div>'; return; }
  const me = data.find(r => r.is_me), posEl = document.getElementById('skcSumPos');
  if(posEl) posEl.textContent = me ? `#${me.pos}` : '—';
  const idxOf = id => SKC_RANKS.findIndex(r => r.id === id);
  const medal = n => n === 1 ? '🥇' : n === 2 ? '🥈' : n === 3 ? '🥉' : String(n);
  let html = '<div class="skc-lb-head"><span>#</span><span>Tiburón</span><span><span class="skc-lb-lg">Cicatrices</span><span class="skc-lb-sm">Cicat.</span></span><span>Racha</span></div>';
  let prev = 0;
  data.forEach(r => {
    if(prev && r.pos > prev + 1) html += '<div class="skc-lb-gap">⋯</div>';
    prev = r.pos;
    const i = idxOf(r.rank_id);
    html += `<div class="skc-lb-row${r.is_me ? ' is-me' : ''}${r.pos <= 3 ? ' is-top' : ''}">` +
      `<span class="skc-lb-pos">${medal(r.pos)}</span>` +
      `<span class="skc-lb-who"><span class="skc-lb-shark${i < 0 ? ' is-empty' : ''}">${skcSharkSVG(Math.max(0, i))}</span>` +
        `<span class="skc-lb-name"><b>${esc(r.username)}${r.is_me ? ' <em>(tú)</em>' : ''}</b><small>${i >= 0 ? SKC_RANKS[i].name : 'Sin rango este mes'}</small></span></span>` +
      `<span class="skc-lb-num">${r.scars}<small>/${SKC_SCAR_MAX}</small></span>` +
      `<span class="skc-lb-num">🔥 ${r.current_streak}<small title="mejor racha">mejor ${r.best_streak}</small></span>` +
      '</div>';
  });
  box.innerHTML = html;
}

// Tarjetas de cicatrices segun el filtro: 'all' | 'got' | 'miss' | '1'..'3' (un metal).
function skcScarsHTML(p, f){
  const k = Number(f) || 0;
  const list = SKC_SCARS.filter(s => {
    const lvl = skcScarLevel(s, p.metrics);
    if(f === 'got') return lvl > 0;
    if(f === 'miss') return lvl < s.tiers.length;
    if(k) return s.tiers.length > 1;
    return true;
  });
  if(!list.length) return `<p class="skc-scar-empty">${f === 'got' ? 'Todavía no tienes cicatrices: entra cada día y usa la plataforma para ganar la primera.' : '¡Las tienes todas! Eres leyenda de la manada.'}</p>`;
  return list.map(s => {
    const lvl = skcScarLevel(s, p.metrics), v = p.metrics[s.metric] || 0;
    const multi = s.tiers.length > 1;
    // en vista de un metal: se mira SOLO ese nivel (k); si no, el nivel actual y el siguiente
    const got = k ? lvl >= k : lvl > 0;
    const next = k ? s.tiers[k - 1] : s.tiers[lvl];
    const tierCls = !got ? 'is-locked' : k ? `tier-${k}` : multi ? `tier-${lvl}` : 'tier-3';
    // medalla de metal hecha con CSS (dic-2026, Juan: "feas, no reales"): aro bronce/plata/oro
    // segun nivel, dientes alrededor y los arañazos (uno encendido por nivel ganado) abajo a la
    // derecha. Cuando lleguen las ilustraciones (docs/prompts-cicatrices.md) van dentro de .skc-medal-core.
    const marks = s.tiers.map((_, i) => `<path class="${i < lvl ? 'on' : ''}" d="M${3 + i * 4.5} 5l4.5 12"/>`).join('');
    const pct = next !== undefined ? Math.round(Math.min(v, next) / next * 100) : 100;
    const tierTxt = k ? (got ? `${SKC_TIER_NAMES[k - 1]} ✓` : `${SKC_TIER_NAMES[k - 1]} · te falta`)
      : lvl === 0 ? 'Bloqueada' : multi ? SKC_TIER_NAMES[lvl - 1] : 'Conseguida';
    const showProgress = k ? !got : next !== undefined;
    return `<div class="skc-scar ${tierCls}${k && !got ? ' want-' + k : ''}">` +
      `<span class="skc-medal"><span class="skc-medal-core"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SKC_SCAR_ICONS[s.icon]}</svg></span>` +
      `<svg class="skc-medal-claws" viewBox="0 0 24 24" fill="none" stroke-width="2.6" stroke-linecap="round" aria-hidden="true">${marks}</svg>` +
      (!got ? '<span class="skc-medal-lock" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>' : '') +
      '</span>' +
      `<span class="skc-scar-name">${s.name}</span>` +
      `<span class="skc-scar-tier">${tierTxt}</span>` +
      (showProgress
        ? (multi ? `<span class="skc-scar-bar"><i style="width:${pct}%"></i></span><span class="skc-scar-next">${Math.min(v, next)} / ${next} ${s.unit}</span>` : '') + `<span class="skc-scar-how">${s.how}</span>`
        : `<span class="skc-scar-how is-max">${lvl >= s.tiers.length ? '¡Nivel máximo!' : lvl > k ? '¡Ya la subiste más!' : '¡Ya la tienes!'}</span>`) +
      '</div>';
  }).join('');
}

// Cambia el tiburon GRANDE de "Mi tiburón" por el que se toco en la escalera. El actual (o, sin
// rango, el primero) vuelve a la vista normal con todos sus datos (heroHome); los demas muestran
// su etiqueta (ya desbloqueado / candado), nivel y dato, con un boton para volver al tuyo.
function skcHeroShow(p, i, home, initial){
  const shark = document.getElementById('skcHeroShark'), info = document.getElementById('skcHeroInfo');
  if(!shark || !info || !home) return;
  const homeIdx = Math.max(0, p.rankIdx);
  document.querySelectorAll('.skc-ladder-step').forEach(x => x.classList.toggle('is-selected', Number(x.dataset.rank) === i));
  if(i === homeIdx){
    shark.innerHTML = home.shark; info.innerHTML = home.info; skcPideNado();
    shark.classList.toggle('is-empty', !!home.empty); shark.classList.remove('is-locked');
  } else {
    const r = SKC_RANKS[i];
    const open = p.isAlfaFixed || i <= p.rankIdx;
    const tag = !open ? `<span class="skc-lp-tag is-locked">🔒 Se desbloquea con ${r.need.replace(' de volumen', '')}</span>`
      : '<span class="skc-lp-tag is-done">✓ Ya lo desbloqueaste</span>';
    shark.innerHTML = skcSharkSVG(i);
    shark.classList.remove('is-empty'); shark.classList.toggle('is-locked', !open);
    info.innerHTML = tag + `<div class="skc-prog-rank">${r.name}</div>` +
      `<div class="skc-lp-level">Nivel ${i + 1} de ${SKC_RANKS.length} · ${r.need}</div><p class="skc-prog-fact">${r.fact}</p>` +
      `<button type="button" class="skc-prog-btn ghost" data-act="hero-back">← Volver a ${p.rankIdx >= 0 ? 'mi tiburón' : 'empezar'}</button>`;
  }
  if(initial) return;
  shark.classList.remove('skc-hero-swap'); void shark.offsetWidth; shark.classList.add('skc-hero-swap');
  // si el tiburon grande no se ve completo (en celular suele quedar arriba), subir hasta el
  const r = shark.getBoundingClientRect();
  if(r.top < 8 || r.bottom > innerHeight) window.scrollBy({ top: r.top - 16, behavior: 'smooth' });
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
// dic-2026 (Juan): carta tipo Pokemon - fondo de la pagina (ciudad submarina) MUY oscurecido para
// que no le robe protagonismo al tiburon, marco y detalles holograficos plateados, logo SKILLCASH
// Tools en blanco y rojo, sin la mascota.
function skcSeasonName(key){ // key 'YYYY-MM' (por defecto, el mes actual)
  const d = new Date(); const y = key ? +key.slice(0, 4) : d.getFullYear(), mi = key ? +key.slice(5, 7) - 1 : d.getMonth();
  const m = SKC_MONTHS[mi]; return m.charAt(0).toUpperCase() + m.slice(1) + ' ' + y; }
function skcImg(src){ return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; }); }
function skcHolo(ctx, x0, y0, x1, y1, a){
  // "lamina" plateada con reflejos de arcoiris suaves (como las cartas holo)
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  [['#8f9bb0', 0], ['#f4f7ff', .12], ['#b9c6dc', .22], ['#ffd6f0', .32], ['#e9f2ff', .42], ['#9fe8ff', .52],
   ['#c7cfde', .62], ['#fff3c4', .72], ['#d9c8ff', .82], ['#f4f7ff', .9], ['#8f9bb0', 1]].forEach(([c, o]) => g.addColorStop(o, c));
  ctx.globalAlpha = a == null ? 1 : a;
  return g;
}
async function skcBuildShareCanvas(rankIdx, season){
  // POR CAPAS (Juan): back = marco holo + ciudad + capa que oscurece; front = textos y QR (el tiburon va en su propia capa)
  // sobre transparente. En la ventana de compartir, entre las dos va la luz que se mueve
  // (.skc-holo-shine); la imagen que se descarga es las dos juntas (c).
  const W = 1080, H = 1512; // proporcion de carta (63x88)
  const mk = () => { const k = document.createElement('canvas'); k.width = W; k.height = H; return k; };
  const back = mk(), front = mk(), pez = mk(), c = mk(); // pez = solo el tiburon: en pantalla va aparte porque nada
  let ctx = back.getContext('2d');
  const r = SKC_RANKS[rankIdx], p = skcProgressCache;
  const name = typeof getDisplayName === 'function' ? getDisplayName(currentUser) : '';
  try{ await Promise.all(['700 40px "Space Grotesk"', '900 40px Poppins', '700 40px Caveat'].map(f => document.fonts.load(f))); }catch(e){}
  const FONT = '"Space Grotesk", Inter, sans-serif';
  const [bg, shark] = await Promise.all([skcImg('/assets/fondo/ciudad-submarina-1920.webp'), skcImg(SKC_RANK_IMG[rankIdx])]);
  const R = 54, B = 26; // radio de la carta y grosor del marco holo

  // 1) marco holografico (toda la carta) + bisel
  ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, W, H, R); ctx.clip();
  ctx.fillStyle = skcHolo(ctx, 0, 0, W, H); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
  ctx.globalAlpha = .35; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
  for(let i = -H; i < W + H; i += 90){ ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + H * .6, H); ctx.stroke(); }
  ctx.globalAlpha = 1; ctx.restore();

  // 2) interior: fondo de la pagina muy oscurecido
  const ix = B, iy = B, iw = W - 2 * B, ih = H - 2 * B;
  ctx.save(); ctx.beginPath(); ctx.roundRect(ix, iy, iw, ih, R - 14); ctx.clip();
  ctx.fillStyle = '#04070f'; ctx.fillRect(ix, iy, iw, ih);
  if(bg){ const s = Math.max(iw / bg.width, ih / bg.height), w = bg.width * s, h = bg.height * s;
    ctx.globalAlpha = .55; ctx.drawImage(bg, ix + (iw - w) / 2, iy + (ih - h) / 2, w, h); ctx.globalAlpha = 1; }
  const dk = ctx.createLinearGradient(0, iy, 0, iy + ih);
  dk.addColorStop(0, 'rgba(3,6,14,.78)'); dk.addColorStop(.5, 'rgba(3,6,14,.62)'); dk.addColorStop(1, 'rgba(3,6,14,.9)');
  ctx.fillStyle = dk; ctx.fillRect(ix, iy, iw, ih);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(ix + 6, iy + 6, iw - 12, ih - 12, R - 18); ctx.stroke();

  ctx = front.getContext('2d');
  // 3) cabecera: logo SKILLCASH Tools (blanco + rojo) y "nivel" a la derecha, como el HP de la carta
  const hy = 118;
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.font = '900 54px Poppins, ' + FONT; ctx.fillStyle = '#ffffff'; ctx.fillText('SKILL', 74, hy);
  let x = 74 + ctx.measureText('SKILL').width + 2;
  ctx.fillStyle = '#ff2f4f'; ctx.fillText('CASH', x, hy); x += ctx.measureText('CASH').width + 10;
  ctx.font = '700 62px Caveat, cursive'; ctx.fillText('Tools', x, hy + 2);
  ctx.textAlign = 'right';
  ctx.font = '600 24px ' + FONT; ctx.fillStyle = '#aeb6c6'; ctx.fillText('NIVEL', W - 74 - 100, hy);
  ctx.font = '800 58px ' + FONT; ctx.fillStyle = skcHolo(ctx, W - 180, hy - 50, W - 70, hy); ctx.fillText(`${rankIdx + 1}/${SKC_RANKS.length}`, W - 74, hy + 2); ctx.globalAlpha = 1;

  // 4) tiburon flotando directo sobre la carta (Juan: sin recuadro), con un halo suave detras
  const ax = 74, ay = 150, aw = W - 148, ah = 660;
  const glow = ctx.createRadialGradient(W / 2, ay + ah * .52, 30, W / 2, ay + ah * .52, aw * .5);
  glow.addColorStop(0, 'rgba(56,189,248,.20)'); glow.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = glow; ctx.fillRect(ax, ay, aw, ah);
  ctx.strokeStyle = 'rgba(160,220,255,.22)'; ctx.lineWidth = 3;
  [[150, 260, 16], [ax + aw - 90, 230, 24], [ax + aw - 140, 640, 11], [190, 700, 20], [560, 210, 9]].forEach(([bx, by, rad]) => { ctx.beginPath(); ctx.arc(bx, by, rad, 0, 7); ctx.stroke(); });
  if(shark){ const w = aw * 1.0, h = w * shark.height / shark.width;
    const sx = ax + (aw - w) / 2, sy = ay + (ah - h) / 2 + 10; // la posicion en pantalla es .skc-hc-tib (app.css)
    pez.getContext('2d').drawImage(shark, sx, sy, w, h);
    ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 28; ctx.shadowOffsetX = W * 2; // aqui queda solo la sombra (se dibuja por fuera)
    ctx.drawImage(shark, sx - W * 2, sy, w, h); ctx.shadowOffsetX = 0; ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; }

  // 4b) sello de la temporada (Juan: "que aparezca la fecha, como diciembre 2026"): la carta vale
  // solo para el mes en que se tiene ese tiburon
  {
    const txt = 'TEMPORADA · ' + skcSeasonName(season).toUpperCase();
    ctx.font = '700 24px ' + FONT; ctx.letterSpacing = '3px';
    const tw = ctx.measureText(txt).width + 56, th = 46, tx = (W - tw) / 2, ty = 790;
    ctx.save(); ctx.beginPath(); ctx.roundRect(tx, ty, tw, th, 23);
    ctx.fillStyle = 'rgba(6,12,26,.85)'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = skcHolo(ctx, tx, ty, tx + tw, ty + th, .95); ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1;
    ctx.textAlign = 'center'; ctx.fillStyle = '#e6ecf7'; ctx.fillText(txt, W / 2, ty + 31);
    ctx.letterSpacing = '0px';
  }
  // 5) nombre del tiburon en placa con letras plateadas
  ctx.textAlign = 'center';
  ctx.fillStyle = '#aeb6c6'; ctx.font = '600 30px ' + FONT; ctx.letterSpacing = '4px';
  ctx.fillText((name || 'Mi tiburón').toUpperCase().slice(0, 22) + ' ES', W / 2, 872);
  ctx.letterSpacing = '0px';
  ctx.font = '800 96px ' + FONT;
  ctx.fillStyle = skcHolo(ctx, W / 2 - 330, 900, W / 2 + 330, 980); ctx.fillText(r.name.toUpperCase(), W / 2, 975, W - 160); ctx.globalAlpha = 1;
  ctx.fillStyle = '#c8d0de'; ctx.font = 'italic 500 27px ' + FONT;
  ctx.fillText(r.fact.length > 70 ? r.fact.slice(0, 68) + '…' : r.fact, W / 2, 1028, W - 170);

  // 6) estadisticas en cajitas de vidrio con borde holo
  if(p){
    const cols = [['RACHA', p.streak.current + ' días'], ['CICATRICES', p.scarsEarned + '/' + SKC_SCAR_MAX], ['RANGO', (rankIdx + 1) + '/' + SKC_RANKS.length]];
    const bw = 290, bh = 140, gap = 24, sx = (W - (bw * 3 + gap * 2)) / 2, sy = 1068;
    cols.forEach(([label, val], i) => {
      const bx = sx + i * (bw + gap);
      ctx.save(); ctx.beginPath(); ctx.roundRect(bx, sy, bw, bh, 20); ctx.fillStyle = 'rgba(10,18,36,.72)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = skcHolo(ctx, bx, sy, bx + bw, sy + bh, .9); ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffffff'; ctx.font = '700 52px ' + FONT; ctx.fillText(String(val), bx + bw / 2, sy + 76);
      ctx.fillStyle = '#9aa3b5'; ctx.font = '600 22px ' + FONT; ctx.fillText(label, bx + bw / 2, sy + 112);
    });
  }

  // 7) pie: invitacion + QR
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff'; ctx.font = '700 36px ' + FONT;
  ctx.fillText('Crece conmigo en la manada', 74, 1342);
  ctx.fillStyle = '#9aa3b5'; ctx.font = '500 27px ' + FONT;
  ctx.fillText('Opera en Bitunix · juanskillcash.com', 74, 1386);
  if(await skcLoadQrLib()){
    const qr = qrcode(0, 'M'); qr.addData(SKC_REF_LINK); qr.make();
    const n = qr.getModuleCount(), box = 176, cell = box / (n + 2), qx = W - 74 - box, qy = 1256;
    ctx.save(); ctx.beginPath(); ctx.roundRect(qx - 6, qy - 6, box + 12, box + 12, 16); ctx.fillStyle = skcHolo(ctx, qx, qy, qx + box, qy + box); ctx.fill(); ctx.restore(); ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(qx, qy, box, box, 12); ctx.fill();
    ctx.fillStyle = '#050913';
    for(let y = 0; y < n; y++) for(let xx = 0; xx < n; xx++) if(qr.isDark(y, xx)) ctx.fillRect(qx + (xx + 1) * cell, qy + (y + 1) * cell, Math.ceil(cell), Math.ceil(cell));
  }
  const cx2 = c.getContext('2d'); cx2.drawImage(back, 0, 0); cx2.drawImage(front, 0, 0); cx2.drawImage(pez, 0, 0);
  c.skcLayers = { back, front };
  return c;
}
// MAZO de cartas (Juan, dic-2026: "que uno pueda coleccionar las cartas... ver el mazo, atrás,
// adelante, con animación"). TEMPORADAS: un mazo por mes (p.seasons, del historial) con filtro de
// año y mes. Regla de Juan: solo las cartas VIGENTES este mes (su tiburon del mes
// y los de abajo) se ven completas y se pueden descargar/compartir; las demas salen bocabajo con
// candado (aunque alguna vez las haya tenido). Cada carta lleva el sello de la temporada (mes/año).
// Las cartas se dibujan a medida que se necesitan (cache por nivel).
const skcCardCache = {};
function skcCardFor(i, season){
  const k = (season || '') + '|' + i;
  return skcCardCache[k] || (skcCardCache[k] = skcBuildShareCanvas(i, season).then(canvas => ({
    canvas,
    // para mostrar en el mazo: webp (mucho mas rapido de generar que png); la imagen para
    // descargar/compartir se hace SOLO cuando se pide (skcCardFile)
    back: canvas.skcLayers.back.toDataURL('image/webp', .9), front: canvas.skcLayers.front.toDataURL('image/webp', .92),
    name: `tiburon-${SKC_RANKS[i].short.toLowerCase().replace(/\s+/g, '-')}-${season || 'actual'}-skillcash.png`,
  })));
}
async function skcCardFile(d){
  if(!d.file){
    d.url = d.canvas.toDataURL('image/png'); // data: y no blob: (CSP img-src)
    d.file = new File([await new Promise(res => d.canvas.toBlob(res, 'image/png'))], d.name, { type: 'image/png' });
  }
  return d;
}
async function skcOpenShareCard(rankIdx){
  const p = skcProgressCache || {};
  const N = SKC_RANKS.length;
  const curMonth = p.month || new Date().toISOString().slice(0, 7);
  // temporadas: la actual + los meses pasados en que tuvo tiburon (mas nuevo primero)
  const seasons = [{ month: curMonth, rank: Math.max(0, rankIdx) }, ...(p.seasons || []).filter(x => x.month !== curMonth)]
    .sort((x, y) => y.month.localeCompare(x.month));
  let season = seasons[0], owned = season.rank, cur = owned, cards = [];
  await skcCardFor(cur, season.month);
  const ov = document.createElement('div');
  ov.className = 'share-card-overlay skc-share-top';
  const years = [...new Set(seasons.map(x => x.month.slice(0, 4)))];
  ov.innerHTML = '<div class="share-card-panel skc-deck-panel" role="dialog" aria-label="Mi colección de cartas">' +
    '<div class="skc-deck-head"><b>Mi colección</b><span class="skc-deck-count"></span></div>' +
    (seasons.length > 1
      ? '<div class="skc-seasons">' + (years.length > 1 ? `<div class="skc-season-years">${years.map((y, i) => `<button type="button" data-year="${y}" class="${i ? '' : 'is-on'}">${y}</button>`).join('')}</div>` : '') +
        '<div class="skc-season-months"></div></div>'
      : '') +
    '<div class="skc-deck"><button type="button" class="skc-deck-nav prev" data-act="prev" aria-label="Carta anterior">‹</button><div class="skc-deck-stage"></div><button type="button" class="skc-deck-nav next" data-act="next" aria-label="Carta siguiente">›</button></div>' +
    '<div class="skc-deck-dots"></div>' +
    '<div class="share-card-actions"><button type="button" data-act="close">Cerrar</button><button type="button" data-act="download">Descargar</button>' +
    '<button type="button" class="primary" data-act="share">Compartir</button></div>' +
    '<p class="share-card-note">Súbela a tus historias o estados: el QR lleva al registro de Bitunix de la manada.</p></div>';
  const stage = ov.querySelector('.skc-deck-stage'), dots = ov.querySelector('.skc-deck-dots');
  const dlBtn = ov.querySelector('[data-act="download"]'), shareBtn = ov.querySelector('[data-act="share"]');
  const canShareFiles = !!(navigator.canShare && navigator.canShare({ files: [new File([''], 'x.png', { type: 'image/png' })] }));
  const monthsBox = ov.querySelector('.skc-season-months');
  function paintMonths(year){
    if(!monthsBox) return;
    monthsBox.innerHTML = seasons.filter(x => x.month.startsWith(year)).map(x =>
      `<button type="button" data-season="${x.month}" class="${x.month === season.month ? 'is-on' : ''}">${SKC_MONTHS[+x.month.slice(5, 7) - 1].slice(0, 3)}<i>${SKC_RANKS[x.rank].short}</i></button>`).join('');
  }
  const fill = async i => {
    const el = cards[i]; if(!el || i > owned || el.dataset.ready) return;
    el.dataset.ready = '1';
    const key = season.month, d = await skcCardFor(i, key);
    if(key !== season.month) return; // cambio de temporada mientras se dibujaba
    el.querySelector('.skc-hc-back').src = d.back; el.querySelector('.skc-hc-front').src = d.front;
    el.dataset.loaded = '1';
  };
  function show(i){
    cur = Math.max(0, Math.min(N - 1, i));
    cards.forEach((el, k) => {
      const off = k - cur;
      el.className = el.className.replace(/\s?is-(active|next|next2|prev|gone-left|gone-right)/g, '');
      el.classList.add(off === 0 ? 'is-active' : off === 1 ? 'is-next' : off === 2 ? 'is-next2' : off === -1 ? 'is-prev' : off < 0 ? 'is-gone-left' : 'is-gone-right');
    });
    dots.querySelectorAll('[data-dot]').forEach(d => d.classList.toggle('is-on', +d.dataset.dot === cur));
    ov.querySelector('.prev').disabled = cur === 0; ov.querySelector('.next').disabled = cur === N - 1;
    const mine = cur <= owned;
    dlBtn.disabled = !mine; shareBtn.disabled = !mine;
    shareBtn.style.display = canShareFiles ? '' : 'none';
    [cur, cur + 1, cur - 1].forEach(fill);
  }
  function loadSeason(sz){
    season = sz; owned = sz.rank;
    ov.querySelector('.skc-deck-count').textContent = `${skcSeasonName(sz.month)} · ${owned + 1} de ${N} cartas`;
    stage.innerHTML = SKC_RANKS.map((r, i) => i <= owned
      ? `<div class="skc-deck-card skc-holo-card" data-i="${i}"><img class="skc-hc-back" alt="Carta ${r.name}"><span class="skc-holo-shine" aria-hidden="true"></span><img class="skc-hc-front" alt=""><span class="skc-hc-tib">${skcSharkSVG(i)}</span></div>`
      : `<div class="skc-deck-card skc-card-locked" data-i="${i}"><div class="skc-cl-shark">${skcSharkSVG(i)}</div><div class="skc-cl-lock">🔒</div><b>${r.name}</b><span>${sz.month === curMonth ? 'Se desbloquea con ' + r.need : 'No la tuviste en ' + skcSeasonName(sz.month)}</span></div>`).join('');
    cards = [...stage.querySelectorAll('.skc-deck-card')];
    dots.innerHTML = SKC_RANKS.map((r, i) => `<button type="button" class="${i <= owned ? 'is-owned' : ''}" data-dot="${i}" aria-label="${r.name}"></button>`).join('');
    paintMonths(sz.month.slice(0, 4));
    show(owned);
  }
  // inclinacion holo, deslizar y teclado
  stage.addEventListener('pointermove', e => {
    const holo = cards[cur]; if(!holo || !holo.classList.contains('skc-holo-card')) return;
    const b = holo.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
    holo.style.setProperty('--rx', ((.5 - py) * 12).toFixed(2) + 'deg'); holo.style.setProperty('--ry', ((px - .5) * 12).toFixed(2) + 'deg');
  });
  stage.addEventListener('pointerleave', () => cards.forEach(c => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }));
  let sx = null;
  stage.addEventListener('pointerdown', e => { sx = e.clientX; });
  stage.addEventListener('pointerup', e => { if(sx == null) return; const dx = e.clientX - sx; sx = null; if(Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); });
  const onKey = e => { if(e.key === 'ArrowRight') show(cur + 1); else if(e.key === 'ArrowLeft') show(cur - 1); else if(e.key === 'Escape') close(); };
  const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
  document.addEventListener('keydown', onKey);
  ov.addEventListener('click', async e => {
    if(e.target === ov) return close();
    const t = e.target.closest('[data-act],[data-dot],[data-season],[data-year],.skc-deck-card');
    if(!t) return;
    if(t.dataset.year){ ov.querySelectorAll('[data-year]').forEach(y => y.classList.toggle('is-on', y === t)); const first = seasons.find(x => x.month.startsWith(t.dataset.year)); if(first) loadSeason(first); return; }
    if(t.dataset.season){ const sz = seasons.find(x => x.month === t.dataset.season); if(sz && sz !== season) loadSeason(sz); return; }
    if(t.dataset.dot != null) return show(+t.dataset.dot);
    if(t.classList.contains('skc-deck-card')){ const k = +t.dataset.i; if(k !== cur) show(k); return; }
    const act = t.dataset.act;
    if(act === 'close') close();
    else if(act === 'prev') show(cur - 1);
    else if(act === 'next') show(cur + 1);
    else if(act === 'download' && cur <= owned){ const d = await skcCardFile(await skcCardFor(cur, season.month)); const a = document.createElement('a'); a.href = d.url; a.download = d.file.name; a.click(); }
    else if(act === 'share' && cur <= owned){ const d = await skcCardFile(await skcCardFor(cur, season.month)); try{ await navigator.share({ files: [d.file], text: `Soy ${SKC_RANKS[cur].name} en SkillCash 🦈 ${SKC_REF_LINK}` }); }catch(err){} }
  });
  document.body.appendChild(ov);
  loadSeason(season);
}

/* ---- la tarjeta del menu abre "Mi Progreso" (y los tiburones de la escalera de La Guarida
   se dibujan con el mismo SVG, si esa seccion existe en la pagina) ---- */