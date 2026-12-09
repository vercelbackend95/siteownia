// npm test: node's own test runner, no extra dependency.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classify, cleanPath, countersFor, device, isBot, summarise, ukDay, daysBetween, aiName, cleanLabel } from './metrics.ts';

const site = 'tjplumbing.co.uk';

test('classify: sources from referrer and utm_source', () => {
  assert.deepEqual(classify('https://www.google.co.uk/', '', site), { source: 'google', refHost: 'google.co.uk' });
  assert.deepEqual(classify('https://www.google.com/', '', site), { source: 'google', refHost: 'google.com' });
  assert.equal(classify('https://maps.google.com/', '', site)?.source, 'maps');
  assert.deepEqual(classify('https://www.google.com/', 'gbp', site), { source: 'maps' });
  assert.deepEqual(classify('', 'chatgpt.com', site), { source: 'ai', ai: 'chatgpt' });
  assert.deepEqual(classify('https://chatgpt.com/', '', site), { source: 'ai', ai: 'chatgpt', refHost: 'chatgpt.com' });
  assert.equal(classify('https://www.perplexity.ai/search', '', site)?.ai, 'perplexity');
  assert.equal(classify('https://gemini.google.com/app', '', site)?.ai, 'gemini');
  assert.equal(classify('https://copilot.microsoft.com/', '', site)?.ai, 'copilot');
  assert.equal(classify('https://www.bing.com/', '', site)?.source, 'bing');
  assert.equal(classify('https://duckduckgo.com/', '', site)?.source, 'other-search');
  assert.equal(classify('https://l.facebook.com/', '', site)?.source, 'social');
  assert.equal(classify('https://mail.google.com/', '', site)?.source, 'email');
  assert.deepEqual(classify('https://www.checkatrade.com/x', '', site), { source: 'referral', refHost: 'checkatrade.com' });
  assert.deepEqual(classify('', '', site), { source: 'direct' });
});

test('classify: a page view inside the same visit is not a new entry', () => {
  assert.equal(classify('https://tjplumbing.co.uk/services/', '', site), null);
  assert.equal(classify('https://www.tjplumbing.co.uk/', '', site), null);
});

test('aiName', () => {
  assert.equal(aiName('chat.openai.com'), 'chatgpt');
  assert.equal(aiName('claude.ai'), 'claude');
  assert.equal(aiName('google.com'), '');
});

test('cleanPath', () => {
  assert.equal(cleanPath('/Contact?x=1#f'), '/contact/');
  assert.equal(cleanPath('services'), '/services/');
  assert.equal(cleanPath('//a//b/'), '/a/b/');
  assert.equal(cleanPath('/menu.pdf'), '/menu.pdf');
  assert.equal(cleanPath(''), '/');
  assert.ok(cleanPath('/' + 'x'.repeat(300)).length <= 100);
});

test('device and bots', () => {
  assert.equal(device('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'), 'mobile');
  assert.equal(device('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'desktop');
  assert.ok(isBot('Mozilla/5.0 (compatible; Googlebot/2.1)'));
  assert.ok(isBot('Mozilla/5.0 HeadlessChrome/140'));
  assert.ok(isBot(''));
  assert.ok(!isBot('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/142 Safari/537.36'));
});

test('ukDay follows UK time, not UTC', () => {
  assert.equal(ukDay(new Date('2026-07-01T23:30:00Z')), '2026-07-02'); // BST
  assert.equal(ukDay(new Date('2026-12-01T23:30:00Z')), '2026-12-01'); // GMT
});

test('countersFor: entry view, inner view, tap', () => {
  const entry = countersFor({ type: 'view', path: '/', entry: { source: 'ai', ai: 'chatgpt', refHost: 'chatgpt.com' }, device: 'mobile' });
  assert.deepEqual(entry, ['ev:view', 'page:/', 'dev:mobile', 'ev:entry', 'src:ai', 'land:/', 'ai:chatgpt']);
  assert.deepEqual(countersFor({ type: 'view', path: '/x/', entry: null, device: 'desktop' }), ['ev:view', 'page:/x/', 'dev:desktop']);
  assert.deepEqual(countersFor({ type: 'tel', path: '/contact/', entry: null, device: 'mobile' }), ['ev:tel', 'tel@:/contact/']);
  assert.deepEqual(countersFor({ type: 'cta', path: '/', entry: null, device: 'mobile', label: 'get-a-quote' }), ['ev:cta', 'cta@:/', 'cta:get-a-quote']);
});

test('cleanLabel', () => {
  assert.equal(cleanLabel('  Get a FREE quote! '), 'get-a-free-quote');
});

test('summarise: totals, groups and a full daily series', () => {
  const s = summarise([
    { day: '2026-12-01', counts: { 'ev:view': 10, 'ev:entry': 6, 'src:google': 4, 'src:direct': 2, 'ev:tel': 1 } },
    { day: '2026-12-03', counts: { 'ev:view': 5, 'ev:entry': 3, 'src:google': 1, 'src:ai': 2, 'ai:chatgpt': 2 } },
  ], '2026-12-01', '2026-12-03');
  assert.equal(s.days, 3);
  assert.deepEqual(s.totals, { view: 15, entry: 9, tel: 1 });
  assert.deepEqual(s.groups.src, [['google', 5], ['ai', 2], ['direct', 2]]);
  assert.deepEqual(s.daily.map((d) => d.view), [10, 0, 5]);
  assert.deepEqual(daysBetween('2026-12-30', '2027-01-02'), ['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
});

import { gscDays, summariseGsc, pickProperty, pagePath, recentRange } from './gsc.ts';

test('gscDays + summariseGsc: weighted position, top queries and pages', () => {
  const days = gscDays(
    [{ keys: ['2026-12-01'], clicks: 3, impressions: 100, position: 10 }, { keys: ['2026-12-02'], clicks: 1, impressions: 50, position: 4 }],
    [{ keys: ['2026-12-01', 'plumber poole'], clicks: 2, impressions: 60, position: 8 }, { keys: ['2026-12-02', 'plumber poole'], clicks: 1, impressions: 20, position: 4 }],
    [{ keys: ['2026-12-01', 'https://x.co.uk/boilers/?a=1'], clicks: 3, impressions: 90, position: 9 }],
  );
  assert.deepEqual(days.get('2026-12-01'), { clicks: 3, impr: 100, posw: 1000, 'qc:plumber poole': 2, 'qi:plumber poole': 60, 'qw:plumber poole': 480, 'pc:/boilers/': 3, 'pi:/boilers/': 90, 'pw:/boilers/': 810 });
  const s = summariseGsc([...days].map(([day, counts]) => ({ day, counts })), ['2026-12-01', '2026-12-02', '2026-12-03']);
  assert.equal(s.clicks, 4);
  assert.equal(s.impressions, 150);
  assert.equal(s.position, 8); // (1000 + 200) / 150
  assert.deepEqual(s.queries[0], { key: 'plumber poole', clicks: 3, impressions: 80, ctr: 3 / 80, position: 7 });
  assert.equal(s.pages[0].key, '/boilers/');
  assert.deepEqual(s.daily.map((d) => d.position), [10, 4, null]);
});

test('pickProperty prefers the domain property', () => {
  assert.equal(pickProperty('https://www.tjplumbing.co.uk/', ['https://tjplumbing.co.uk/', 'sc-domain:tjplumbing.co.uk']), 'sc-domain:tjplumbing.co.uk');
  assert.equal(pickProperty('tjplumbing.co.uk', ['https://www.tjplumbing.co.uk/']), 'https://www.tjplumbing.co.uk/');
  assert.equal(pickProperty('https://other.co.uk', ['sc-domain:tjplumbing.co.uk']), null);
  assert.equal(pagePath('https://x.co.uk/a/b/?q=1'), '/a/b/');
});

test('recentRange', () => {
  assert.deepEqual(recentRange('2026-12-09', 5), { from: '2026-12-05', to: '2026-12-09' });
  assert.deepEqual(recentRange('2026-12-09', 3, 1), { from: '2026-12-06', to: '2026-12-08' });
});
