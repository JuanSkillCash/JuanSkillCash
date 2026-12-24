// Pruebas del Worker del calendario (workers/economic-calendar/worker.js).
//   node scripts/test_calendario_worker.mjs            sin internet: lectores de páginas oficiales, FRED, agenda, colores
//   FRED_API_KEY=... node scripts/test_calendario_worker.mjs --vivo   además arma el calendario real (semana actual y siguiente)
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const fuente = readFileSync(new URL('../workers/economic-calendar/worker.js', import.meta.url), 'utf8');
const NOMBRES = 'textoPlano,OFICIALES,FRED_MAP,calculaActualFred,intentaFred,leeFechaFred,numeroDesdeActualFred,feriadosFed,diaHabil,armaAgenda,agendaFed,calculaTtlSegundos,traduceEvento';
const tmp = join(mkdtempSync(join(tmpdir(), 'cal-')), 'worker.mjs');
writeFileSync(tmp, fuente + `\nexport const _p = { ${NOMBRES} };\n`);
const guardado = new Map();
globalThis.caches = { default: { match: async (k) => guardado.get(String(k.url || k)), put: async (k, r) => { guardado.set(String(k.url || k), r); } } };
const { default: worker, _p: p } = await import(pathToFileURL(tmp));

const ev = (evento, fechaUTC) => ({ evento, fechaUTC });
const lee = (evento, fecha, html) => p.OFICIALES[evento.toLowerCase()].lee(p.textoPlano(html), ev(evento, fecha));
const DIC22 = '2026-12-22T15:00:00Z', DIC23 = '2026-12-23T13:30:00Z', NOV25 = '2026-11-25T13:30:00Z';

// textos copiados de las páginas reales (22-dic-2026)
const CB = 'Consumer Confidence Index<sup>&reg;</sup> declined by 10.2 points to 92.2 (1985=100) in December, down from 102.4 in November.';
assert.equal(lee('CB Consumer Confidence', DIC22, CB), 92.2);
assert.equal(lee('CB Consumer Confidence', '2027-01-26T15:00:00Z', CB), null, 'la página aún trae el mes anterior');
const RICH = 'The composite manufacturing index edged up to 4 in December from 3 in November. new orders fell to &minus;3 from 2.';
assert.equal(lee('Richmond Manufacturing Index', DIC22, RICH), 4);
assert.equal(lee('Richmond Manufacturing Index', DIC22, 'composite manufacturing index fell to &minus;7 in December from 4'), -7);
assert.equal(lee('Richmond Manufacturing Index', DIC22, 'composite manufacturing index remained at 4 in November'), null);
const GDP = 'Real gross domestic product (GDP) increased at an annual rate of 4.3 percent in the third quarter of 2026 (July, August, and September), according to the second estimate released today';
assert.equal(lee('Prelim GDP q/q', NOV25, GDP), 4.3);
assert.equal(lee('Final GDP q/q', DIC23, GDP), null, 'todavía es la segunda estimación');
assert.equal(lee('Final GDP q/q', DIC23, GDP.replace('second', 'third').replace('increased', 'decreased')), -4.3);
assert.equal(lee('Advance GDP q/q', '2027-01-28T13:30:00Z', GDP.replace('second', 'advance')), null, 'es de otro trimestre');
const PCE = 'From the preceding month, the PCE price index for October increased 0.3 percent . Excluding food and energy, the PCE price index also increased 0.3 percent. From the same month one year ago, the PCE price index for October increased 3.8 percent . Excluding food and energy, the PCE price index increased 3.3 percent from one year ago.';
assert.equal(lee('Core PCE Price Index m/m', NOV25, PCE), 0.3);
assert.equal(lee('PCE Price Index y/y', NOV25, PCE), 3.8);
assert.equal(lee('Core PCE Price Index y/y', NOV25, PCE), 3.3);
assert.equal(lee('Core PCE Price Index m/m', DIC23, PCE), null);
assert.equal(lee('Core PCE Price Index m/m', NOV25, PCE.replace('also increased 0.3 percent', 'was unchanged')), 0);
assert.equal(lee('PCE Price Index m/m', NOV25, PCE.replace('increased 0.3 percent .', 'decreased less than 0.1 percent .')), 0);
assert.match(p.OFICIALES['core pce price index m/m'].url(ev('x', DIC23)), /2026\/personal-income-and-outlays-november-2026$/);
assert.match(p.OFICIALES['core pce price index m/m'].url(ev('x', '2027-01-29T13:30:00Z')), /2027\/personal-income-and-outlays-december-2026$/);
const ING = 'Personal income increased $201.8 billion (0.7 percent at a monthly rate) in October, according to estimates. Disposable personal income (DPI)—x—increased $200.5 billion (0.8 percent), and personal consumption expenditures (PCE) increased $63.8 billion (0.3 percent).';
assert.equal(lee('Personal Income m/m', NOV25, ING), 0.7);
assert.equal(lee('Personal Spending m/m', NOV25, ING), 0.3);
assert.equal(lee('Personal Spending m/m', DIC23, ING), null);
const ISM = 'title="Services PMI® at 55.8%; November 2026 ISM® Services PMI® Report"> Services PMI® at 55.8%; November 2026 ISM® Services PMI® Report <a> Manufacturing PMI® at 48.2%; November 2026 ISM® Manufacturing PMI® Report';
assert.equal(lee('ISM Services PMI', '2026-12-03T15:00:00Z', ISM), 55.8);
assert.equal(lee('ISM Manufacturing PMI', '2026-12-01T15:00:00Z', ISM), 48.2);
assert.equal(lee('ISM Manufacturing PMI', '2027-01-04T15:00:00Z', ISM), null);
const MICH = 'Final Results for December 2026 Dec Nov Dec M-M Y-Y 2026 2026 2025 Change Change Index of Consumer Sentiment 56.4 51.5 52.9 +9.5% +6.6%';
assert.equal(lee('Revised UoM Consumer Sentiment', '2026-12-18T15:00:00Z', MICH), 56.4);
assert.equal(lee('Prelim UoM Consumer Sentiment', '2026-12-18T15:00:00Z', MICH), null);
const GAS = 'Working gas in storage was 3,756 Bcf as of Friday, December 11, 2026, according to EIA estimates. This represents a net decrease of 55 Bcf from the previous week.';
assert.equal(lee('Natural Gas Storage', '2026-12-17T15:30:00Z', GAS), -55);
assert.equal(lee('Natural Gas Storage', '2026-12-23T17:00:00Z', GAS), null);
assert.equal(lee('Pending Home Sales m/m', '2026-12-17T15:00:00Z', 'Pending home sales decreased by 0.6% month over month in November'), -0.6);

// FRED: cálculos comparados con el "anterior" que publicó Forex Factory esa semana
const F = (clave, ...v) => { const c = p.FRED_MAP[clave]; return p.calculaActualFred(c.calc, v.map((valor) => ({ fecha: '2026-10-01', valor })), c.decimales); };
assert.equal(F('final gdp price index q/q', 134.057, 133.416), '1,9%');
assert.equal(F('personal income m/m', 27909.1, 27707.2), '0,7%');
assert.equal(F('durable goods orders m/m', 346848, 346022), '0,2%');
assert.equal(F('core durable goods orders m/m', 226875, 225716), '0,5%');
assert.equal(F('new home sales', 701), '701K');
assert.equal(F('trade balance', -120267), '-120,3B');
assert.equal(F('consumer credit m/m', 5224398.15, 5218244.56), '6,2B');
assert.equal(F('adp non-farm employment change', 133028000, 132952000), '76K');
assert.equal(F('retail sales m/m', 748690, 748693), '0,0%', 'nunca -0,0%');
assert.equal(p.numeroDesdeActualFred('0,2%'), 0.2);
assert.equal(p.numeroDesdeActualFred('-120,3B'), -120.3);
assert.equal(p.leeFechaFred('2026-11-25 07:42:53-06'), Date.parse('2026-11-25T13:42:53Z'));

// el dato trimestral lleva la fecha en que EMPIEZA el trimestre: el final del tercero (1-jul) sale el 23-dic, 175 días después
{
  const real = globalThis.fetch, ahora = Date.now;
  const fred = async (evento, fecha, hoy, actualizada, obs) => {
    Date.now = () => Date.parse(hoy);
    globalThis.fetch = async (url) => new Response(JSON.stringify(String(url).includes('/observations')
      ? { observations: obs.map(([date, value]) => ({ date, value })) } : { seriess: [{ last_updated: actualizada }] }));
    try { return await p.intentaFred(ev(evento, fecha), { FRED_API_KEY: 'x' }, null); } finally { globalThis.fetch = real; Date.now = ahora; }
  };
  const PRECIOS = [['2026-07-01', '134.113'], ['2026-04-01', '133.416']];
  assert.equal(await fred('Final GDP Price Index q/q', DIC23, '2026-12-23T14:05:00Z', '2026-12-23 07:57:00-06', PRECIOS), '2,1%');
  assert.equal(await fred('Final GDP Price Index q/q', DIC23, '2026-12-23T13:40:00Z', '2026-11-25 07:57:00-06', PRECIOS), null, 'FRED todavía no la actualiza');
  assert.equal(await fred('Final GDP Price Index q/q', DIC23, '2027-03-25T14:05:00Z', '2027-03-25 07:57:00-05', PRECIOS), null, 'es de otro trimestre');
  assert.equal(await fred('Factory Orders m/m', '2026-12-23T15:00:00Z', '2026-12-23T16:05:00Z', '2026-12-23 09:10:00-06', [['2026-08-01', '101'], ['2026-07-01', '100']]), null, 'lo mensual sigue con el tope de 110 días');
}

// agenda
assert.deepEqual(p.feriadosFed(2027), ['2027-01-01', '2027-06-19', '2027-07-05', '2027-11-11', '2027-12-25', '2027-01-18', '2027-02-15', '2027-05-31', '2027-09-06', '2027-10-11', '2027-11-25']);
assert.equal(p.diaHabil(2027, 1, 1), '2027-01-04');
assert.equal(p.diaHabil(2027, 1, 3), '2027-01-06');
const fed = p.agendaFed([{ title: 'FOMC Minutes', month: '2026-12', days: '30' }, { title: 'FOMC Meeting', month: '2027-01', days: '26, 27' }, { title: 'Speech - x', month: '2026-12', days: '30' }]);
assert.deepEqual(fed.map((e) => e.dia + ' ' + e.evento), ['2026-12-30 FOMC Meeting Minutes', '2027-01-27 Federal Funds Rate', '2027-01-27 FOMC Statement']);
const ag = p.armaAgenda(['2026-12-23', '2026-12-30', '2027-01-01', '2027-01-04'], new Map([['2026-12-23', new Set([53, 95, 97, 27])], ['2027-01-04', new Set([95])]]), fed);
assert.deepEqual(ag.map((e) => e.dia.slice(5) + ' ' + e.evento).sort(), ['12-23 New Home Sales', '12-23 Final GDP q/q', '12-23 Durable Goods Orders m/m', '12-23 Core Durable Goods Orders m/m', '12-30 FOMC Meeting Minutes', '01-01 Bank Holiday', '01-04 Factory Orders m/m', '01-04 ISM Manufacturing PMI'].sort());

// la copia guardada no pasa de largo la hora de un evento
const t0 = Date.parse('2026-12-23T13:28:00Z');
assert.equal(p.calculaTtlSegundos([{ fechaUTC: DIC23, importancia: 3, actual: null, prevision: '0,2%' }], t0), 125);
assert.equal(p.calculaTtlSegundos([{ fechaUTC: DIC23, importancia: 3, actual: null, prevision: '0,2%' }], t0 + 300000), 60);
assert.equal(p.calculaTtlSegundos([{ fechaUTC: DIC23, importancia: 1, actual: '0,2%', prevision: '0,2%' }], t0 + 300000), 900);
console.log('sin internet: ok');

if (process.argv.includes('--vivo')) {
  const kv = new Map();
  const env = { FRED_API_KEY: process.env.FRED_API_KEY, CALENDARIO_KV: { get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null), put: async (k, v) => { kv.set(k, v); } } };
  let pedidos = 0;
  const real = globalThis.fetch;
  globalThis.fetch = (...a) => { pedidos++; return real(...a); };
  const pide = async (q) => {
    pedidos = 0;
    const t = Date.now();
    const r = await worker.fetch(new Request('https://x.workers.dev/' + q), env);
    const d = await r.json();
    console.log(`\n${q || '(semana)'} -> ${r.status} ${Date.now() - t} ms, ${pedidos} pedidos, preliminar ${d.preliminar}, ${r.headers.get('cache-control')}`);
    for (const e of d.eventos || []) console.log(' ', e.fechaUTC.slice(5, 16), e.importancia, e.eventoES, '|', e.actual, e.tendencia[0], '|', e.prevision, '|', e.anterior, '|', e.fuenteActual || '');
    if (d.debug) console.log(JSON.stringify({ fred: d.debug.fred, agenda: d.debug.agenda }));
    return d;
  };
  await pide('?debug=1');
  await pide('?debug=1');
  const lunes = new Date(Date.now() + (((8 - new Date().getUTCDay()) % 7) || 7) * 86400000), f = (d) => d.toISOString().slice(0, 10);
  await pide(`?desde=${f(lunes)}&hasta=${f(new Date(+lunes + 6 * 86400000))}&debug=1`);
  await pide(`?desde=${f(new Date(+lunes + 7 * 86400000))}&hasta=${f(new Date(+lunes + 13 * 86400000))}&debug=1`);
}
