// npm test: the report email holds the panel's numbers and the note, escapes text, and links where it should.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildReportMail, mailRows, monthName } from './report-mail.ts';
import { buildRangeModel, type Inputs } from './dashboard.ts';
import { templateInsight } from './insights.ts';

const inp: Inputs = {
  today: '2026-12-01',
  counter: [
    { day: '2026-11-10', counts: { 'ev:view': 300, 'ev:entry': 200, 'src:google': 120, 'ev:tel': 9, 'ev:form_submit': 3 } },
    { day: '2026-10-10', counts: { 'ev:view': 150, 'ev:entry': 100, 'ev:tel': 3 } },
  ],
  counterConnected: true, gsc: [], gscConnected: false,
  enquiries: [{ date: '2026-11-12T10:00:00Z', source: 'web /', status: 'Nowe' }, { date: '2026-11-13T10:00:00Z', source: 'missed-call', status: 'Nowe' }],
  uptime: 100, full: false,
};
const m = buildRangeModel(inp, { from: '2026-11-01', to: '2026-11-30', prevFrom: '2026-10-01', prevTo: '2026-10-31' });

test('monthName', () => {
  assert.equal(monthName('2026-11', 'pl'), 'listopad 2026');
  assert.equal(monthName('2026-11', 'en'), 'November 2026');
});

test('mailRows: only tiles with data, plan Start without the full-report rows', () => {
  const rows = mailRows(m, false);
  assert.deepEqual(rows.map((r) => r.id), ['enquiries', 'calls', 'forms', 'visits']);
  assert.equal(rows.find((r) => r.id === 'visits')?.value, 200);
  assert.equal(rows.find((r) => r.id === 'visits')?.prev, 100);
});

test('buildReportMail: subject, numbers, change, note, links, escaping', () => {
  const note = { ...templateInsight(m, 'pl', 'month'), quote: 'Dobry miesiąc <b>naprawdę</b>.' };
  const r = buildReportMail('month', { name: 'TJ & Sons', site: 'https://tj.co.uk/', lang: 'pl', full: false, person: 'Tomek' }, m, note, { panel: 'https://x/k/panel/?k=tj&t=1', report: 'https://x/k/raport/?k=tj' });
  assert.equal(r.subject, 'tj.co.uk: raport za listopad 2026 (2 zapytania)');
  assert.match(r.text, /^Cześć Tomek,/);
  assert.match(r.text, /Wizyty na stronie: 200 \(miesiąc wcześniej: 100\)/);
  assert.match(r.html, /\+100%/);
  assert.match(r.html, /Dobry miesiąc &lt;b&gt;naprawdę&lt;\/b&gt;\./);
  assert.ok(!r.html.includes('<b>naprawdę'));
  assert.match(r.html, /k\/panel\/\?k=tj&amp;t=1/);
  const en = buildReportMail('week', { name: 'TJ', lang: 'en', full: true }, m, templateInsight(m, 'en', 'week'), {});
  assert.match(en.subject, /^TJ: your week \(/);
  assert.ok(!en.html.includes('Open your panel'));
});
