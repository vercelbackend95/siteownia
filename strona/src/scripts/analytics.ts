// Vercel Web Analytics on every public page (Base.astro loads this unless the page is noindex: panel, /k/, /system/).
// No cookies and nothing stored in the browser, so no consent banner is needed (UK GDPR / PECR).
// Custom events (Pro plan: at most 2 properties each):
//   cta_click {label, page}          a main button or link: .btn-primary, .btn-lime, .btn-line, [data-track]
//   tel_click / email_click / whatsapp_click / messenger_click {page}   from the link's href, or its data-ev
//   form_start {form, page}          first time someone types or picks something in an enquiry form
//   lead_step1 {source, page}, lead_step2 {page}, plan_toggle, plan_choose   sent by site.ts through track()
// Our own counter (public/k/t.js, /api/k/event, DynamoDB) counts the same things for the reports; this one is the
// Vercel dashboard view. Both are cookie-free.
import { inject, track as vaTrack } from '@vercel/analytics';

const page = () => location.pathname;

export function track(name: string, data: Record<string, string> = {}) {
  try { vaTrack(name, { ...data, page: page() }); } catch { /* analytics is optional */ }
}

const contactEvent = (href: string) => {
  if (/^tel:/i.test(href)) return 'tel_click';
  if (/^mailto:/i.test(href)) return 'email_click';
  if (/wa\.me\/|api\.whatsapp\.com|^whatsapp:/i.test(href)) return 'whatsapp_click';
  if (/m\.me\/|messenger\.com/i.test(href)) return 'messenger_click';
  return '';
};

const label = (el: Element) =>
  (el.getAttribute('data-track') || el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);

let started = false;

export function initAnalytics() {
  if (started) return;
  started = true;
  // Vercel serves the script only on a deployment; a local preview has none to load.
  if (!/^(localhost|127\.|\[::1\]$)/.test(location.hostname)) {
    try { inject({ mode: 'production' }); } catch { /* blocked or offline */ }
  }

  document.addEventListener('click', (e) => {
    const t = e.target as Element | null;
    if (!t?.closest) return;
    const a = t.closest<HTMLElement>('a[href], [data-ev]');
    if (a) {
      const name = a.dataset.ev || contactEvent(a.getAttribute('href') || '');
      if (name) return track(name);
    }
    const b = t.closest('[data-track], .btn-primary, .btn-lime, .btn-line');
    if (b && !b.closest('form')) track('cta_click', { label: label(b) });
  }, true);

  const begun = new Set<HTMLFormElement>();
  const onInput = (e: Event) => {
    const f = (e.target as Element | null)?.closest?.<HTMLFormElement>('form[data-form]');
    if (!f || begun.has(f)) return;
    begun.add(f);
    track('form_start', { form: f.dataset.form || 'form' });
  };
  document.addEventListener('input', onInput, true);
  document.addEventListener('change', onInput, true);
}
