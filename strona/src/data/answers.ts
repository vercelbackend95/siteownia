// Ready answers to common client questions, for the panel's "Odpowiedzi" section.
// The text lives in odpowiedzi.md next to this file (Bartek edits it like any document); this only reads it at build.
// Polish and English answers are written separately, not translated. Some questions have only one language.
import raw from './odpowiedzi.md?raw';

export type Answer = { n: number; group: string; q: string; pl: string; en: string };

/** Markdown to the plain text that goes into WhatsApp or an email. */
const plain = (s: string) => s
  .replace(/\*\*(.+?)\*\*/g, '$1')
  .replace(/`([^`]+)`/g, '$1')
  .replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, '$1')
  .trim();

function parse(md: string): Answer[] {
  const out: Answer[] = [];
  let group = '';
  let cur: Answer | null = null;
  for (const line of md.replace(/\r/g, '').split('\n')) {
    const g = line.match(/^## (.+)/);
    if (g) { group = g[1].trim(); cur = null; continue; }
    const h = line.match(/^### (\d+)\.\s*(.+)/);
    if (h) { cur = { n: Number(h[1]), group, q: plain(h[2]), pl: '', en: '' }; out.push(cur); continue; }
    if (!cur) continue;
    const a = line.match(/^\*\*(PL|EN):\*\*\s*(.+)/);
    if (a) cur[a[1] === 'PL' ? 'pl' : 'en'] = plain(a[2]);
  }
  return out.filter((a) => a.pl || a.en);
}

export const ANSWERS = parse(raw);
export const ANSWER_GROUPS = [...new Set(ANSWERS.map((a) => a.group))];
