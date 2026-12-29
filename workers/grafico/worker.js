// skillcash-grafico: lo que Gráfico Pro guarda en la cuenta (dibujos y alertas), los avisos por Telegram con la página cerrada y los
// gráficos compartidos con un enlace (dic-2026, pedido de Juan). Ver README.md.
//   Cuenta (uno por persona): sus dibujos.  Reloj (uno solo): alertas y avisos.  Enlaces (uno solo): gráficos compartidos.
import { DurableObject } from 'cloudflare:workers';
import { llaveOk, limpiaEnlace, TOPES } from './reglas.js';
export { Reloj } from './reloj.js';

const SB = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_KEY = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz'; // la clave pública, la misma de la página
const ORIGENES = ['https://juanskillcash.com', 'https://www.juanskillcash.com'], EU = { locationHint: 'weur' }, DIA = 864e5;
const j = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
const lee = (s, d) => { try { const x = JSON.parse(s); return x == null ? d : x; } catch (e) { return d; } }; // JSON.parse(null) da null, no un error

/* la persona de esta sesión (la comprueba Supabase). Se recuerda 5 minutos, menos cuando hay que leer su permiso de ahora */
const vistos = new Map();
async function persona(req, env, fresca) {
  const tok = (req.headers.get('Authorization') || '').replace(/^Bearer /, ''); if (tok.length < 20 || tok.length > 6000) return null;
  const c = vistos.get(tok); if (!fresca && c && Date.now() - c.t < 3e5) return c.u;
  const r = await fetch((env.SB || SB) + '/auth/v1/user', { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + tok }, signal: AbortSignal.timeout(10000) });
  if (r.status >= 500) throw new Error('la base no contesta'); if (!r.ok) return null;
  const x = await r.json(), u = x && x.id ? { id: x.id, permiso: (x.user_metadata || {}).aviso_alertas === true, tok } : null;
  if (vistos.size > 500) vistos.clear(); if (u) vistos.set(tok, { t: Date.now(), u }); return u;
}

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', bien = ORIGENES.includes(o) || env.ORIGEN && o === env.ORIGEN;
    const cors = bien ? { 'Access-Control-Allow-Origin': o, Vary: 'Origin' } : {};
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'GET,POST,PUT', 'Access-Control-Allow-Headers': 'Authorization,Content-Type', 'Access-Control-Max-Age': '86400' } });
    let r; try { r = await ruta(req, env, bien); } catch (e) { console.log('error: ' + (e && e.stack || e)); r = j({ ok: false, error: 'falla' }, 500); }
    const h = new Headers(r.headers); Object.entries(cors).forEach(([k, v]) => h.set(k, v)); if (!h.has('Cache-Control')) h.set('Cache-Control', 'no-store'); h.set('X-Content-Type-Options', 'nosniff');
    return new Response(r.body, { status: r.status, headers: h });
  },
};
async function ruta(req, env, bien) {
  const u = new URL(req.url), p = u.pathname, reloj = env.RELOJ.get(env.RELOJ.idFromName('uno'), EU), enlaces = env.ENLACES.get(env.ENLACES.idFromName('uno'), EU);
  const a = (o, path, uid, body) => o.fetch('https://x' + path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-uid': uid || '' }, body: JSON.stringify(body || {}) });
  if (p === '/ping') return reloj.fetch('https://x/salud');
  if (+req.headers.get('Content-Length') > 2e6) return j({ ok: false, error: 'muy grande' }, 413);
  if (p === '/tg-config' && req.method === 'POST') return a(reloj, p, '', await req.json());
  if (p === '/compartido' && req.method === 'GET') { const r = await enlaces.fetch('https://x/lee?id=' + encodeURIComponent(u.searchParams.get('id') || '')); if (r.ok) { const n = new Response(r.body, r); n.headers.set('Cache-Control', 'public, max-age=3600'); return n; } return r; }
  if (!['/sync', '/dibujos', '/alertas', '/disparo', '/telegram', '/prueba', '/compartir', '/borrar'].includes(p) || !['POST', 'PUT'].includes(req.method)) return j({ ok: false }, 404);
  if (!bien) return j({ ok: false, error: 'origen' }, 403);
  const yo = await persona(req, env, p === '/telegram'); if (!yo) return j({ ok: false, error: 'sin-sesion' }, 401);
  const t = await req.text(); if (t.length > 2e6) return j({ ok: false, error: 'muy grande' }, 413); const b = t ? lee(t) : {}; if (!b || typeof b !== 'object') return j({ ok: false, error: 'json' }, 400);
  const cuenta = env.CUENTA.get(env.CUENTA.idFromName(yo.id), EU);
  if (p === '/sync') { const [d, al] = await Promise.all([a(cuenta, '/sync', yo.id, b), a(reloj, '/lee', yo.id, { rev: b.al, desde: b.desde })]); return j({ ok: true, dibujos: await d.json(), alertas: await al.json(), ahora: Date.now() }); }
  if (p === '/dibujos') return a(cuenta, '/guarda', yo.id, b);
  if (p === '/alertas' || p === '/disparo' || p === '/prueba') return a(reloj, p, yo.id, b);
  if (p === '/compartir') return a(enlaces, '/guarda', yo.id, b);
  if (p === '/borrar') { await Promise.all([a(cuenta, '/borra', yo.id), a(reloj, '/borra', yo.id), a(enlaces, '/borra', yo.id)]); return j({ ok: true }); }
  // /telegram: el permiso sale de su cuenta (aviso_alertas) y el chat, de SU fila de user_telegram_links, leída con su propia sesión
  const f = await fetch((env.SB || SB) + '/rest/v1/user_telegram_links?select=chat_id&chat_id=not.is.null&user_id=eq.' + yo.id, { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + yo.tok }, signal: AbortSignal.timeout(10000) }); if (!f.ok) throw new Error('telegram_links ' + f.status);
  const fila = (await f.json())[0]; return a(reloj, '/persona', yo.id, { chat: fila ? String(fila.chat_id) : null, si: yo.permiso });
}

export class Cuenta extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.sql = ctx.storage.sql; this.sql.exec('CREATE TABLE IF NOT EXISTS dibujos(k TEXT PRIMARY KEY, rev INTEGER, lista TEXT, t INTEGER)'); }
  async fetch(req) {
    const p = new URL(req.url).pathname, b = await req.json();
    if (p === '/borra') { this.sql.exec('DELETE FROM dibujos'); return j({ ok: true }); }
    if (p === '/sync') { // manda lo que cambió desde la última vez; si es mucho, por partes (mas: true = pedir otra vez)
      const base = b.dib && typeof b.dib === 'object' ? b.dib : {}, out = {}; let n = 0, mas = false;
      for (const r of this.sql.exec('SELECT k, rev, LENGTH(lista) AS n FROM dibujos ORDER BY t DESC').toArray()) { if (base[r.k] === r.rev) continue; if (n && n + r.n > 3e6) { mas = true; continue; } n += r.n; const f = this.sql.exec('SELECT lista FROM dibujos WHERE k = ?', r.k).toArray()[0]; out[r.k] = { rev: r.rev, lista: lee(f.lista, []) }; }
      return j({ cambios: out, mas });
    }
    if (!llaveOk(b.k) || !Array.isArray(b.lista) || b.lista.length > 3000 || b.lista.some(d => !d || typeof d !== 'object')) return j({ ok: false, error: 'dibujos' }, 400);
    const s = JSON.stringify(b.lista); if (s.length > TOPES.dibujos) return j({ ok: false, error: 'muy grande' }, 413);
    const f = this.sql.exec('SELECT rev, lista FROM dibujos WHERE k = ?', b.k).toArray()[0], rev = f ? f.rev : 0;
    if (rev !== (b.rev || 0)) return j({ ok: false, error: 'cambio', rev, lista: lee(f && f.lista, []) }, 409); // otro aparato guardó antes: la página junta los dos y vuelve
    if (!f && this.sql.exec('SELECT COUNT(*) AS n FROM dibujos').toArray()[0].n >= TOPES.simbolos) return j({ ok: false, error: 'tope' }, 413);
    this.sql.exec('INSERT INTO dibujos(k, rev, lista, t) VALUES(?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET rev = excluded.rev, lista = excluded.lista, t = excluded.t', b.k, rev + 1, s, Date.now());
    return j({ ok: true, rev: rev + 1 });
  }
}

export class Enlaces extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.sql = ctx.storage.sql; this.sql.exec('CREATE TABLE IF NOT EXISTS enlaces(id TEXT PRIMARY KEY, uid TEXT, datos TEXT, t INTEGER, visto INTEGER)'); this.sql.exec('CREATE INDEX IF NOT EXISTS enlaces_uid ON enlaces(uid, t)'); }
  async fetch(req) {
    const u = new URL(req.url), hoy = Date.now();
    if (u.pathname === '/lee') {
      const id = u.searchParams.get('id'), f = /^[A-Za-z0-9]{10}$/.test(id) && this.sql.exec('SELECT datos, visto FROM enlaces WHERE id = ?', id).toArray()[0]; if (!f) return j({ ok: false, error: 'no-existe' }, 404);
      if (hoy - f.visto > DIA) this.sql.exec('UPDATE enlaces SET visto = ? WHERE id = ?', hoy, id); return new Response('{"ok":true,"datos":' + f.datos + '}', { headers: { 'Content-Type': 'application/json' } });
    }
    const uid = req.headers.get('x-uid'), b = await req.json();
    if (u.pathname === '/borra') { this.sql.exec('DELETE FROM enlaces WHERE uid = ?', uid); return j({ ok: true }); }
    const s = limpiaEnlace(b.datos); if (!s) return j({ ok: false, error: 'datos' }, 400);
    const ya = this.sql.exec('SELECT id FROM enlaces WHERE uid = ? AND datos = ?', uid, s).toArray()[0]; if (ya) return j({ ok: true, id: ya.id }); // el mismo gráfico = el mismo enlace
    if (this.sql.exec('SELECT COUNT(*) AS n FROM enlaces WHERE uid = ? AND t > ?', uid, hoy - DIA).toArray()[0].n >= TOPES.enlacesDia) return j({ ok: false, error: 'tope' }, 429);
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', id = [...crypto.getRandomValues(new Uint32Array(10))].map(x => A[x % A.length]).join('');
    this.sql.exec('INSERT INTO enlaces(id, uid, datos, t, visto) VALUES(?, ?, ?, ?, ?)', id, uid, s, hoy, hoy);
    this.sql.exec('DELETE FROM enlaces WHERE visto < ?', hoy - 365 * DIA); // un enlace que nadie abre en un año se borra
    return j({ ok: true, id });
  }
}
