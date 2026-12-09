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
