// The shared backend's view of one client: name, website, status and where their enquiries go.
// Read from the Klienci tab (Code.gs action "client-config") and kept for 5 minutes in a warm function.
import { getSecret } from 'astro:env/server';
import type { ClientConfig } from '../data/klienci';

const cache = new Map<string, { at: number; value: ClientConfig | null }>();
const TTL = 5 * 60 * 1000;

export async function clientConfig(id: string): Promise<ClientConfig | null> {
  const hook = getSecret('LEAD_WEBHOOK_URL');
  if (!hook || !/^[0-9a-z-]{8,64}$/i.test(id)) return null;
  const hit = cache.get(id);
  if (hit && Date.now() - hit.at < TTL) return hit.value;
  try {
    const res = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'client-config', id }), signal: AbortSignal.timeout(8000) });
    const a = (await res.json().catch(() => ({}))) as { ok?: boolean; client?: ClientConfig };
    const value = a.ok && a.client ? a.client : null;
    cache.set(id, { at: Date.now(), value });
    return value;
  } catch (err) {
    console.error('[client] config failed for', id, err instanceof Error ? err.message : err);
    return null;
  }
}

/** Whether a browser on `origin` may send this client's form: the client's own site (with or without www). */
export function originAllowed(origin: string | null, c: ClientConfig): boolean {
  if (!origin) return true; // a plain form POST without JavaScript sends no Origin in some browsers
  const strip = (h: string) => h.toLowerCase().replace(/^www\./, '');
  try {
    const o = new URL(origin);
    if (import.meta.env.DEV && o.hostname === 'localhost') return true;
    return !!c.site && strip(o.hostname) === strip(new URL(c.site).hostname);
  } catch {
    return false;
  }
}

export const CLIENT_ACTIVE = ['Aktywny', 'Wdrożenie'];
