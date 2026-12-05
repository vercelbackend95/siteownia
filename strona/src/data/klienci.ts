// Words the shared enquiry backend sends for a client's website (client sites are always in English).
// The client's own name signs every email; Tradesbury appears only in the small print.
import { BUSINESS } from './business';

export type ClientConfig = { id: string; name: string; site: string; status: string; notifyEmail: string; reviewUrl?: string; lang?: string; plan?: string };

export type ClientLead = { name: string; contact: string; contactKind: string; service: string; town: string; message: string; extra: [string, string][]; page: string };

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/.*$/, '');

export const CLIENT_MAIL = {
  /** To the client: a new enquiry from their website. */
  owner: (c: ClientConfig, l: ClientLead) => ({
    subject: `New enquiry from your website: ${l.name || l.contact}`,
    text: [
      `New enquiry on ${host(c.site) || 'your website'}.`,
      '',
      `Name: ${l.name || '-'}`,
      `Contact: ${l.contact}`,
      l.service ? `Service: ${l.service}` : null,
      l.town ? `Area / postcode: ${l.town}` : null,
      ...l.extra.map(([k, v]) => `${k}: ${v}`),
      '',
      l.message || '(no message)',
      '',
      l.contactKind === 'email' ? 'Reply to this email to answer them directly.' : 'Ring or text them back as soon as you can.',
      '',
      `—\nSent by your website's enquiry system (${BUSINESS.shortName}). Page: ${l.page || '-'}`,
    ].filter((x) => x !== null).join('\n'),
  }),
  /** To the client's customer after a finished job (status "Zakończone"), and one reminder 5 days later.
   *  The same request for every finished job: no reward, no filtering by how happy they are (DMCC). */
  review: (c: ClientConfig, name: string, reminder: boolean) => ({
    subject: reminder ? `A quick reminder from ${c.name}` : `How did we do? A short review for ${c.name}`,
    text: `Hi${name ? ` ${name}` : ''},\n\n${reminder
      ? `just a gentle reminder in case our last email got buried: if you have a minute, a few honest words about the job would help ${c.name} a lot.`
      : `thanks for choosing ${c.name}. If you have a minute, could you leave a few honest words about how the job went? Other people read Google reviews before they pick someone, so each one really helps.`}\n\n${c.reviewUrl}\n\nTwo or three sentences are plenty. If anything isn't right, just reply to this email.\n\n${c.name}\n${host(c.site)}\n\n—\nSent for ${c.name} because you used their services. ${reminder ? 'This is the last email about it.' : 'At most one short reminder will follow.'}`,
  }),
  /** To the visitor, when they gave an email: the client's name, the client's reply-to. */
  confirm: (c: ClientConfig, name: string) => ({
    subject: `Thanks for your enquiry, ${c.name}`,
    text: `Hi${name ? ` ${name}` : ''},\n\nthanks for getting in touch with ${c.name}. Your enquiry has arrived and we'll get back to you as soon as we can.\n\nIf you'd like to add anything, such as photos or a good time to call, just reply to this email.\n\n${c.name}\n${host(c.site)}\n\n—\nThis is an automatic message, sent because this address was entered in the enquiry form on ${host(c.site) || 'our website'}. If that wasn't you, please ignore it: nothing else will be sent.`,
  }),
};
