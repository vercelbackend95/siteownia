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

const table = () => getSecret('LEAD_METRICS_TABLE') || 'tradesbury-metrics';
export const metricsReady = () => !!awsCreds();

type Attr = { S?: string; N?: string };

export class DynamoError extends Error {
  constructor(public type: string, message: string) { super(message); }
}

async function ddb<T = Record<string, unknown>>(op: string, payload: Record<string, unknown>): Promise<T> {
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

const unmarshal = (item: Record<string, Attr>): Day => {
  const counts: Record<string, number> = {};
  for (const [k, v] of Object.entries(item)) if (v.N !== undefined && k !== 'ttl') counts[k] = Number(v.N);
  return { day: item.sk.S || '', counts };
};

export type LoadResult = { ok: boolean; connected: boolean; days: Day[]; error?: string };

/** The client's stored days from `from` to `to` (yyyy-mm-dd, inclusive). */
export async function loadDays(client: string, from: string, to: string): Promise<LoadResult> {
  if (!metricsReady()) return { ok: true, connected: false, days: [] };
  const days: Day[] = [];
  let start: unknown;
  try {
    for (let page = 0; page < 20; page++) {
      const a = await ddb<{ Items?: Record<string, Attr>[]; LastEvaluatedKey?: unknown }>('Query', {
        TableName: table(),
        KeyConditionExpression: 'pk = :pk AND sk BETWEEN :from AND :to',
        ExpressionAttributeValues: { ':pk': { S: `m#${client}` }, ':from': { S: from }, ':to': { S: to } },
        ...(start ? { ExclusiveStartKey: start } : {}),
      });
      for (const it of a.Items || []) days.push(unmarshal(it));
      if (!a.LastEvaluatedKey) break;
      start = a.LastEvaluatedKey;
    }
    return { ok: true, connected: true, days };
  } catch (err) {
    return { ok: false, connected: true, days, error: err instanceof Error ? `${(err as DynamoError).type || ''} ${err.message}`.trim() : String(err) };
  }
}
