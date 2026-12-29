// Cifrado del token del bot, comprobacion de que el pedido viene de GitHub (OIDC) y envio por Telegram.
const b64 = u => btoa(String.fromCharCode(...new Uint8Array(u)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function llave(clave) {
  if (!clave) throw new Error('falta CLAVE');
  return crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', new TextEncoder().encode('grafico|' + clave)), 'AES-GCM', false, ['encrypt', 'decrypt']);
}
export async function cifra(clave, obj) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), ct: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await llave(clave), new TextEncoder().encode(JSON.stringify(obj)))) }; }
export async function descifra(clave, g) { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(g.iv) }, await llave(clave), unb64(g.ct)))); }
export const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function githubOIDC(tok, aud) {
  const [h, p, s] = String(tok || '').split('.'); if (!s) return null;
  const crudo = x => unb64(x.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((x.length + 3) % 4)), dec = x => JSON.parse(new TextDecoder().decode(crudo(x)));
  const head = dec(h), pay = dec(p), jwks = await (await fetch('https://token.actions.githubusercontent.com/.well-known/jwks')).json();
  const jwk = (jwks.keys || []).find(k => k.kid === head.kid); if (!jwk || head.alg !== 'RS256') return null;
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, crudo(s), new TextEncoder().encode(h + '.' + p));
  return ok && pay.iss === 'https://token.actions.githubusercontent.com' && pay.aud === aud && pay.exp * 1000 > Date.now() ? pay : null;
}
/* 'ok' | 'bloqueado' (la persona bloqueo el bot o borro el chat) | 'luego' (Telegram no contesto: se reintenta) */
export async function manda(token, chat, html) {
  try {
    const r = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', { method: 'POST', signal: AbortSignal.timeout(12000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text: html, parse_mode: 'HTML', link_preview_options: { is_disabled: true } }) });
    if (r.ok) return 'ok'; const d = await r.text(); console.log('telegram ' + r.status);
    return r.status === 403 || r.status === 400 && /chat not found|user is deactivated/i.test(d) ? 'bloqueado' : r.status === 400 ? 'ok' : 'luego';
  } catch (e) { console.log('telegram: ' + (e && e.name)); return 'luego'; }
}
