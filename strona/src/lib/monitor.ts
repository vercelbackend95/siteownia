// Automatic monitoring (Vercel Cron → /api/cron/monitor, every hour): every page of the site, every client's site
// and whether the client's form is on it, plus once a week a real test enquiry through the site's own form.
// Results go to the "Monitoring" tab of the lead sheet (Code.gs action "monitor-save"), which emails Bartek when
// something breaks or comes back (after 2 failed checks in a row, so one blip does not wake anyone).
import { getSecret } from 'astro:env/server';
import { checkSite, type Probe } from './panel-checks';
import { loadAll, type Client } from './panel-store';
import { clientConfig, CLIENT_ACTIVE } from './client-config';

export type MonitorResult = { key: string; label: string; url: string; ok: boolean; status: number; ms: number; note: string };

const fromProbe = (key: string, p: Probe, note = ''): MonitorResult =>
  ({ key, label: p.label, url: p.url, ok: p.ok, status: p.status, ms: p.ms, note: note || p.error || (p.ok ? '' : `kod ${p.status}`) });

/** A client's site: up, and does its home page carry this client's form (or at least the form script)? */
async function checkClient(c: Client): Promise<MonitorResult[]> {
  const t = Date.now();
  const out: MonitorResult[] = [];
  let html = '';
  let status = 0;
  let error = '';
  try {
    const res = await fetch(c.site, { redirect: 'follow', signal: AbortSignal.timeout(10000), headers: { 'user-agent': 'TradesburyMonitor/1.0' } });
    status = res.status;
    html = (res.headers.get('content-type') || '').includes('text/html') ? await res.text() : '';
  } catch (err) {
    error = err instanceof Error ? (err.name === 'TimeoutError' ? 'brak odpowiedzi w 10 s' : err.message) : String(err);
  }
  const up = status >= 200 && status < 400;
  out.push({ key: `site:${c.id}`, label: c.name, url: c.site, ok: up, status, ms: Date.now() - t, note: error || (up ? '' : `kod ${status}`) });
  if (up) {
    const hasForm = html.includes(`data-siteownia="${c.id}"`);
    const hasScript = /\/k\/form\.js/.test(html);
    // The config lookup is the first thing /api/k/lead does: if it fails, the form cannot take enquiries.
    const cfg = await clientConfig(c.id);
    const ok = !!cfg && CLIENT_ACTIVE.includes(cfg.status);
    out.push({
      key: `form:${c.id}`, label: `${c.name}: formularz`, url: c.site, ok, status: ok ? 200 : 0, ms: 0,
      note: !ok ? 'backend nie przyjmie zapytań (klient nieaktywny albo arkusz nie odpowiada)'
        : hasForm ? 'jest na stronie głównej' : hasScript ? 'skrypt jest, formularz na innej podstronie' : 'nie widać go na stronie głównej',
    });
  }
  return out;
}

/** A real enquiry through /api/lead, filed as "Test" in the sheet (the same as "Testuj formularz" in the panel). */
export async function formTest(origin: string): Promise<MonitorResult> {
  const t = Date.now();
  try {
    const res = await fetch(`${origin}/api/lead`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ step: 'full', lang: 'pl', source: 'panel-test', name: 'TEST automatyczny', contact: '07700 900000', need: 'other', message: 'Cotygodniowy test formularza. Nic nie rób.', ts: t - 10000 }),
      signal: AbortSignal.timeout(20000),
    });
    const a = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    const ok = res.ok && a.ok === true;
    return { key: 'form-test', label: 'Test formularza Tradesbury', url: `${origin}/api/lead`, ok, status: res.status, ms: Date.now() - t, note: ok ? 'zapytanie przyjęte' : String(a.error || `kod ${res.status}`) };
  } catch (err) {
    return { key: 'form-test', label: 'Test formularza Tradesbury', url: `${origin}/api/lead`, ok: false, status: 0, ms: Date.now() - t, note: err instanceof Error ? err.message : String(err) };
  }
}

export async function runMonitor(origin: string, withFormTest: boolean): Promise<MonitorResult[]> {
  const data = await loadAll();
  const clients = data.source === 'sheet' ? data.clients.filter((c) => CLIENT_ACTIVE.includes(c.status) && /^https?:\/\//.test(c.site)) : [];
  const [site, perClient, test] = await Promise.all([
    checkSite(origin),
    Promise.all(clients.map(checkClient)),
    withFormTest ? formTest(origin) : Promise.resolve(null),
  ]);
  return [
    ...site.map((p) => fromProbe(`page:${new URL(p.url).pathname}`, p)),
    ...perClient.flat(),
    ...(test ? [test] : []),
  ];
}

/** Sends results to the sheet. The sheet keeps the state, counts the week's checks and emails on a change. */
export async function saveMonitor(results: MonitorResult[]): Promise<{ ok: boolean; alerts?: number; error?: string }> {
  const hook = getSecret('LEAD_WEBHOOK_URL');
  if (!hook) return { ok: false, error: 'no_sheet' };
  try {
    const res = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'monitor-save', at: new Date().toISOString(), results }), signal: AbortSignal.timeout(20000) });
    const a = (await res.json().catch(() => ({}))) as { ok?: boolean; alerts?: number; error?: string };
    return { ok: !!a.ok, alerts: a.alerts, error: a.error };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
