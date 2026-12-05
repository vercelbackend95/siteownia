// Where the panel reads and writes its data. Today: the lead sheet through its Apps Script (LEAD_WEBHOOK_URL,
// actions "panel-list", "panel-update", "panel-client" in Code.gs). Without the sheet: sample data, marked as such.
// Every record carries a client id (OWN_CLIENT for Tradesbury), so moving to a database later replaces only this file.
import { getSecret } from 'astro:env/server';
import { OWN_CLIENT } from '../data/panel';

export type Enquiry = {
  id: string; client: string; date: string; status: string; next: string;
  name: string; contact: string; contactKind: string; need: string; business: string; town: string; site: string;
  heard: string; plans: string; addons: string; message: string; source: string; lang: string; notes: string; review: string;
};

export type Client = {
  id: string; name: string; person: string; contact: string; site: string; plan: string; withWebsite: boolean;
  monthly: number; oneOff: number; since: string; status: string; gbp: string; notes: string;
  /** Where enquiries from the client's website go (the shared form, /api/k/lead). */
  notifyEmail: string;
  /** Language of the monthly report and of my emails to the client: 'pl' or 'en'. */
  lang: string;
  /** The client's Google review link ("Ask for reviews"), used in review requests to their customers. */
  reviewUrl?: string;
  /** The client's inbox link (/k/skrzynka/), set by the panel when the client is saved. */
  inboxLink?: string;
  /** Payments (Stripe), written only by /api/stripe/webhook: status (BILLING in data/panel.ts), ids, paid count. */
  billing?: string; stripeCustomer?: string; stripeSubscription?: string; payments?: number; lastPaid?: string;
};

/** One monitored thing (a page, a client's site, a client's form, the weekly form test), as the sheet keeps it. */
export type Monitored = { key: string; label: string; url: string; ok: boolean; status: number; ms: number; note: string; checked: string; since: string; uptime: number | null };

export type StoreData = { source: 'sheet' | 'sample' | 'error'; error?: string; enquiries: Enquiry[]; clients: Client[]; monitoring: Monitored[] };

const hook = () => getSecret('LEAD_WEBHOOK_URL') || '';

async function call(body: Record<string, unknown>): Promise<Record<string, unknown>> {
  const res = await fetch(hook(), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const answer = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok || answer.ok !== true) throw new Error(String(answer.error || `arkusz odpowiedział ${res.status}`));
  return answer;
}

export async function loadAll(): Promise<StoreData> {
  if (!hook()) return { source: 'sample', ...sample(), monitoring: [] };
  try {
    const a = await call({ action: 'panel-list' });
    return { source: 'sheet', enquiries: (a.enquiries as Enquiry[]) || [], clients: (a.clients as Client[]) || [], monitoring: (a.monitoring as Monitored[]) || [] };
  } catch (err) {
    return { source: 'error', error: err instanceof Error ? err.message : String(err), enquiries: [], clients: [], monitoring: [] };
  }
}

export type EnquiryChange = { id: string; status?: string; next?: string; note?: string; /** Set by a client's inbox: the sheet refuses rows of other clients. */ client?: string };

/** Changes one enquiry. Status "Zakończone" makes the sheet ask the client for a review, as an edit in the sheet does. */
export async function updateEnquiry(change: EnquiryChange): Promise<{ ok: boolean; saved: boolean; review?: string; error?: string }> {
  if (!hook()) return { ok: true, saved: false };
  try {
    const a = await call({ action: 'panel-update', ...change });
    return { ok: true, saved: true, review: a.review ? String(a.review) : undefined };
  } catch (err) {
    return { ok: false, saved: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export type InboxData = { ok: boolean; sample?: boolean; error?: string; client?: { id: string; name: string; lang: string; plan: string; status: string }; enquiries: Enquiry[] };

/** One client's enquiries for their inbox (/k/skrzynka/). Without the sheet: sample rows. */
export async function loadInbox(clientId: string): Promise<InboxData> {
  if (!hook()) {
    const s = sample();
    return { ok: true, sample: true, client: { id: clientId, name: 'TJ Plumbing (example)', lang: 'en', plan: 'Wzrost', status: 'Aktywny' }, enquiries: s.enquiries.map((e) => ({ ...e, client: clientId })) };
  }
  try {
    const a = await call({ action: 'inbox-list', client: clientId });
    return { ok: true, client: a.client as InboxData['client'], enquiries: (a.enquiries as Enquiry[]) || [] };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err), enquiries: [] };
  }
}

/** Adds a client (no id) or changes one. */
export async function saveClient(client: Partial<Client>): Promise<{ ok: boolean; saved: boolean; id?: string; error?: string }> {
  if (!hook()) return { ok: true, saved: false, id: client.id || crypto.randomUUID() };
  try {
    const a = await call({ action: 'panel-client', client });
    return { ok: true, saved: true, id: String(a.id || '') };
  } catch (err) {
    return { ok: false, saved: false, error: err instanceof Error ? err.message : String(err) };
  }
}

/** One client with everything the sheet keeps, for the payment page and the Stripe webhook. */
export async function loadClient(id: string): Promise<{ ok: boolean; sample?: boolean; client?: Client; error?: string }> {
  if (!hook()) {
    const c = sample().clients.find((x) => x.id === id) || { ...sample().clients[0], id };
    return { ok: true, sample: true, client: c };
  }
  try {
    const a = await call({ action: 'billing-client', client: id });
    return { ok: true, client: a.client as Client };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export type BillingChange = {
  client: string; status?: string; customer?: string; subscription?: string;
  /** One payment, logged once per id (Stripe repeats webhooks): kind 'opłata' counts towards the 12 payments. */
  payment?: { id: string; kind: 'opłata' | 'jednorazowa' | 'nieudana'; amount: number; note?: string };
  /** After the 12th payment of a plan with a website: the website is the client's, the plan drops. */
  withWebsite?: boolean; monthly?: number;
};

/** Writes what Stripe reported. Answers how many plan payments the client has made and whether this one was new. */
export async function updateBilling(change: BillingChange): Promise<{ ok: boolean; saved: boolean; payments?: number; duplicate?: boolean; error?: string }> {
  if (!hook()) return { ok: true, saved: false };
  try {
    const a = await call({ action: 'billing-update', ...change });
    return { ok: true, saved: true, payments: Number(a.payments) || 0, duplicate: a.duplicate === true };
  } catch (err) {
    return { ok: false, saved: false, error: err instanceof Error ? err.message : String(err) };
  }
}

// Sample data: shows what the panel looks like before the sheet is connected. Never written anywhere.
function sample(): { enquiries: Enquiry[]; clients: Client[] } {
  const day = (d: number, h = 9) => { const t = new Date(); t.setDate(t.getDate() + d); t.setHours(h, 0, 0, 0); return t.toISOString(); };
  const base = { client: OWN_CLIENT, town: '', site: '', heard: '', plans: '', addons: '', lang: 'en', notes: '', review: '', business: '', message: '', need: '' };
  return {
    enquiries: [
      { ...base, id: 's1', date: day(0, 8), status: 'Nowe', next: day(0), name: 'Tom (przykład)', contact: 'tom@example.com', contactKind: 'e-mail', need: 'strona', business: 'TJ Plumbing', town: 'Poole', heard: 'Google', message: 'Need a website for my plumbing business, how soon can you start?', source: 'home', plans: 'growth' },
      { ...base, id: 's2', date: day(-1, 13), status: 'Oddzwonić', next: day(-1), name: '', contact: '+447700900123', contactKind: 'telefon', source: 'missed-call', notes: 'SMS wysłany' },
      { ...base, id: 's3', date: day(-4, 16), status: 'Oferta wysłana', next: day(2), name: 'Anna (przykład)', contact: '07700 900456', contactKind: 'telefon', need: 'wizytówka Google', business: 'Clean & Co', town: 'Bournemouth', lang: 'pl', source: 'gbp' },
      { ...base, id: 's4', date: day(-12, 10), status: 'Wygrane', next: '', name: 'Mark (przykład)', contact: 'mark@example.com', contactKind: 'e-mail', need: 'strona', business: 'MR Electrical', town: 'Christchurch', source: 'pricing' },
      { ...base, id: 's6', client: 'c1', date: day(-2, 18), status: 'Nowe', next: day(-1), name: 'Dave (przykład)', contact: '07700 900789', contactKind: 'telefon', need: 'Fuse board', town: 'BH23', message: 'Need a quote for a new consumer unit.', source: 'web /' },
      { ...base, id: 's5', date: day(-30, 11), status: 'Zakończone', next: '', name: 'Kasia (przykład)', contact: 'kasia@example.com', contactKind: 'e-mail', need: 'strona', business: 'Kasia Beauty', source: 'home', lang: 'pl', review: 'wysłana' },
    ],
    clients: [
      { id: 'c1', name: 'MR Electrical (przykład)', person: 'Mark', contact: 'mark@example.com', site: 'https://example.com', plan: 'Wzrost', withWebsite: true, monthly: 89, oneOff: 49, since: day(-10).slice(0, 10), status: 'Aktywny', gbp: '', notes: '', notifyEmail: 'mark@example.com', lang: 'en', billing: 'Opłacone', payments: 3, lastPaid: day(-10).slice(0, 10) },
      { id: 'c2', name: 'Kasia Beauty (przykład)', person: 'Kasia', contact: 'kasia@example.com', site: 'https://example.org', plan: 'Strona jednorazowo', withWebsite: false, monthly: 0, oneOff: 495, since: day(-40).slice(0, 10), status: 'Aktywny', gbp: '', notes: 'Plan bez strony od przyszłego miesiąca?', notifyEmail: '', lang: 'pl' },
    ],
  };
}
