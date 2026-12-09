// Local stand-in for the Claude API (Messages + Message Batches) for testing lib/analyst.ts: ANTHROPIC_BASE_URL=http://localhost:8125.
// BAD_FIRST=1 makes the first answer quote a made-up number, to see the number check and the corrected retry.
import http from 'node:http';
const port = 8125;
let calls = 0;
const reqs = new Map();
function answer(body) {
  const user = body.messages[0].content;
  const facts = JSON.parse(user.slice(user.indexOf('{'), user.lastIndexOf('}') + 1));
  const fixing = body.messages.length > 1;
  const v = facts.websiteVisits?.now ?? 0, g = facts.googleSearch?.now ?? 0;
  const a = fixing || !process.env.BAD_FIRST
    ? { quote: `Ludzie znajdują Cię w Google: ${g} kliknięć w tym okresie.`, points: [`${g} kliknięć z wyników Google.`, `Strona miała ${v} wizyt.`], tips: ['Poproś ostatnich klientów o opinię w Google.'] }
    : { quote: 'Świetny tydzień: 999 wizyt.', points: ['999 wizyt.'], tips: [] };
  return { id: 'msg_' + (++calls), type: 'message', role: 'assistant', model: body.model, stop_reason: 'end_turn', stop_sequence: null,
    content: [{ type: 'text', text: JSON.stringify(a) }], usage: { input_tokens: 100, output_tokens: 50 } };
}
http.createServer(async (req, res) => {
  let raw = ''; for await (const c of req) raw += c;
  const body = raw ? JSON.parse(raw) : {};
  const send = (o, type = 'application/json') => { res.writeHead(200, { 'content-type': type }); res.end(typeof o === 'string' ? o : JSON.stringify(o)); };
  console.log(req.method, req.url, Object.keys(req.headers).filter((h) => /key|auth/.test(h)).join(','), body.output_config ? JSON.stringify(body.output_config).slice(0, 80) : '');
  if (req.method === 'POST' && req.url === '/v1/messages') return send(answer(body));
  if (req.method === 'POST' && req.url === '/v1/messages/batches') {
    const id = 'msgbatch_' + Date.now(); reqs.set(id, body.requests);
    return send({ id, type: 'message_batch', processing_status: 'in_progress', request_counts: { processing: body.requests.length, succeeded: 0, errored: 0, canceled: 0, expired: 0 }, created_at: new Date().toISOString(), expires_at: new Date().toISOString(), ended_at: null, cancel_initiated_at: null, archived_at: null, results_url: null });
  }
  let m = req.url.match(/^\/v1\/messages\/batches\/([^/]+)$/);
  if (m) return send({ id: m[1], type: 'message_batch', processing_status: 'ended', request_counts: { processing: 0, succeeded: 1, errored: 0, canceled: 0, expired: 0 }, created_at: new Date().toISOString(), expires_at: new Date().toISOString(), ended_at: new Date().toISOString(), cancel_initiated_at: null, archived_at: null, results_url: `http://localhost:${port}/v1/messages/batches/${m[1]}/results` });
  m = req.url.match(/^\/v1\/messages\/batches\/([^/]+)\/results$/);
  if (m) return send((reqs.get(m[1]) || []).map((r) => JSON.stringify({ custom_id: r.custom_id, result: { type: 'succeeded', message: answer(r.params) } })).join('\n'), 'application/binary');
  res.writeHead(404); res.end('{}');
}).listen(port, () => console.log('anthropic-mock on', port));
