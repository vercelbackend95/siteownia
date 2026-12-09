// Stand-in for the Google APIs the reports use (token, Search Console sites and searchAnalytics), for local tests:
//   node scripts/google-mock.mjs 8124   then   GOOGLE_API_ENDPOINT=http://localhost:8124 + any GOOGLE_SERVICE_ACCOUNT key
// Answers made-up but consistent numbers for the property sc-domain:tradesbury.co.uk.
import http from 'node:http';

const port = Number(process.argv[2] || 8124);
const QUERIES = ['web design bournemouth', 'website for plumbers', 'tradesbury', 'website for electricians uk', 'pay monthly website'];
const PAGES = ['/', '/web-design-bournemouth/', '/website-for-plumbers/', '/pricing/'];
const seed = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

function* days(from, to) {
  for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) yield d.toISOString().slice(0, 10);
}

http.createServer((req, res) => {
  let raw = '';
  req.on('data', (c) => { raw += c; });
  req.on('end', () => {
    const send = (code, o) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); };
    if (req.url === '/token') return raw.includes('assertion=') ? send(200, { access_token: 'mock-token', expires_in: 3600 }) : send(400, { error: 'invalid_grant' });
    if (req.headers.authorization !== 'Bearer mock-token') return send(401, { error: { message: 'no token' } });
    if (req.url === '/webmasters/v3/sites') return send(200, { siteEntry: [{ siteUrl: 'sc-domain:tradesbury.co.uk', permissionLevel: 'siteRestrictedUser' }] });
    const m = req.url.match(/^\/webmasters\/v3\/sites\/(.+)\/searchAnalytics\/query$/);
    if (!m) return send(404, { error: { message: 'not found' } });
    if (decodeURIComponent(m[1]) !== 'sc-domain:tradesbury.co.uk') return send(403, { error: { message: 'User does not have sufficient permission' } });
    const b = JSON.parse(raw);
    if (b.startRow) return send(200, {});
    const rows = [];
    for (const d of days(b.startDate, b.endDate)) {
      const age = (Date.parse('2026-12-09') - Date.parse(d)) / 864e5;
      const grow = Math.max(0, 1 - age / 400);
      if (b.dimensions.length === 1) {
        const impressions = Math.round(5 + 60 * grow + (seed(d) % 15));
        rows.push({ keys: [d], clicks: Math.round(impressions * 0.04), impressions, ctr: 0.04, position: 30 - 18 * grow });
      } else {
        const list = b.dimensions[1] === 'query' ? QUERIES : PAGES.map((p) => 'https://tradesbury.co.uk' + p);
        list.forEach((k, i) => {
          const impressions = Math.round((3 + 20 * grow) / (i + 1) + (seed(d + k) % 4));
          rows.push({ keys: [d, k], clicks: Math.round(impressions * 0.05), impressions, ctr: 0.05, position: 8 + i * 4 + (seed(k + d) % 5) });
        });
      }
    }
    send(200, { rows });
  });
}).listen(port, () => console.log(`google-mock on :${port}`));
