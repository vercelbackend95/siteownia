// npm test: the AI analyst's fact sheet and number check.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowedNumbers, badNumbers, factSheet, numbersIn, shapeProblems, systemPrompt } from './analyst-core.ts';
import { buildModel, buildRangeModel, monthRange, type Inputs } from './dashboard.ts';

const inp: Inputs = {
  today: '2026-12-07',
  counter: [{ day: '2026-12-03', counts: { 'ev:view': 1529, 'ev:entry': 161, 'src:google': 69, 'ev:tel': 12, 'ev:whatsapp': 4 } }],
  counterConnected: true,
  gsc: [{ day: '2026-12-03', counts: { clicks: 27, impr: 900, posw: 7830, 'qc:boiler repair poole': 5, 'qi:boiler repair poole': 80, 'qw:boiler repair poole': 360 } }],
  gscConnected: true,
  enquiries: [{ date: '2026-12-03T10:00:00Z', source: 'web /contact/', status: 'Nowe' }],
  uptime: 99.9, full: true,
};

test('numbersIn: English and Polish number formats', () => {
  assert.deepEqual(numbersIn('1,529 views and 8.7 position'), [1529, 8.7]);
  assert.deepEqual(numbersIn('1 529 wyświetleń, pozycja 8,7, wzrost o 13%'), [1529, 8.7, 13]);
  assert.deepEqual(numbersIn('161 visits, 69 from Google'), [161, 69]);
});

test('factSheet holds what the panel shows; the check passes real numbers and catches made-up ones', () => {
  const m = buildModel(inp, 7);
  const f = factSheet(m, { id: 'tj', name: 'TJ Plumbing', lang: 'en' }, 'week');
  assert.equal(f.websiteVisits?.now, 161);
  assert.equal(f.callAndWhatsAppTaps?.now, 16);
  assert.equal(f.topSearchQueries[0].query, 'boiler repair poole');
  const allowed = allowedNumbers(f);
  const good = { quote: '1 new enquiry and 16 taps on your phone number this week.', points: ['161 visits, 69 of them from Google.', 'You show for "boiler repair poole" at position 4.5.'], tips: ['Ask your last customers for a Google review.'] };
  assert.deepEqual(badNumbers(good, allowed), []);
  const bad = { ...good, points: ['170 visits this week.'] };
  assert.deepEqual(badNumbers(bad, allowed), [170]);
  // The period's dates are in the facts, but "2026" or "30" taken from them is not a number the text may use.
  assert.ok(!allowed.has(2026), 'a year from a date is not allowed');
});

test('shapeProblems: no exclamation marks, emojis or long quotes', () => {
  assert.deepEqual(shapeProblems({ quote: 'Good week.', points: ['a'], tips: [] }), []);
  assert.equal(shapeProblems({ quote: 'Great week!', points: ['a'], tips: [] }).length, 1);
  assert.equal(shapeProblems({ quote: 'x'.repeat(200), points: ['a'], tips: [] }).length, 1);
});

test('monthRange: previous calendar month, also across the new year', () => {
  assert.deepEqual(monthRange('2026-12-01'), { from: '2026-11-01', to: '2026-11-30', prevFrom: '2026-10-01', prevTo: '2026-10-31' });
  assert.deepEqual(monthRange('2027-01-01'), { from: '2026-12-01', to: '2026-12-31', prevFrom: '2026-11-01', prevTo: '2026-11-30' });
  const m = buildRangeModel(inp, monthRange('2026-12-07'));
  assert.equal(m.len, 30);
  assert.equal(m.tiles.visits.series.length, 30);
});

test('systemPrompt: Tradesbury itself gets no call or visit advice', () => {
  assert.match(systemPrompt('pl', true), /never by phone calls, visits or ads/);
  assert.match(systemPrompt('pl'), /Polish/);
});
