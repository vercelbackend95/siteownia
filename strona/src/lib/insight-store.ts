// Stored AI analyses: pk "ins#<client>", sk "<week|month>#<from>", the Insight as JSON in "data". The analyst
// (lib/analyst.ts) writes them; the panel and the reports read the newest of each kind. Without a stored one (no
// database, no AI key yet, or the AI text failed the number check) the panel shows the facts-only template.
import { ddb, table, metricsReady } from './metrics-store';
import { templateInsight, type Insight } from './insights';
import type { Dashboard } from './dashboard';

export type InsightPair = { week: Insight; month: Insight };

export async function latestInsight(client: string, kind: 'week' | 'month', lang?: 'pl' | 'en'): Promise<Insight | null> {
  if (!metricsReady()) return null;
  try {
    const a = await ddb<{ Items?: { data?: { S?: string } }[] }>('Query', {
      TableName: table(),
      KeyConditionExpression: 'pk = :pk AND sk BETWEEN :from AND :to',
      ExpressionAttributeValues: { ':pk': { S: `ins#${client}` }, ':from': { S: `${kind}#` }, ':to': { S: `${kind}#~` } },
      ScanIndexForward: false, Limit: 4,
    });
    for (const it of a.Items || []) {
      const ins = JSON.parse(it.data?.S || 'null') as Insight | null;
      if (ins && (!lang || ins.lang === lang)) return ins;
    }
  } catch { /* the template stands in */ }
  return null;
}

export async function saveInsight(client: string, ins: Insight): Promise<void> {
  await ddb('PutItem', {
    TableName: table(),
    Item: { pk: { S: `ins#${client}` }, sk: { S: `${ins.kind}#${ins.from}` }, data: { S: JSON.stringify(ins) }, created: { S: ins.createdAt } },
  });
}

/** What the panel shows on top: the newest stored analyses, or the template for the latest 7 and 30 days. */
export async function loadInsights(client: string, d: Dashboard, lang: 'pl' | 'en', sample = false): Promise<InsightPair> {
  const [week, month] = sample ? [null, null] : await Promise.all([latestInsight(client, 'week', lang), latestInsight(client, 'month', lang)]);
  return {
    week: week || templateInsight(d.models[7], lang, 'week'),
    month: month || templateInsight(d.models[30], lang, 'month'),
  };
}
