/* Grafico Pro - ZONA HORARIA del grafico (dic-2026, pedido de Juan). Se carga antes de app.js.
   'local' = la hora del aparato de quien mira (por defecto), 'UTC', o una zona con nombre (America/Bogota...). Cambia el eje, la cruz, la
   leyenda, los dibujos, el analisis y las operaciones; NO cambia las velas ni ningun calculo. En velas de 1 dia o mas se muestra la fecha
   de la vela (que abre a las 00:00 UTC), sin hora, sea cual sea la zona.
   Escala(LW) = el eje de tiempo de la libreria, pero con los cambios de dia, mes y ano en la zona elegida (la libreria solo sabe UTC).
   window.GPZona = { pon, cual, off, texto, corta, aCampo, deCampo, LISTA, nombre, desfase, diario, Escala } */
(function(){
'use strict';
const LISTA = [['local', 'La de este aparato'], ['UTC', 'UTC (la de los exchanges)'],
  ['America/Bogota', 'Bogotá, Lima, Quito'], ['America/Mexico_City', 'Ciudad de México'], ['America/Panama', 'Panamá'], ['America/Caracas', 'Caracas'], ['America/Santo_Domingo', 'Santo Domingo'],
  ['America/Santiago', 'Santiago de Chile'], ['America/Argentina/Buenos_Aires', 'Buenos Aires, Montevideo'], ['America/Sao_Paulo', 'São Paulo'],
  ['America/New_York', 'Nueva York'], ['America/Chicago', 'Chicago'], ['America/Los_Angeles', 'Los Ángeles'],
  ['Atlantic/Canary', 'Canarias'], ['Europe/London', 'Londres'], ['Europe/Madrid', 'Madrid, París, Berlín'], ['Europe/Moscow', 'Moscú'],
  ['Asia/Dubai', 'Dubái'], ['Asia/Kolkata', 'India'], ['Asia/Singapore', 'Singapur, Hong Kong'], ['Asia/Tokyo', 'Tokio, Seúl'], ['Australia/Sydney', 'Sídney']];
const pad = n => String(n).padStart(2, '0');
let zona = 'local', F = null, dias = new Map(), finos = new Map();
const formato = z => new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
function mide(f, t){ const p = {}; f.formatToParts(new Date(t * 1000)).forEach(x => { p[x.type] = +x.value; }); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) / 1000 - t; }
/* segundos que se le suman a la hora UTC en ese momento. Se recuerda por dia; solo el dia del cambio de horario se mira de a 15 minutos */
function deZona(t){
  const d = Math.floor(t / 86400), v = k => { let x = dias.get(k); if(x === undefined){ if(dias.size > 20000) dias.clear(); x = mide(F, k * 86400); dias.set(k, x); } return x; };
  const a = v(d); if(a === v(d + 1)) return a;
  const q = Math.floor(t / 900); let x = finos.get(q); if(x === undefined){ x = mide(F, q * 900); finos.set(q, x); } return x;
}
const off = t => zona === 'UTC' ? 0 : F ? deZona(t) : -new Date(t * 1000).getTimezoneOffset() * 60;
const valida = z => z === 'local' || z === 'UTC' || LISTA.some(x => x[0] === z);
function pon(z){ if(!valida(z)) z = 'local'; if(z === zona) return false; zona = z; F = null; dias = new Map(); finos = new Map(); if(z !== 'local' && z !== 'UTC') try { F = formato(z); } catch(e){ zona = 'local'; } return true; }
const Z = window.GPZona = { LISTA, pon, valida, cual: () => zona, off, diario: () => false,
  offEje: t => Z.diario() ? 0 : off(t),
  fecha: t => new Date((t + Z.offEje(t)) * 1000), // OJO: se lee con getUTC...
  hm(t, seg){ const d = Z.fecha(t); return pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + (seg ? ':' + pad(d.getUTCSeconds()) : ''); },
  texto(t, seg){ const d = Z.fecha(t), f = d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: '2-digit', timeZone: 'UTC' }); return Z.diario() ? f : f + ' ' + Z.hm(t, seg); },
  corta(t){ const d = new Date((t + off(t)) * 1000); return d.toLocaleString('es', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }); },
  /* casillas de fecha y hora (datetime-local): ida y vuelta en la zona elegida */
  aCampo(t){ return new Date((t + Z.offEje(t)) * 1000).toISOString().slice(0, 16); },
  deCampo(v){ const x = Date.parse(v + (v.length === 16 ? ':00Z' : 'Z')) / 1000; if(!isFinite(x)) return null; let t = x - Z.offEje(x); t = x - Z.offEje(t); return Math.floor(t); },
  desfase(z, t){ t = t == null ? Date.now() / 1000 : t; const o = z === 'UTC' ? 0 : z === 'local' ? -new Date(t * 1000).getTimezoneOffset() * 60 : mide(formato(z), Math.floor(t)), a = Math.abs(o) / 60; return 'UTC' + (o ? (o < 0 ? '−' : '+') + Math.floor(a / 60) + (a % 60 ? ':' + pad(a % 60) : '') : ''); },
  nombre: z => (LISTA.find(x => x[0] === z) || LISTA[0])[1],
  Escala(LW){
    const PASOS = [[1, 10], [60, 20], [300, 21], [1800, 22], [3600, 30], [10800, 31], [21600, 32], [43200, 33]]; // segundos -> peso (los mismos de la libreria)
    const peso = (a, b) => { // cuanto "pesa" la marca de b viniendo de a (ya en hora de la zona)
      const A = new Date(a * 1000), B = new Date(b * 1000);
      if(A.getUTCFullYear() !== B.getUTCFullYear()) return 70; if(A.getUTCMonth() !== B.getUTCMonth()) return 60; if(Math.floor(a / 86400) !== Math.floor(b / 86400)) return 50;
      for(let i = PASOS.length - 1; i >= 0; i--) if(Math.floor(a / PASOS[i][0]) !== Math.floor(b / PASOS[i][0])) return PASOS[i][1];
      return 0; };
    class Eje extends LW.defaultHorzScaleBehavior() {
      fillWeightsForPoints(P, desde){
        if(!P.length) return; const s = i => { const t = this.key(P[i].time); return t + Z.offEje(t); };
        let a = desde > 0 ? s(desde - 1) : null; const ini = a;
        for(let i = desde || 0; i < P.length; i++){ const b = s(i); if(a != null) P[i].timeWeight = peso(a, b); a = b; }
        if(ini == null){ const b = s(0); P[0].timeWeight = P.length > 1 ? peso(b - Math.ceil((s(P.length - 1) - b) / (P.length - 1)), b) : 50; }
      }
    }
    return new Eje();
  } };
})();
