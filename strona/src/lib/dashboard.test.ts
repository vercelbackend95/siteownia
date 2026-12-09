// npm test: the panel's model (periods, tiles, comparisons) and the facts-only analysis.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildDashboard, buildModel, change, enquirySource, periodRange, ukDate, type Inputs } from './dashboard.ts';
import { templateInsight } from './insights.ts';
import type { Day } from './metrics.ts';

const today = '2026-12-09';
const day = (d: string, counts: Record<string, number>): Day => ({ day: d, counts });

function inputs(over: Partial<Inputs> = {}): Inputs {
  return {
    today,
    counter: [
      day('2026-12-08', { 'ev:view': 10, 'ev:entry': 6, 'ev:unique': 5, 'src:google': 4, 'src:maps': 1, 'src:ai': 1, 'ai:chatgpt': 1, 'ev:tel': 2, 'ev:whatsapp': 1, 'ev:form_start': 2, 'ev:form_submit': 1, 'dev:mobile': 7, 'dev:desktop': 3 }),
      day('2026-12-02', { 'ev:view': 4, 'ev:entry': 3, 'src:google': 3, 'ev:tel': 1 }),
      day('2026-12-01', { 'ev:view': 5, 'ev:entry': 4, 'src:direct': 4 }), // previous 7-day period
    ],
    counterConnected: true,
    gsc: [day('2026-12-06', { clicks: 3, impr: 100, posw: 850 })],
    gscConnected: true,
    enquiries: [
      { date: '2026-12-08T09:00:00Z', source: 'web /emergency-plumber/', status: 'Nowe' },
      { date: '2026-12-07T23:30:00Z', source: 'missed-call', status: 'Nowe' },
      { date: '2026-12-05T10:00:00Z', source: 'web', status: 'Spam' },
      { date: '2026-11-30T10:00:00Z', source: 'web', status: 'Nowe' },
    ],
    uptime: 99.8,
    full: true,
    ...over,
  };
}

test('periodRange: full days ending yesterday, previous period of the same length', () => {
  assert.deepEqual(periodRange(today, 7), { from: '2026-12-02', to: '2026-12-08', prevFrom: '2026-11-25', prevTo: '2026-12-01' });
  const r = periodRange(today, 30);
  assert.equal(r.to, '2026-12-08');
  assert.equal(r.from, '2026-11-09');
  assert.equal(r.prevTo, '2026-11-08');
});

test('buildModel: tiles, comparison and spam left out', () => {
  const m = buildModel(inputs(), 7);
  assert.equal(m.tiles.enquiries.value, 2);
  assert.equal(m.tiles.enquiries.prev, 1); // 30.11 is in the previous 7 days
  assert.equal(m.tiles.enquiries.sub.missed, 1);
  assert.equal(m.tiles.calls.value, 4);
  assert.equal(m.tiles.calls.sub.whatsapp, 1);
  assert.equal(m.tiles.forms.value, 1);
  assert.equal(m.tiles.forms.sub.rate, 50);
  assert.equal(m.tiles.visits.value, 9);
  assert.equal(m.tiles.visits.prev, 4);
  assert.equal(m.tiles.maps.value, 1);
  assert.equal(m.tiles.ai.value, 1);
  assert.equal(m.tiles.google.value, 3);
  assert.equal(m.tiles.google.sub.position, 8.5);
  assert.equal(m.tiles.uptime.value, 99.8);
  assert.equal(m.tiles.visits.series.length, 7);
  assert.equal(m.gscUntil, '2026-12-06');
  // Search Console lags: days after its newest one are gaps, not zeros.
  assert.equal(m.tiles.google.series.at(-1), null);
  assert.deepEqual(m.lists.enquirySources.map(([k]) => k).sort(), ['form /emergency-plumber/', 'missed-call']);
});

test('buildModel: plan Start locks the full-report tiles, missing sources are flagged', () => {
  const m = buildModel(inputs({ full: false, gscConnected: false, gsc: [] }), 30);
  assert.equal(m.tiles.google.locked, true);
  assert.equal(m.tiles.maps.locked, true);
  assert.equal(m.tiles.calls.locked, undefined);
  assert.equal(m.tiles.google.missing, true);
  assert.equal(m.gscUntil, null);
});

test('buildDashboard: three periods; change() never divides by zero', () => {
  const d = buildDashboard(inputs());
  assert.deepEqual(Object.keys(d.models), ['7', '30', '90']);
  assert.equal(change(15, 10), 50);
  assert.equal(change(5, 0), null);
  assert.equal(change(null, 3), null);
});

test('enquirySource and ukDate', () => {
  assert.equal(enquirySource('web /boilers/'), 'form /boilers/');
  assert.equal(enquirySource('web'), 'form');
  assert.equal(enquirySource('missed-call'), 'missed-call');
  assert.equal(ukDate('2026-07-01T23:30:00Z'), '2026-07-02'); // BST
  assert.equal(ukDate('2026-12-01T23:30:00Z'), '2026-12-01');
});

test('templateInsight: only numbers from the model, Polish plurals', () => {
  const m = buildModel(inputs(), 7);
  const pl = templateInsight(m, 'pl', 'week');
  assert.equal(pl.by, 'template');
  assert.match(pl.quote, /^2 nowe zapytania/);
  const en = templateInsight(m, 'en', 'week');
  assert.ok(en.quote.length > 10);
  const nums = (s: string) => (s.match(/\d+/g) || []).map(Number);
  const allowed = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 50, 100, 125]);
  for (const n of nums([pl.quote, ...pl.points].join(' '))) assert.ok(allowed.has(n) || n > 1000, `unexpected number ${n}`);
});
