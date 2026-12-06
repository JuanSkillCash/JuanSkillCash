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
    '<section class="skc-plate"><h3 class="skc-prog-h is-first">Mi tiburón</h3><div class="skc-prog-hero">' +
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
    (p.rankIdx >= 0 || currentUser?.id === OWNER_USER_ID ? '<div class="skc-prog-actions">' +
      (p.rankIdx >= 0 ? '<button type="button" class="skc-prog-btn" data-act="share">Compartir mi tiburón</button>' : '') +
      (currentUser?.id === OWNER_USER_ID ? '<button type="button" class="skc-prog-btn ghost" data-act="demo">Ver animación de evolución (prueba)</button>' : '') +
      '</div>' : '');
  const skcActions = html.slice(html.lastIndexOf('<div class="skc-prog-actions">'));
  if(html.includes('<div class="skc-prog-actions">')) html = html.slice(0, html.lastIndexOf('<div class="skc-prog-actions">'));

  // ---- 2. escalera de tiburones, DENTRO de la misma placa "Mi tiburón" (Juan, dic-2026: "no que
  // me cree otro abajo... seleccionarlo y que me cambie el tiburón grande"): tocar uno cambia el
  // tiburon grande de arriba (skcHeroShow); los que faltan salen como silueta con su candado.
  html += '<div class="skc-ladder-cap">Así crece tu tiburón · toca uno para verlo</div><div class="skc-ladder">';
  SKC_RANKS.forEach((r, i) => {
    const state = i < p.rankIdx ? 'is-done' : i === p.rankIdx ? 'is-current' : 'is-locked';
    html += `<button type="button" class="skc-ladder-step ${state}" data-rank="${i}" style="--s:${(0.5 + i * 0.083).toFixed(3)}">` +
      `<span class="skc-ladder-shark">${skcSharkSVG(i)}</span>` +
      `<span class="skc-ladder-name">${r.short}</span><span class="skc-ladder-need">${r.need}</span>` +
      (i === p.rankIdx ? '<span class="skc-ladder-you">Tú</span>' : '') + '</button>';
  });
  html += '</div>' +
    '<p class="skc-prog-note"><b>Mes vencido:</b> lo que operas en un mes es tu tiburón durante todo el mes siguiente. El volumen no se acumula: cada mes empieza en cero. En tu primer mes, tu tiburón sube en vivo. Tu foto de perfil lleva el marco de tu tiburón.</p>' +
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
  html += '<section class="skc-plate skc-streak"><h3 class="skc-prog-h is-first">Racha</h3><div class="skc-streak-grid">' +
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
  html += `<section class="skc-plate"><h3 class="skc-prog-h is-first">Cicatrices de Batalla <span class="skc-prog-count">${p.scarsEarned} / ${SKC_SCAR_MAX}</span></h3>` +
    '<div class="skc-scar-filters" role="tablist">' + chips.map(([k, n, c], i) =>
      `<button type="button" class="skc-scar-filter${i === 0 ? ' is-on' : ''}${+k ? ' m-' + k : ''}" data-scar-filter="${k}" role="tab" aria-selected="${i === 0}">${n} <b>${c}</b></button>`).join('') +
    `</div><div class="skc-scars" id="skcScars">${skcScarsHTML(p, 'all')}</div></section>`;

  // ---- 5. clasificacion mundial (rango, cicatrices y racha; NUNCA volumen). Se llena aparte
  // (skcLoadLeaderboard) para no frenar el resto de la pagina.
  html += '<section class="skc-plate"><h3 class="skc-prog-h is-first">Clasificación mundial <span class="skc-prog-count">la manada</span></h3>' +
    '<div class="skc-lb" id="skcLb"><div class="skc-prog-loading">Cargando la manada…</div></div>' +
    '<p class="skc-prog-note">Orden: tiburón del mes, después Cicatrices de Batalla y después mejor racha. Aquí nunca se muestra el volumen de nadie.</p></section>';

  body.innerHTML = html;
  const heroHome = { shark: document.getElementById('skcHeroShark')?.innerHTML, info: document.getElementById('skcHeroInfo')?.innerHTML,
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
  if(error || !Array.isArray(data)){
    box.innerHTML = '<div class="skc-lb-msg">La clasificación mundial se abre muy pronto.</div>';
    return;
  }
  if(!data.length){ box.innerHTML = '<div class="skc-lb-msg">Todavía no hay nadie en la manada.</div>'; return; }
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
    shark.innerHTML = home.shark; info.innerHTML = home.info;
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
  const hero = shark.closest('.skc-prog-hero');
  if(hero && hero.getBoundingClientRect().top < 0) hero.scrollIntoView({ behavior:'smooth', block:'start' });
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
  const img = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = SKC_RANK_IMG[rankIdx]; });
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