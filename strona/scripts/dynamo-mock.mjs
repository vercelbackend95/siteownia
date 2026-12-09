// A tiny in-memory stand-in for DynamoDB (PutItem with attribute_not_exists, UpdateItem with SET/ADD, Query with
// BETWEEN or begins_with, BatchWriteItem), for local tests only:
//   node scripts/dynamo-mock.mjs 8123   then   LEAD_METRICS_ENDPOINT=http://localhost:8123 LEAD_AWS_KEY_ID=x LEAD_AWS_SECRET=x npm run dev
import http from 'node:http';

const port = Number(process.argv[2] || 8123);
const items = new Map(); // "pk\u0000sk" -> item
const key = (pk, sk) => `${pk}\u0000${sk}`;
const fail = (res, type, message) => { res.writeHead(400, { 'content-type': 'application/x-amz-json-1.0' }); res.end(JSON.stringify({ __type: `com.amazonaws.dynamodb.v20120810#${type}`, message })); };

function update(b) {
  const k = key(b.Key.pk.S, b.Key.sk.S);
  const item = items.get(k) || { ...b.Key };
  const names = b.ExpressionAttributeNames || {};
  const vals = b.ExpressionAttributeValues || {};
  const expr = b.UpdateExpression;
  const set = expr.match(/SET (.*?)(?= ADD |$)/);
  const add = expr.match(/ADD (.*?)(?= SET |$)/);
  if (set) for (const part of set[1].split(',')) { const [n, v] = part.trim().split(/\s*=\s*/); item[names[n] || n] = vals[v]; }
  if (add) for (const part of add[1].split(',')) { const [n, v] = part.trim().split(/\s+/); const name = names[n] || n; item[name] = { N: String(Number(item[name]?.N || 0) + Number(vals[v].N)) }; }
  items.set(k, item);
}

http.createServer((req, res) => {
  let raw = '';
  req.on('data', (c) => { raw += c; });
  req.on('end', () => {
    const op = String(req.headers['x-amz-target'] || '').split('.').pop();
    const b = JSON.parse(raw || '{}');
    if (!String(req.headers.authorization || '').startsWith('AWS4-HMAC-SHA256')) return fail(res, 'MissingAuthenticationTokenException', 'unsigned');
    const ok = (o = {}) => { res.writeHead(200, { 'content-type': 'application/x-amz-json-1.0' }); res.end(JSON.stringify(o)); };
    if (op === 'PutItem') {
      const k = key(b.Item.pk.S, b.Item.sk.S);
      const expired = /#ttl < :now/.test(b.ConditionExpression || '') && Number(items.get(k)?.ttl?.N) < Number(b.ExpressionAttributeValues?.[':now']?.N);
      if (b.ConditionExpression && items.has(k) && !expired) return fail(res, 'ConditionalCheckFailedException', 'The conditional request failed');
      items.set(k, b.Item); return ok();
    }
    if (op === 'UpdateItem') { update(b); return ok(); }
    if (op === 'BatchWriteItem') {
      for (const reqs of Object.values(b.RequestItems)) for (const r of reqs) { const it = r.PutRequest.Item; items.set(key(it.pk.S, it.sk.S), it); }
      return ok({ UnprocessedItems: {} });
    }
    if (op === 'Query') {
      const v = b.ExpressionAttributeValues;
      const pk = v[':pk'].S;
      const out = [...items.values()].filter((it) => it.pk.S === pk).filter((it) => {
        const sk = it.sk.S;
        if (v[':from']) return sk >= v[':from'].S && sk <= v[':to'].S;
        if (v[':prefix']) return sk.startsWith(v[':prefix'].S);
        return true;
      }).sort((a, c) => (a.sk.S < c.sk.S ? -1 : 1));
      if (b.ScanIndexForward === false) out.reverse();
      const page = b.Limit ? out.slice(0, b.Limit) : out;
      return ok({ Items: page, Count: page.length });
    }
    if (op === 'DeleteItem') { items.delete(key(b.Key.pk.S, b.Key.sk.S)); return ok({}); }
    if (op === 'Dump') return ok({ Items: [...items.values()] });
    fail(res, 'UnknownOperationException', op);
  });
}).listen(port, () => console.log(`dynamo-mock on :${port}`));
