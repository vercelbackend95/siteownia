// Client payments through Stripe: Bacs Direct Debit (card as a fallback the client can pick) for the monthly plan,
// with the one-off amount (setup fee, website, Google listing) on the first invoice. Amounts come from the client's
// row ("Miesięcznie £", "Jednorazowo £"), which the panel fills from data/pricing.ts.
// Setup and testing: klienci/README.md, section „Płatności (Stripe)”.
import { stripe, type StripeObject } from './stripe';
import { updateBilling, loadClient, type Client } from './panel-store';
import { payLink } from './client-link';
import { sendAny } from './mailer';
import { BILLING } from '../data/panel';
import { PRICES } from '../data/pricing';

/** Bacs Direct Debit first; card for clients who would rather pay that way. */
export const PAY_METHODS = ['bacs_debit', 'card'];

const pence = (gbp: number) => Math.round(gbp * 100);
const email = (s: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim()) ? s.trim() : '');

/** What the client pays, in words for the payment page and on Stripe's invoice. */
export function planLines(c: Client, pl: boolean) {
  const plan = c.plan === 'Wzrost' ? (pl ? 'Wzrost' : 'Growth') : c.plan;
  const monthlyName = `Tradesbury ${plan}${c.withWebsite ? (pl ? ' ze stroną' : ' with website') : ''}`;
  const oneOffName = c.monthly > 0
    ? (pl ? 'Opłata startowa' : 'Setup fee')
    : c.plan === 'Strona jednorazowo' ? (pl ? 'Strona internetowa' : 'Website')
    : c.plan === 'Wizytówka' ? (pl ? 'Wizytówka Google' : 'Google Business Profile setup')
    : (pl ? 'Usługa jednorazowa' : 'One-off service');
  return { monthlyName, oneOffName };
}

/** Terms (/pl/warunki/, clause 5): a one-off website is paid in two halves, the first before I start (non-refundable),
 *  the second before publication. The same payment link takes the first half, then, once it is paid, the second. */
export const splitsInHalf = (c: Client) => !(c.monthly > 0) && c.plan === 'Strona jednorazowo' && c.oneOff > 0;

/** What the payment link takes now: the whole one-off amount, or for a one-off website the half that is due. */
export function dueNow(c: Client): { amount: number; part: 0 | 1 | 2; total: number } {
  if (!splitsInHalf(c)) return { amount: c.oneOff, part: 0, total: c.oneOff };
  const first = Math.round((c.oneOff / 2) * 100) / 100;
  return c.billing === BILLING.half
    ? { amount: Math.round((c.oneOff - first) * 100) / 100, part: 2, total: c.oneOff }
    : { amount: first, part: 1, total: c.oneOff };
}

/** A billable client: has an amount and is not already paying through Stripe. */
export function canStart(c: Client): boolean {
  return (c.monthly > 0 || c.oneOff > 0) && ![BILLING.mandate, BILLING.pending, BILLING.paid, BILLING.failed].includes((c.billing || '') as never);
}

/** Terms (/pl/warunki/): on a plan with a website the setup fee is paid on order and the monthly payments start when the
 *  website is published. So while the client is "Wdrożenie", Checkout takes only the setup fee and saves the Direct
 *  Debit mandate; "Uruchom abonament" in the panel starts the monthly plan on publication (startSubscription). */
export const waitsForLaunch = (c: Client) => c.monthly > 0 && c.withWebsite && c.status === 'Wdrożenie' && !c.stripeSubscription;

/** The panel can start the monthly plan: the mandate is saved and there is no plan in Stripe yet. */
export const canLaunch = (c: Client) => c.monthly > 0 && !!c.stripeCustomer && !c.stripeSubscription;

/** Creates a Checkout session for the client and answers its URL (valid 24 hours; the page makes a new one each time). */
export async function startCheckout(c: Client, origin: string): Promise<string> {
  const pl = c.lang === 'pl';
  const { monthlyName, oneOffName } = planLines(c, pl);
  const back = payLink(origin, c.id);
  const later = waitsForLaunch(c);
  const sub = c.monthly > 0 && !later;
  const items: Record<string, unknown>[] = [];
  if (sub) items.push({ quantity: 1, price_data: { currency: 'gbp', unit_amount: pence(c.monthly), recurring: { interval: 'month' }, product_data: { name: monthlyName } } });
  const due = dueNow(c);
  const itemName = due.part ? `${oneOffName} (${due.part}/2)` : oneOffName;
  if (due.amount > 0) items.push({ quantity: 1, price_data: { currency: 'gbp', unit_amount: pence(due.amount), product_data: { name: itemName } } });
  const meta: Record<string, string> = due.part ? { client: c.id, part: String(due.part) } : { client: c.id };
  // Setup fee now and the mandate saved for the plan (or only the mandate when there is no setup fee).
  const mode = sub ? 'subscription' : items.length ? 'payment' : 'setup';
  // Setup mode does not create a customer, and the saved mandate must belong to one.
  if (mode === 'setup' && !c.stripeCustomer) {
    const cus = await stripe('POST', 'customers', { name: c.name, email: email(c.contact) || email(c.notifyEmail) || undefined, metadata: meta });
    c = { ...c, stripeCustomer: String(cus.id) };
    await updateBilling({ client: c.id, customer: c.stripeCustomer });
  }
  const session = await stripe('POST', 'checkout/sessions', {
    mode,
    payment_method_types: PAY_METHODS,
    ...(items.length ? { line_items: items } : { currency: 'gbp' }),
    client_reference_id: c.id,
    metadata: meta,
    ...(mode === 'subscription' ? { subscription_data: { metadata: meta, description: c.name } }
      : mode === 'payment' ? { payment_intent_data: { metadata: meta, description: `${itemName}: ${c.name}`, ...(later ? { setup_future_usage: 'off_session' } : {}) } }
      : { setup_intent_data: { metadata: meta, description: c.name } }),
    ...(c.stripeCustomer ? { customer: c.stripeCustomer } : { customer_email: email(c.contact) || email(c.notifyEmail) || undefined, ...(mode === 'payment' ? { customer_creation: 'always' } : {}) }),
    locale: pl ? 'pl' : 'en-GB',
    success_url: `${back}&ok=1`,
    cancel_url: back,
  });
  return String(session.url || '');
}

/** Starts the monthly plan on the saved Direct Debit mandate (panel → "Uruchom abonament", when the website goes live). */
export async function startSubscription(c: Client): Promise<string> {
  if (!canLaunch(c)) throw new Error('brak zapisanego polecenia zapłaty albo abonament już jest');
  const customer = encodeURIComponent(String(c.stripeCustomer));
  let pm = '';
  for (const type of PAY_METHODS) {
    const list = await stripe('GET', `customers/${customer}/payment_methods`, { type, limit: 1 });
    pm = String(list?.data?.[0]?.id || '');
    if (pm) break;
  }
  if (!pm) throw new Error('klient nie ma zapisanego konta ani karty: wyślij mu link do płatności');
  const { monthlyName } = planLines(c, c.lang === 'pl');
  const product = await stripe('POST', 'products', { name: monthlyName, metadata: { client: c.id } });
  const sub = await stripe('POST', 'subscriptions', {
    customer: c.stripeCustomer,
    default_payment_method: pm,
    items: [{ price_data: { currency: 'gbp', unit_amount: pence(c.monthly), recurring: { interval: 'month' }, product: product.id } }],
    metadata: { client: c.id },
    description: c.name,
  });
  await updateBilling({ client: c.id, subscription: String(sub.id), status: BILLING.pending });
  return String(sub.id);
}

/** Cancels the client's plan at the end of the period they already paid for (button in the panel). */
export async function cancelAtPeriodEnd(subscription: string) {
  return stripe('POST', `subscriptions/${encodeURIComponent(subscription)}`, { cancel_at_period_end: true });
}

const ownerMail = (subject: string, text: string) => sendAny({ to: 'owner', subject, text }).catch(() => ({ ok: false }));
const gbp = (pence: number) => `£${(pence / 100).toFixed(2).replace(/\.00$/, '')}`;
const ymd = (unix?: number) => (unix ? new Date(unix * 1000).toISOString().slice(0, 10) : '');

/** The client id Stripe carries back in metadata, wherever this API version puts it on the object. */
function clientOf(o: StripeObject): string {
  return String(
    o?.metadata?.client || o?.client_reference_id
    || o?.parent?.subscription_details?.metadata?.client || o?.subscription_details?.metadata?.client
    || o?.lines?.data?.[0]?.metadata?.client || '',
  );
}
/** Which half of a one-off website a Checkout session paid (0 when it is not split). */
const partOf = (o: StripeObject) => Number(o?.metadata?.part) || 0;
/** Status after a one-off payment went through: the first half leaves the second one due. */
const paidStatus = (o: StripeObject) => (partOf(o) === 1 ? BILLING.half : BILLING.paid);
const subscriptionOf = (inv: StripeObject) => String(inv?.parent?.subscription_details?.subscription || inv?.subscription || '');

/** After the 12th plan payment of a plan with a website: the website is the client's, the plan drops by £20. */
async function websiteHandover(c: Client, subscription: string) {
  const sub = await stripe('GET', `subscriptions/${encodeURIComponent(subscription)}`);
  const item = sub?.items?.data?.[0];
  if (!item?.price) throw new Error('brak pozycji w subskrypcji');
  const now = Number(item.price.unit_amount) || pence(c.monthly);
  const next = Math.max(0, now - pence(PRICES.withWebsiteExtra));
  await stripe('POST', `subscriptions/${encodeURIComponent(subscription)}`, {
    items: [{ id: item.id, price_data: { currency: 'gbp', unit_amount: next, recurring: { interval: 'month' }, product: typeof item.price.product === 'string' ? item.price.product : item.price.product?.id } }],
    proration_behavior: 'none',
  });
  await updateBilling({ client: c.id, withWebsite: false, monthly: next / 100 });
  return { now, next };
}

/** Handles one verified Stripe event. Answers a short note for the log. */
export async function handleEvent(ev: StripeObject): Promise<string> {
  const o = ev?.data?.object || {};
  const client = clientOf(o);
  if (!client) return `pominięte ${ev.type}: brak klienta w metadata`;
  let known = '';
  const name = async () => (known ||= (await loadClient(client)).client?.name || client);

  switch (ev.type) {
    case 'checkout.session.completed': {
      const paidNow = o.payment_status === 'paid';
      await updateBilling({
        client, customer: String(o.customer || ''), subscription: String(o.subscription || ''),
        status: o.mode === 'setup' ? BILLING.mandate : o.mode === 'payment' && paidNow ? paidStatus(o) : BILLING.pending,
        ...(o.mode === 'payment' && paidNow ? { payment: { id: String(o.id), kind: 'jednorazowa', amount: (o.amount_total || 0) / 100 } } : {}),
      });
      await ownerMail(`Płatności ustawione: ${await name()}`, `${await name()} przeszedł przez płatność (${o.mode === 'subscription' ? 'abonament' : o.mode === 'setup' ? 'samo polecenie zapłaty' : partOf(o) ? `strona jednorazowo, ${partOf(o)}. połowa` : 'jednorazowo'}, ${gbp(o.amount_total || 0)} na start). ${paidNow ? 'Opłacone.' : 'Polecenie zapłaty w toku: pierwsza płatność zwykle po 3 dniach roboczych.'}${o.mode !== 'subscription' && (await loadClient(client)).client?.monthly ? '\n\nAbonament ruszy, gdy w panelu klikniesz „Uruchom abonament” (po publikacji strony).' : ''}${partOf(o) === 1 ? '\n\nTo pierwsza (bezzwrotna) połowa za stronę. Przed publikacją wyślij klientowi ten sam link do płatności: pobierze drugą połowę.' : ''}\n\nPanel: /panel/`);
      return 'checkout ok';
    }
    case 'checkout.session.async_payment_succeeded': {
      if (o.mode !== 'payment') return 'subskrypcję liczy invoice.paid';
      await updateBilling({ client, status: paidStatus(o), payment: { id: String(o.id), kind: 'jednorazowa', amount: (o.amount_total || 0) / 100 } });
      return 'jednorazowa ok';
    }
    case 'checkout.session.async_payment_failed': {
      // The second half failing keeps "Połowa opłacona", so the same link asks for the second half again.
      await updateBilling({ client, status: partOf(o) === 2 ? BILLING.half : BILLING.failed, payment: { id: `${o.id}:fail`, kind: 'nieudana', amount: (o.amount_total || 0) / 100 } });
      await ownerMail(`Płatność nie przeszła: ${await name()}`, `${partOf(o) === 2 ? 'Druga połowa za stronę' : 'Pierwsza płatność'} ${await name()} (${gbp(o.amount_total || 0)}) nie przeszła. Wyślij klientowi link do płatności jeszcze raz (panel → klient → Kopiuj link do płatności).`);
      return 'jednorazowa nieudana';
    }
    case 'invoice.paid': {
      if (!(o.amount_paid > 0)) return 'faktura zerowa';
      const subId = subscriptionOf(o);
      const r = await updateBilling({ client, status: BILLING.paid, subscription: subId || undefined, payment: { id: String(o.id), kind: 'opłata', amount: o.amount_paid / 100, note: ymd(o.status_transitions?.paid_at) } });
      if (r.duplicate || !subId) return 'opłata (powtórka)';
      const c = (await loadClient(client)).client;
      if (c && c.withWebsite && r.payments === PRICES.codeAfterPayments) {
        try {
          const h = await websiteHandover(c, subId);
          await ownerMail(`${PRICES.codeAfterPayments} opłat: strona przechodzi na ${c.name}`, `${c.name} zapłacił ${PRICES.codeAfterPayments}. ratę. Zgodnie z warunkami strona jest teraz jego, a abonament spadł z ${gbp(h.now)} do ${gbp(h.next)} od następnej płatności (zmienione w Stripe i w arkuszu).\n\nNapisz do klienta i przekaż mu kod strony, jeśli chce.`);
        } catch (err) {
          await ownerMail(`Zmień abonament ręcznie: ${c.name}`, `${c.name} zapłacił ${PRICES.codeAfterPayments}. ratę, ale nie udało mi się obniżyć abonamentu o £${PRICES.withWebsiteExtra} w Stripe (${err instanceof Error ? err.message : err}). Zrób to w Stripe: Subscriptions → ${subId} → Update.`);
        }
      }
      return r.saved ? `opłata nr ${r.payments}` : "opłata (bez arkusza)";
    }
    case 'invoice.payment_failed': {
      await updateBilling({ client, status: BILLING.failed, payment: { id: `${o.id}:fail:${o.attempt_count || 1}`, kind: 'nieudana', amount: (o.amount_due || 0) / 100, note: o.last_finalization_error?.message || '' } });
      await ownerMail(`Płatność nie przeszła: ${await name()}`, `Płatność ${await name()} (${gbp(o.amount_due || 0)}, próba ${o.attempt_count || 1}) nie przeszła. Stripe spróbuje jeszcze raz sam. Jeśli polecenie zapłaty zostało anulowane, wyślij klientowi link do płatności z panelu.`);
      return 'nieudana';
    }
    case 'customer.subscription.updated': {
      if (o.cancel_at_period_end) await updateBilling({ client, status: `${BILLING.ending} ${ymd(o.cancel_at || o.current_period_end || o.items?.data?.[0]?.current_period_end)}`.trim() });
      else if (ev.data?.previous_attributes?.cancel_at_period_end === true) await updateBilling({ client, status: BILLING.paid });
      return 'subskrypcja zmieniona';
    }
    case 'customer.subscription.deleted': {
      await updateBilling({ client, status: BILLING.cancelled });
      await ownerMail(`Abonament zakończony: ${await name()}`, `Abonament ${await name()} w Stripe jest zakończony. Zmień status klienta w panelu, jeśli odchodzi.`);
      return 'subskrypcja zakończona';
    }
    default:
      return `pominięte ${ev.type}`;
  }
}
