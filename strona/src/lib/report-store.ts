// Report drafts and preferences in the metrics table. Drafts: pk "draft", sk "<yyyy-mm>#<client>"; the monthly email
// waits 24 h for Bartek's look (/panel/raporty/), then goes out by itself unless held. Preferences: pk "pref",
// sk "<client>" (weekly email on or off; off by default).
import { ddb, table, metricsReady, DynamoError } from './metrics-store';

export type DraftStatus = 'draft' | 'held' | 'sent' | 'failed';
export type Draft = { ym: string; client: string; status: DraftStatus; created: string; sendAfter: string; sentAt?: string; via?: string; to?: string; error?: string };

type Item = Record<string, { S?: string; BOOL?: boolean }>;
const S = (v: string) => ({ S: v });

function toItem(d: Draft): Item {
  const it: Item = { pk: S('draft'), sk: S(`${d.ym}#${d.client}`) };
  for (const [k, v] of Object.entries(d)) if (v !== undefined && v !== '') it[k] = S(String(v));
  return it;
}
const fromItem = (it: Item): Draft => ({
  ym: it.ym?.S || '', client: it.client?.S || '', status: (it.status?.S || 'draft') as DraftStatus, created: it.created?.S || '', sendAfter: it.sendAfter?.S || '',
  sentAt: it.sentAt?.S, via: it.via?.S, to: it.to?.S, error: it.error?.S,
});

/** Creates the draft unless one exists for that month and client (a re-run never sends twice). */
export async function createDraft(d: Draft): Promise<boolean> {
  try {
    await ddb('PutItem', { TableName: table(), Item: toItem(d), ConditionExpression: 'attribute_not_exists(pk)' });
    return true;
  } catch (err) {
    if (err instanceof DynamoError && err.type === 'ConditionalCheckFailedException') return false;
    throw err;
  }
}

export async function saveDraft(d: Draft): Promise<void> {
  await ddb('PutItem', { TableName: table(), Item: toItem(d) });
}

export async function loadDrafts(ym?: string): Promise<Draft[]> {
  if (!metricsReady()) return [];
  const a = await ddb<{ Items?: Item[] }>('Query', {
    TableName: table(),
    KeyConditionExpression: ym ? 'pk = :pk AND sk BETWEEN :from AND :to' : 'pk = :pk',
    ExpressionAttributeValues: { ':pk': S('draft'), ...(ym ? { ':from': S(`${ym}#`), ':to': S(`${ym}#~`) } : {}) },
  });
  return (a.Items || []).map(fromItem);
}

export async function loadDraft(ym: string, client: string): Promise<Draft | null> {
  return (await loadDrafts(ym)).find((d) => d.client === client) || null;
}

export type Prefs = { weekly: boolean };

export async function loadPrefs(): Promise<Map<string, Prefs>> {
  const out = new Map<string, Prefs>();
  if (!metricsReady()) return out;
  const a = await ddb<{ Items?: Item[] }>('Query', { TableName: table(), KeyConditionExpression: 'pk = :pk', ExpressionAttributeValues: { ':pk': S('pref') } });
  for (const it of a.Items || []) out.set(it.sk.S || '', { weekly: it.weekly?.BOOL === true });
  return out;
}

export async function savePrefs(client: string, p: Prefs): Promise<void> {
  await ddb('PutItem', { TableName: table(), Item: { pk: S('pref'), sk: S(client), weekly: { BOOL: p.weekly } } });
}
