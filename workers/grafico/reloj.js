// Reloj: un solo objeto que guarda las alertas de todos y las vigila cada 15 segundos, tambien con la pagina cerrada.
//   personas: a quien se le puede escribir (chat y permiso) y su lista completa de alertas (para verla igual en todos sus aparatos).
//   vigila: las que pidieron Telegram y se pueden vigilar. est = { k: fuente elegida (-1 = ninguna sirve), arm, ult, barra }
//   disparos: lo que ya aviso (la pagina lo muestra al volver a entrar). cola: avisos que Telegram no recibio y hay que repetir.
import { DurableObject } from 'cloudflare:workers';
import './ventana.js';
import './indicadores.js';
import './indicadores-osc.js';
import './indicadores-mas.js';
import { vigilable, cumple, enVela, reglas, NIVEL, TF, TOPES } from './reglas.js';
import { fuentes, precios, velas } from './precios.js';
import { cifra, descifra, githubOIDC, esc, manda } from './aviso.js';

const CADA = 15e3, SEPARA = 5 * 6e4, DIA = 864e5, CADUCA = 90 * DIA, TOPE_DIA = 80, PAGINA = 'https://juanskillcash.com/herramientas/grafico-pro';
const j = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
const lee = (s, d) => { try { const x = JSON.parse(s); return x == null ? d : x; } catch (e) { return d; } }; // JSON.parse(null) da null, no un error
const num = v => v >= 1000 ? v.toLocaleString('en-US', { maximumFractionDigits: 2 }) : v >= 1 ? String(+v.toFixed(4)) : String(+v.toPrecision(5));

export class Reloj extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.st = ctx.storage; this.V = new Map(); this.P = new Map(); this.prev = {}; this.ciclo = {}; this.minuto = 0;
    ctx.blockConcurrencyWhile(async () => {
      for (const t of ['personas(uid TEXT PRIMARY KEY, chat TEXT, si INTEGER, visto INTEGER, rev INTEGER, lista TEXT, nota TEXT)', 'vigila(uid TEXT, id TEXT, datos TEXT, est TEXT, PRIMARY KEY(uid, id))',
        'disparos(uid TEXT, id TEXT, t INTEGER, precio REAL, de TEXT, sym TEXT, txt TEXT, tg INTEGER)', 'cola(n INTEGER PRIMARY KEY AUTOINCREMENT, uid TEXT, html TEXT, t INTEGER, intentos INTEGER)', 'vars(k TEXT PRIMARY KEY, v TEXT)']) this.sql.exec('CREATE TABLE IF NOT EXISTS ' + t);
      this.sql.exec('CREATE INDEX IF NOT EXISTS disparos_uid ON disparos(uid, t)');
      this.prev = lee(this.var('prev'), {}); this.sql.exec('SELECT uid, chat, si, visto, nota FROM personas').toArray().forEach(p => this.P.set(p.uid, p));
      this.sql.exec('SELECT * FROM vigila').toArray().forEach(r => { const a = lee(r.datos); if (a) this.V.set(r.uid + '|' + r.id, { uid: r.uid, a, est: lee(r.est, {}) }); });
      this.V.forEach(x => { const f = this.fuente(x); if (f) x.antes = this.prev[f.f + '|' + f.s]; });
      if (this.vivas().length && await this.st.getAlarm() == null) await this.st.setAlarm(Date.now() + 1000);
    });
  }
  ahora() { return Date.now(); } // las pruebas la cambian
  var(k, v) { if (v === undefined) { const r = this.sql.exec('SELECT v FROM vars WHERE k = ?', k).toArray()[0]; return r ? r.v : null; } this.sql.exec('INSERT INTO vars(k, v) VALUES(?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v', k, v); }
  fuente(x) { const L = fuentes(x.a.sym, x.a.nat); return x.est.k === -1 ? null : L[x.est.k || 0] || null; }

  async fetch(req) {
    const u = new URL(req.url), uid = req.headers.get('x-uid'), b = req.method === 'POST' ? await req.json() : {};
    switch (u.pathname) {
      case '/salud': return this.salud();
      case '/tg-config': return this.conecta(b);
      case '/lee': return j(this.lista(uid, b));
      case '/alertas': return this.guarda(uid, b);
      case '/persona': return j(await this.persona(uid, b));
      case '/disparo': return j(await this.desdePagina(uid, b));
      case '/prueba': return j(await this.prueba(uid));
      case '/borra': for (const t of ['personas', 'vigila', 'disparos', 'cola']) this.sql.exec('DELETE FROM ' + t + ' WHERE uid = ?', uid); this.P.delete(uid); for (const k of [...this.V.keys()]) if (k.startsWith(uid + '|')) this.V.delete(k); return j({ ok: true });
    }
    return j({ ok: false }, 404);
  }
  /* la mira el vigilante: mientras haya alertas, la ultima ronda tiene que ser de hace poco */
  salud() {
    const ult = +this.var('ronda') || 0, hace = ult ? Math.round((this.ahora() - ult) / 1000) : null, V = this.vivas(), n = V.length, tarde = n > 0 && (hace == null || hace > 180), bot = !!this.var('tg'), falla = lee(this.var('fallas'), {});
    const caidas = Object.keys(falla).filter(k => falla[k] >= 20); // 5 minutos seguidos sin precios de esa fuente
    return j({ ok: !tarde && bot && !caidas.length, alertas: n, personas: new Set(V.map(x => x.uid)).size, hace_s: hace, telegram: bot, caidas, cola: this.sql.exec('SELECT COUNT(*) AS n FROM cola').toArray()[0].n });
  }
  async conecta(b) {
    const p = await githubOIDC(b.oidc, 'skillcash-grafico').catch(() => null);
    if (!p || p.repository !== 'JuanSkillCash/JuanSkillCash' || p.ref !== 'refs/heads/main' || !String(p.workflow_ref || '').includes('/.github/workflows/configurar-avisos-telegram.yml@')) return j({ ok: false, error: 'no autorizado' }, 403);
    if (!/^\d+:[\w-]{30,}$/.test(String(b.token || ''))) return j({ ok: false, error: 'token raro' }, 400);
    this.var('tg', JSON.stringify(await cifra(this.env.CLAVE, { token: String(b.token) }))); this.token = String(b.token);
    return j({ ok: true, sent: b.chat ? await manda(this.token, b.chat, '📈 <b>Gráfico Pro ya puede avisar por Telegram</b>\nLas alertas que marques con Telegram te llegan aunque tengas la página cerrada.') : null });
  }
  async bot() { if (!this.token) { const g = lee(this.var('tg')); if (g) this.token = (await descifra(this.env.CLAVE, g)).token; } return this.token || null; }

  /* ---- lista de alertas de una persona ---- */
  fila(uid) { return this.sql.exec('SELECT * FROM personas WHERE uid = ?', uid).toArray()[0] || null; }
  lista(uid, b) {
    const p = this.fila(uid), hoy = this.ahora(); if (p) { this.sql.exec('UPDATE personas SET visto = ? WHERE uid = ?', hoy, uid); const m = this.P.get(uid); if (m) m.visto = hoy; }
    const rev = p ? p.rev || 0 : 0, sin = [...this.V.values()].filter(x => x.uid === uid && x.est.k === -1).map(x => x.a.id);
    return { ok: true, rev, lista: rev !== (b.rev || 0) ? lee(p && p.lista, []) : undefined, sinPrecio: sin, tg: { si: !!(p && p.si), chat: !!(p && p.chat), nota: p && p.nota || '' },
      disparos: this.sql.exec('SELECT id, t, precio, de, sym, txt, tg FROM disparos WHERE uid = ? AND t > ? ORDER BY t DESC LIMIT 60', uid, +b.desde || hoy - 7 * DIA).toArray() };
  }
  guarda(uid, b) {
    if (!Array.isArray(b.lista) || b.lista.length > TOPES.alertas || JSON.stringify(b.lista).length > 4e5) return j({ ok: false, error: 'lista' }, 400);
    const p = this.fila(uid), rev = p ? p.rev || 0 : 0;
    if (rev !== (b.rev || 0)) return j({ ok: false, error: 'cambio', rev, lista: lee(p.lista, []) }, 409);
    this.pon(uid, b.lista, rev + 1); this.arma(uid, b.lista);
    return j({ ok: true, rev: rev + 1, sinPrecio: [...this.V.values()].filter(x => x.uid === uid && x.est.k === -1).map(x => x.a.id) });
  }
  pon(uid, lista, rev) {
    this.sql.exec('INSERT INTO personas(uid, si, visto, rev, lista) VALUES(?, 0, ?, ?, ?) ON CONFLICT(uid) DO UPDATE SET visto = excluded.visto, rev = excluded.rev, lista = excluded.lista', uid, this.ahora(), rev, JSON.stringify(lista));
    if (!this.P.has(uid)) this.P.set(uid, this.fila(uid));
  }
  /* pasa a "vigila" lo que se puede vigilar; una alerta que cambio empieza de nuevo */
  arma(uid, lista) {
    const quiere = new Map(); let ind = 0;
    for (const a of lista) { const v = vigilable(a); if (!v || quiere.size >= TOPES.porTelegram || v.cond === 'rule' && ++ind > TOPES.conIndicador) continue; quiere.set(v.id, v); }
    for (const [k, x] of [...this.V]) if (x.uid === uid && !quiere.has(x.a.id)) { this.V.delete(k); this.sql.exec('DELETE FROM vigila WHERE uid = ? AND id = ?', uid, x.a.id); }
    const huella = a => JSON.stringify([a.sym, a.cond, a.p1, a.p2, a.base, a.geo, a.tf, a.rules, a.join, a.inds]);
    quiere.forEach((a, id) => {
      const k = uid + '|' + id, x = this.V.get(k), igual = x && huella(x.a) === huella(a);
      const n = igual ? Object.assign(x, { a }) : { uid, a, est: {}, antes: a.ref != null && this.ahora() - a.refT < 6e4 ? a.ref : undefined, nueva: this.ahora() };
      this.V.set(k, n); this.sql.exec('INSERT INTO vigila(uid, id, datos, est) VALUES(?, ?, ?, ?) ON CONFLICT(uid, id) DO UPDATE SET datos = excluded.datos, est = excluded.est', uid, id, JSON.stringify(a), JSON.stringify(n.est));
    });
    this.despierta();
  }
  despierta() { if (this.vivas().length) this.ctx.waitUntil((async () => { const t = await this.st.getAlarm(); if (t == null || t > this.ahora() + CADA) { this.var('ronda', String(this.ahora())); await this.st.setAlarm(this.ahora() + 1500); } })()); }
  est(x) { this.sql.exec('UPDATE vigila SET est = ? WHERE uid = ? AND id = ?', JSON.stringify(x.est), x.uid, x.a.id); }
  /* permiso y chat: los comprueba worker.js con la sesion de la persona */
  async persona(uid, b) {
    this.sql.exec('INSERT INTO personas(uid, chat, si, visto, rev, lista, nota) VALUES(?, ?, ?, ?, 0, ?, ?) ON CONFLICT(uid) DO UPDATE SET chat = excluded.chat, si = excluded.si, visto = excluded.visto, nota = excluded.nota', uid, b.chat || null, b.si && b.chat ? 1 : 0, this.ahora(), '[]', '');
    const p = this.fila(uid); this.P.set(uid, p); this.despierta(); return { ok: true, si: !!p.si, chat: !!p.chat, nota: '' };
  }
  async prueba(uid) {
    const p = this.P.get(uid); if (!p || !p.si || !p.chat) return { ok: false, error: 'sin-permiso' };
    if (this.ahora() - (p.probo || 0) < 6e4) return { ok: false, error: 'espera' }; p.probo = this.ahora();
    const t = await this.bot(); if (!t) return { ok: false, error: 'sin-bot' };
    const r = await manda(t, p.chat, '🔔 <b>Prueba de Gráfico Pro</b>\nAsí te van a llegar tus alertas, aunque tengas la página cerrada.'); if (r === 'bloqueado') this.apaga(p.uid || uid); return { ok: r === 'ok', error: r };
  }
  apaga(uid) { const nota = 'bloqueado'; this.sql.exec('UPDATE personas SET si = 0, nota = ? WHERE uid = ?', nota, uid); const p = this.P.get(uid); if (p) { p.si = 0; p.nota = nota; } }

  /* ---- la ronda ---- */
  async alarm() {
    const t = this.ahora(); if (this.vivas().length || this.sql.exec('SELECT 1 FROM cola LIMIT 1').toArray().length) await this.st.setAlarm(t + CADA); // primero la siguiente: si algo falla, el reloj sigue
    try { await this.ronda(t); } catch (e) { console.log('ronda: ' + (e && e.stack || e)); }
    this.var('ronda', String(this.ahora()));
  }
  vivas() { const lim = this.ahora() - CADUCA; return [...this.V.values()].filter(x => { const p = this.P.get(x.uid); return p && p.si && p.visto > lim; }); }
  async ronda(t) {
    const L = this.vivas(), prev = {}, fallas = lee(this.var('fallas'), {}), F = {};
    L.forEach(x => { if (x.est.k == null) fuentes(x.a.sym, x.a.nat).forEach(f => { (F[f.f] = F[f.f] || new Set()).add(f.s); }); else { const f = this.fuente(x); if (f) (F[f.f] = F[f.f] || new Set()).add(f.s); } });
    const hay = {}; await Promise.all(Object.keys(F).map(async f => { try { hay[f] = await precios(f, [...F[f]]); fallas[f] = 0; } catch (e) { fallas[f] = (fallas[f] || 0) + 1; console.log(f + ': ' + (e && e.message)); } }));
    Object.keys(fallas).forEach(f => { if (!F[f]) delete fallas[f]; });
    for (const x of L) if (x.est.k == null) this.elige(x, hay, t);
    for (const x of L) { // precio de ahora
      const f = this.fuente(x), p = f && hay[f.f] && hay[f.f].get(f.s); if (!(p > 0)) continue;
      if (x.a.cond !== 'rule') { const si = cumple(x.a, x.antes, p, t / 1000); if (NIVEL.includes(x.a.cond)) { if (!si) { if (x.est.arm === false) { x.est.arm = true; this.est(x); } } else if (x.est.arm !== false) { x.est.arm = false; await this.dispara(x, p, f, t); } } else if (si) await this.dispara(x, p, f, t); }
      x.antes = p; prev[f.f + '|' + f.s] = p;
    }
    const m = Math.floor(t / 6e4); if (m !== this.minuto) { this.minuto = m; await this.mechas(L.filter(x => x.a.cond !== 'rule' && this.V.get(x.uid + '|' + x.a.id) === x), m, t); }
    await this.conIndicador(L.filter(x => x.a.cond === 'rule'), t);
    this.prev = prev; this.var('prev', JSON.stringify(prev)); this.var('fallas', JSON.stringify(fallas)); await this.repite(t);
    if (m % 60 === 0) this.sql.exec('DELETE FROM disparos WHERE t < ?', t - 30 * DIA);
  }
  /* la primera fuente que tiene ese par y cuyo precio se parece al que veia la persona (otra moneda con la misma sigla no cuenta) */
  elige(x, hay, t) {
    const L = fuentes(x.a.sym, x.a.nat); let falto = false;
    for (let k = 0; k < L.length; k++) { const f = L[k]; if (!hay[f.f]) { falto = true; continue; } const p = hay[f.f].get(f.s); if (!(p > 0)) continue; if (f.otro && x.a.ref > 0 && t - x.a.refT < 9e4 && Math.abs(p / x.a.ref - 1) > 0.05) continue; x.est.k = k; if (x.antes == null || f.otro) x.antes = p; this.est(x); return; }
    if (!falto) { x.est.k = -1; this.est(x); }
  }
  async mechas(L, m, t) {
    const G = new Map(); L.forEach(x => { const f = this.fuente(x); if (f) { const k = f.f + '|' + f.s; (G.get(k) || G.set(k, { f, xs: [] }).get(k)).xs.push(x); } });
    await Promise.all([...G.values()].slice(0, 45).map(async ({ f, xs }) => {
      let v; try { v = (await velas(f.f, f.s, '1m', 3)).find(q => q.time === (m - 1) * 60); } catch (e) { return; } if (!v) return;
      for (const x of xs) { if (v.time * 1000 < Math.max(x.a.desde, x.nueva || 0) || NIVEL.includes(x.a.cond) && x.est.arm === false || x.est.ult && t - x.est.ult < 15e4) continue; const p = enVela(x.a, v); if (p != null) { if (NIVEL.includes(x.a.cond)) x.est.arm = false; await this.dispara(x, p, f, t); } }
    }));
  }
  async conIndicador(L, t) {
    const G = new Map(); L.forEach(x => { const f = this.fuente(x); if (f) { const k = f.f + '|' + f.s + '|' + x.a.tf; (G.get(k) || G.set(k, { f, tf: x.a.tf, xs: [] }).get(k)).xs.push(x); } });
    for (const [k, { f, tf, xs }] of G) {
      const c = Math.floor((t - 4000) / Math.min(TF[tf], DIA)); if (this.ciclo[k] === c) continue; // solo cuando acaba de cerrar una vela
      const ms = TF[tf], tarde = (t - 4000) % Math.min(ms, DIA) > 6e4; // un minuto despues del cierre ya no se insiste mas
      let bars; try { bars = await velas(f.f, f.s, tf, 1000); } catch (e) { console.log('velas ' + k + ': ' + (e && e.message)); if (tarde) this.ciclo[k] = c; continue; }
      let n = bars.length - 1; while (n >= 0 && bars[n].time * 1000 + ms > t) n--; // la ultima CERRADA
      if (!tarde && ms <= DIA && (n < 0 || bars[n].time * 1000 < Math.floor(t / ms) * ms - ms)) continue; // el exchange todavia no la entrega: en la proxima vuelta
      this.ciclo[k] = c; if (n < 30) continue; const v = bars[n];
      for (const x of xs) {
        const vieja = Math.max(x.a.barra || 0, x.est.barra || 0); if (v.time <= vieja || v.time * 1000 + TF[tf] < x.a.desde) continue;
        let si = null; try { si = reglas(x.a, bars, n, await this.sale(x.a, bars, f)); } catch (e) { console.log('indicador: ' + (e && e.message)); }
        x.est.barra = v.time; this.est(x); if (si) await this.dispara(x, v.close, f, t);
      }
    }
  }
  /* los mismos calculos de la pagina (assets/js/grafico-pro/indicadores*.js), con las velas de aqui */
  async sale(a, bars, f) {
    const D = globalThis.GPIndicadores.DEFS, mayor = {}, sale = {}, ms = s => { const m = /^(\d{1,3})([mhdw])$/.exec(s || ''); return m ? m[1] * { m: 6e4, h: 36e5, d: 864e5, w: 6048e5 }[m[2]] : 0; };
    for (let vuelta = 0; vuelta < 2; vuelta++) {
      const faltan = new Set(), ctx = { ms: () => TF[a.tf], ext: () => ({ state: 'none', rows: [] }), htfComplete: () => false, htf: tf => ms(tf) <= TF[a.tf] ? 'chart' : mayor[tf] || (faltan.add(tf), null) };
      for (const id in a.inds) { const I = a.inds[id], d = Object.hasOwn(D, I.type) && D[I.type]; if (d) sale[id] = d.calc(bars, Object.assign(Object.fromEntries((d.params || []).map(p => [p.key, p.def])), globalThis.GPIndicadores.limpiaParams(I.type, I.params)), ctx); }
      if (!faltan.size) break; for (const tf of faltan) mayor[tf] = TF[tf] ? await velas(f.f, f.s, tf, 1000).catch(() => null) : null;
    }
    return sale;
  }

  /* ---- avisar ---- */
  async dispara(x, precio, f, t, desdePagina) {
    const { uid, a } = x; if (x.est.ult && t - x.est.ult < (a.cada ? SEPARA : 6e4)) return false;
    x.est.ult = t; if (a.cada) this.est(x); else { this.V.delete(uid + '|' + a.id); this.sql.exec('DELETE FROM vigila WHERE uid = ? AND id = ?', uid, a.id); }
    if (!desdePagina) { const p = this.fila(uid), L = lee(p && p.lista, []), al = L.find(q => q && String(q.id) === a.id); if (al) { al.fired = (al.fired || 0) + 1; al.lastFired = t; if (!a.cada) al.on = false; this.pon2(uid, L, (p.rev || 0) + 1); } }
    const per = this.P.get(uid), hoy = this.sql.exec('SELECT COUNT(*) AS n FROM disparos WHERE uid = ? AND tg = 1 AND t > ?', uid, t - DIA).toArray()[0].n, puede = per && per.si && per.chat && hoy < TOPE_DIA;
    this.sql.exec('INSERT INTO disparos(uid, id, t, precio, de, sym, txt, tg) VALUES(?, ?, ?, ?, ?, ?, ?, ?)', uid, a.id, t, precio, f ? f.de : '', a.sym, a.txt, puede ? 1 : 0);
    if (!puede) return false;
    const html = '🔔 <b>' + esc(a.nombre) + '</b>: ' + esc(a.txt || 'se cumplió tu alerta') + '\nPrecio: <b>' + num(precio) + '</b>' + (f && f.otro ? ' (de ' + esc(f.de) + ')' : '') + (a.msg ? '\n📝 ' + esc(a.msg) : '') +
      '\n<a href="' + PAGINA + '?s=' + encodeURIComponent(a.sym) + (a.tf ? '&amp;tf=' + a.tf : '') + '">Abrir el gráfico</a>' + (a.cada ? '' : '\n<i>Era de una sola vez: ya quedó apagada.</i>') + (hoy === TOPE_DIA - 1 ? '\n<i>Hoy ya te mandé ' + TOPE_DIA + ' avisos: no te escribo más hasta mañana.</i>' : '');
    await this.escribe(uid, html, t); return true;
  }
  pon2(uid, L, rev) { this.sql.exec('UPDATE personas SET lista = ?, rev = ? WHERE uid = ?', JSON.stringify(L), rev, uid); }
  async escribe(uid, html, t) {
    const p = this.P.get(uid), tok = await this.bot().catch(() => null), r = tok && p && p.chat ? await manda(tok, p.chat, html) : 'luego';
    if (r === 'bloqueado') this.apaga(uid); else if (r === 'luego') { this.sql.exec('INSERT INTO cola(uid, html, t, intentos) VALUES(?, ?, ?, 1)', uid, html, t); if (await this.st.getAlarm() == null) await this.st.setAlarm(this.ahora() + CADA); }
    return r;
  }
  async repite(t) {
    const tok = await this.bot().catch(() => null); if (!tok) return;
    for (const q of this.sql.exec('SELECT * FROM cola ORDER BY n LIMIT 10').toArray()) { const p = this.P.get(q.uid), r = !p || !p.si || !p.chat || t - q.t > 36e5 || q.intentos > 40 ? 'ok' : await manda(tok, p.chat, q.html + '\n<i>(llegó tarde: ' + Math.max(1, Math.round((t - q.t) / 6e4)) + ' min)</i>');
      if (r === 'bloqueado') this.apaga(q.uid); if (r === 'luego') this.sql.exec('UPDATE cola SET intentos = intentos + 1 WHERE n = ?', q.n); else this.sql.exec('DELETE FROM cola WHERE n = ?', q.n); }
  }
  /* la pagina (abierta) la vio primero: Telegram sale de una y el reloj no la repite */
  async desdePagina(uid, b) {
    const x = this.V.get(uid + '|' + String(b.id)); if (!x || !(+b.precio > 0)) return { ok: true, ya: true };
    if (NIVEL.includes(x.a.cond)) { if (x.est.arm === false) return { ok: true, ya: true }; x.est.arm = false; } if (b.barra) x.est.barra = Math.max(x.est.barra || 0, +b.barra || 0);
    return { ok: true, tg: await this.dispara(x, +b.precio, null, this.ahora(), true) };
  }
}
