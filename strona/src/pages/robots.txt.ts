// robots.txt: everything open to search and AI crawlers (brief), the API and the owner's panel closed. Until D0 every page still
// carries a noindex meta tag (business.ts: indexable), which is what keeps the preview out of the index.
import type { APIRoute } from 'astro';
import { BUSINESS } from '../data/business';

const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

export const GET: APIRoute = () => {
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /panel/',
    'Disallow: /k/skrzynka/',
    'Disallow: /k/platnosc/',
    '',
    ...AI_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', 'Disallow: /api/', 'Disallow: /panel/', 'Disallow: /k/skrzynka/',
    'Disallow: /k/platnosc/', '']),
    `Sitemap: ${BUSINESS.siteUrl}/sitemap-index.xml`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
