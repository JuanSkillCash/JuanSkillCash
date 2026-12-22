// Festivos y cierres temprano de las bolsas (assets/js/app/28-core-05-panorama.js) contra las listas oficiales.
//   node scripts/test_festivos_bolsas.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const src = fs.readFileSync(path.join(__dirname, '../assets/js/app/28-core-05-panorama.js'), 'utf8');
const cuerpo = src.slice(src.indexOf('const marketHolidaysCache'), src.indexOf('function getZoneDateStr'));
const marketHolidays = new Function(cuerpo + '; return marketHolidays;')();
const habil = d => new Date(d + 'T00:00:00Z').getUTCDay() % 6 !== 0;
const cerrado = (id, y) => [...marketHolidays(id, y).cerrado].filter(habil).sort();
const L = (y, s) => s.split(' ').map(x => y + '-' + x).filter(habil);
const casos = {
  ny: {
    2022: '01-17 02-21 04-15 05-30 06-20 07-04 09-05 11-24 12-26',
    2025: '01-01 01-20 02-17 04-18 05-26 06-19 07-04 09-01 11-27 12-25', // sin el 9-ene (duelo nacional)
    2026: '01-01 01-19 02-16 04-03 05-25 06-19 07-03 09-07 11-26 12-25',
    2027: '01-01 01-18 02-15 03-26 05-31 06-18 07-05 09-06 11-25 12-24',
  },
  london: {
    2021: '01-01 04-02 04-05 05-03 05-31 08-30 12-27 12-28',
    2025: '01-01 04-18 04-21 05-05 05-26 08-25 12-25 12-26',
    2026: '01-01 04-03 04-06 05-04 05-25 08-31 12-25 12-28',
    2027: '01-01 03-26 03-29 05-03 05-31 08-30 12-27 12-28',
  },
  tokyo: {
    2025: '01-01 01-02 01-03 01-13 02-11 02-24 03-20 04-29 05-05 05-06 07-21 08-11 09-15 09-23 10-13 11-03 11-24 12-31',
    2026: '01-01 01-02 01-12 02-11 02-23 03-20 04-29 05-04 05-05 05-06 07-20 08-11 09-21 09-22 09-23 10-12 11-03 11-23 12-31',
    2027: '01-01 01-11 02-11 02-23 03-22 04-29 05-03 05-04 05-05 07-19 08-11 09-20 09-23 10-11 11-03 11-23 12-31',
  },
};
for(const [id, años] of Object.entries(casos)) for(const [y, lista] of Object.entries(años)) assert.deepStrictEqual(cerrado(id, +y), L(y, lista), id + ' ' + y);
const t = (id, y) => Object.keys(marketHolidays(id, y).temprano).sort().map(d => d.slice(5)).join(' ');
assert.strictEqual(t('ny', 2025), '07-03 11-28 12-24');
assert.strictEqual(t('ny', 2026), '11-27 12-24');
assert.strictEqual(t('ny', 2027), '11-26');
assert.strictEqual(t('london', 2025), '12-24 12-31');
assert.strictEqual(t('london', 2026), '12-24 12-31');
console.log('festivos: ok');
