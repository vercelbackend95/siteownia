// Where the numbers live: one DynamoDB table (LEAD_METRICS_TABLE, default "tradesbury-metrics", region LEAD_AWS_REGION),
// called over its JSON API and signed by hand like SES (lib/aws.ts), so no AWS SDK. Without AWS keys every call does
// nothing and reads return no days: the site keeps working and the panel shows that the database is not connected.
//
// Items (pk, sk):
//   m#<client>       <yyyy-mm-dd>   one item per client and day; every counter is a number attribute ("ev:view": 41, "src:google": 12 …)
//   u#<client>#<day> <hash>         "this visitor was already counted today", deleted by TTL after 2 days
// Later stages add other sort keys under m#<client> (gsc#<day>, gbp#<day>), which a date range never matches.
import { createHmac } from 'node:crypto';
import { getSecret } from 'astro:env/server';
import { awsCreds, signV4 } from './aws';
import type { Day } from './metrics';

export const table = () => getSecret('LEAD_METRICS_TABLE') || 'tradesbury-metrics';
export const metricsReady = () => !!awsCreds();

type Attr = { S?: string; N?: string };

export class DynamoError extends Error {
  constructor(public type: string, message: string) { super(message); }
}

export async function ddb<T = Record<string, unknown>>(op: string, payload: Record<string, unknown>): Promise<T> {
  const c = awsCreds();
  if (!c) throw new DynamoError('NotConfigured', 'LEAD_AWS_KEY_ID / LEAD_AWS_SECRET are not set');
  const url = getSecret('LEAD_METRICS_ENDPOINT') || `https://dynamodb.${c.region}.amazonaws.com/`;
  const body = JSON.stringify(payload);
  const headers = signV4({
    method: 'POST', url, service: 'dynamodb', region: c.region, keyId: c.keyId, secret: c.secret, body,
    headers: { 'content-type': 'application/x-amz-json-1.0', 'x-amz-target': `DynamoDB_20120810.${op}` },
  });
  const res = await fetch(url, { method: 'POST', headers, body, signal: AbortSignal.timeout(6000) });
  const out = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const type = String(out.__type || res.status).split('#').pop() || String(res.status);
    throw new DynamoError(type, String(out.message || out.Message || type));
  }
  return out as T;
}

/**
 * The visitor's fingerprint for one day: an HMAC of IP + browser + client with a key that changes every day and is
 * never stored, so yesterday's hashes cannot be linked to today's and nothing leads back to the person.
 */
export function visitorHash(client: string, day: string, ip: string, ua: string): string {
  const secret = getSecret('LEAD_INTERNAL_KEY') || getSecret('PANEL_PASSWORD') || 'tradesbury-metrics';
  const dayKey = createHmac('sha256', secret).update('visitor-salt|' + day).digest();
  return createHmac('sha256', dayKey).update(`${client}|${ip}|${ua}`).digest('base64url').slice(0, 22);
}

/** Adds one hit's counters to the client's day. With `visitor`, also +1 "ev:unique" the first time that visitor shows up that day. */
export async function recordHit(client: string, day: string, counters: string[], visitor?: string): Promise<boolean> {
  if (!metricsReady() || !counters.length) return false;
  const names = [...counters];
  try {
    if (visitor) {
      try {
        await ddb('PutItem', {
          TableName: table(),
          Item: { pk: { S: `u#${client}#${day}` }, sk: { S: visitor }, ttl: { N: String(Math.floor(Date.now() / 1000) + 2 * 86400) } },
          ConditionExpression: 'attribute_not_exists(pk)',
        });
        names.push('ev:unique');
      } catch (err) {
        if (!(err instanceof DynamoError && err.type === 'ConditionalCheckFailedException')) throw err;
      }
    }
    const attrNames: Record<string, string> = { '#t': 'updated' };
    names.forEach((n, i) => { attrNames[`#a${i}`] = n; });
    await ddb('UpdateItem', {
      TableName: table(),
      Key: { pk: { S: `m#${client}` }, sk: { S: day } },
      UpdateExpression: `SET #t = :now ADD ${names.map((_, i) => `#a${i} :one`).join(', ')}`,
      ExpressionAttributeNames: attrNames,
      ExpressionAttributeValues: { ':one': { N: '1' }, ':now': { S: new Date().toISOString() } },
    });
    return true;
  } catch (err) {
    console.error('[metrics] write failed:', err instanceof Error ? `${(err as DynamoError).type || ''} ${err.message}` : err);
    return false;
  }
}

const unmarshal = (item: Record<string, Attr>, prefix = ''): Day => {
  const counts: Record<string, number> = {};
  for (const [k, v] of Object.entries(item)) if (v.N !== undefined && k !== 'ttl') counts[k] = Number(v.N);
  return { day: (item.sk.S || '').slice(prefix.length), counts };
};

export type LoadResult = { ok: boolean; connected: boolean; days: Day[]; error?: string };

const errText = (err: unknown) => (err instanceof Error ? `${(err as DynamoError).type || ''} ${err.message}`.trim() : String(err));

/**
 * The client's stored days from `from` to `to` (yyyy-mm-dd, inclusive). `prefix` picks the source: '' = the counter
 * on the website, 'gsc#' = Search Console, 'gbp#' = the Google Business Profile. Days come back without the prefix.
 */
export async function loadDays(client: string, from: string, to: string, prefix = ''): Promise<LoadResult> {
  if (!metricsReady()) return { ok: true, connected: false, days: [] };
  const days: Day[] = [];
  let start: unknown;
  try {
    for (let page = 0; page < 40; page++) {
      const a = await ddb<{ Items?: Record<string, Attr>[]; LastEvaluatedKey?: unknown }>('Query', {
        TableName: table(),
        KeyConditionExpression: 'pk = :pk AND sk BETWEEN :from AND :to',
        ExpressionAttributeValues: { ':pk': { S: `m#${client}` }, ':from': { S: prefix + from }, ':to': { S: prefix + to } },
        ...(start ? { ExclusiveStartKey: start } : {}),
      });
      for (const it of a.Items || []) days.push(unmarshal(it, prefix));
      if (!a.LastEvaluatedKey) break;
      start = a.LastEvaluatedKey;
    }
    return { ok: true, connected: true, days };
  } catch (err) {
    return { ok: false, connected: true, days, error: errText(err) };
  }
}

/** Writes whole days for one source (replacing what was there: a re-sync never double counts). */
export async function putDays(client: string, prefix: string, days: Map<string, Record<string, number>>): Promise<number> {
  const items = [...days].map(([day, counts]) => {
    const Item: Record<string, Attr> = { pk: { S: `m#${client}` }, sk: { S: prefix + day }, updated: { S: new Date().toISOString() } };
    for (const [k, v] of Object.entries(counts)) if (Number.isFinite(v)) Item[k] = { N: String(v) };
    return { PutRequest: { Item } };
  });
  let written = 0;
  for (let i = 0; i < items.length; i += 25) {
    let batch: unknown[] = items.slice(i, i + 25);
    for (let attempt = 0; batch.length && attempt < 5; attempt++) {
      const a = await ddb<{ UnprocessedItems?: Record<string, unknown[]> }>('BatchWriteItem', { RequestItems: { [table()]: batch } });
      const left = a.UnprocessedItems?.[table()] || [];
      written += batch.length - left.length;
      batch = left;
      if (left.length) await new Promise((r) => setTimeout(r, 200 * 2 ** attempt));
    }
  }
  return written;
}

// ---------- Sync log: one item per client and source (pk "sync"), so the panel reads every state in one query ----------

export type SyncState = {
  client: string; source: string;
  /** Last successful run (ISO), the newest day it covered, the error of the last failed run. */
  lastOk?: string; lastDay?: string; lastError?: string; lastErrorAt?: string;
  /** Failed runs since the last success: the panel warns from 2. */
  failures: number;
  /** Set once the first full history (16 months for Search Console) is in. */
  backfilled?: boolean;
  /** Source-specific note, e.g. the Search Console property used. */
  note?: string;
};

export async function loadSyncStates(): Promise<SyncState[]> {
  if (!metricsReady()) return [];
  const a = await ddb<{ Items?: Record<string, Attr & { BOOL?: boolean }>[] }>('Query', {
    TableName: table(), KeyConditionExpression: 'pk = :pk', ExpressionAttributeValues: { ':pk': { S: 'sync' } },
  });
  return (a.Items || []).map((it) => {
    const [client, source] = (it.sk.S || '').split('#');
    return {
      client, source, lastOk: it.lastOk?.S, lastDay: it.lastDay?.S, lastError: it.lastError?.S, lastErrorAt: it.lastErrorAt?.S,
      failures: Number(it.failures?.N || 0), backfilled: it.backfilled?.BOOL === true, note: it.note?.S,
    };
  });
}

export async function saveSyncState(s: SyncState): Promise<void> {
  if (!metricsReady()) return;
  const Item: Record<string, unknown> = { pk: { S: 'sync' }, sk: { S: `${s.client}#${s.source}` }, failures: { N: String(s.failures) }, backfilled: { BOOL: !!s.backfilled } };
  for (const k of ['lastOk', 'lastDay', 'lastError', 'lastErrorAt', 'note'] as const) if (s[k]) Item[k] = { S: String(s[k]).slice(0, 500) };
  await ddb('PutItem', { TableName: table(), Item });
}
