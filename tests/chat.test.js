const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/chat');

const originalFetch = global.fetch;
const originalKey = process.env.ANTHROPIC_API_KEY;
const originalModel = process.env.ANTHROPIC_MODEL;
after(() => {
  global.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.ANTHROPIC_API_KEY;
  else process.env.ANTHROPIC_API_KEY = originalKey;
  if (originalModel === undefined) delete process.env.ANTHROPIC_MODEL;
  else process.env.ANTHROPIC_MODEL = originalModel;
});

const event = payload => ({ httpMethod: 'POST', body: JSON.stringify(payload) });
const question = { language: 'fr', messages: [{ role: 'user', content: 'Comment réserver ?' }] };
function invoke(req) {
  const res = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    end(body) { this.body = body; }
  };
  return handler(req, res).then(() => ({ statusCode: res.statusCode, body: JSON.parse(res.body), headers: res.headers }));
}

test('requires a server-side key and valid conversation', async () => {
  delete process.env.ANTHROPIC_API_KEY;
  const missingKey = await invoke({ method: 'POST', body: event(question).body });
  assert.equal(missingKey.statusCode, 503);
  assert.match(missingKey.body.error, /ANTHROPIC_API_KEY.*Vercel/);
  assert.equal(missingKey.body.code, 'anthropic_key_missing');
  process.env.ANTHROPIC_API_KEY = 'test-key';
  assert.equal((await invoke({ method: 'GET' })).statusCode, 405);
  assert.equal((await invoke({ method: 'POST', body: event({ ...question, language: '__proto__' }).body })).statusCode, 400);
  assert.equal((await invoke({ method: 'POST', body: event({ ...question, messages: [{ role: 'assistant', content: 'test' }] }).body })).statusCode, 400);
  assert.equal((await invoke({ method: 'POST', body: event({ ...question, messages: [{ role: 'user', content: 'x'.repeat(4001) }] }).body })).statusCode, 400);
});

test('sends bounded conversation and selected language to Anthropic without exposing the key', async () => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  process.env.ANTHROPIC_MODEL = 'test-model';
  global.fetch = async (url, options) => {
    assert.equal(url, 'https://api.anthropic.com/v1/messages');
    assert.equal(options.headers['x-api-key'], 'test-key');
    assert.equal(options.headers['anthropic-version'], '2023-06-01');
    const body = JSON.parse(options.body);
    assert.equal(body.model, 'test-model');
    assert.match(body.system, /French/);
    assert.deepEqual(body.messages, question.messages);
    return { ok: true, json: async () => ({ content: [{ type: 'text', text: 'Voici la réponse.' }] }) };
  };
  const response = await invoke({ method: 'POST', body: event(question).body });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { reply: 'Voici la réponse.' });
  assert.doesNotMatch(JSON.stringify(response.body), /test-key/);
});

test('uses a current default model when no model override is configured', async () => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  delete process.env.ANTHROPIC_MODEL;
  global.fetch = async (url, options) => {
    assert.equal(JSON.parse(options.body).model, 'claude-sonnet-4-5-20250929');
    return { ok: true, json: async () => ({ content: [{ type: 'text', text: 'Bonjour.' }] }) };
  };
  const response = await invoke({ method: 'POST', body: event(question).body });
  assert.equal(response.statusCode, 200);
});

test('reports provider failures with diagnostic details but never returns the API key', async () => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  global.fetch = async () => ({ ok: false, status: 401, json: async () => ({ error: { message: 'invalid api key' } }) });
  const response = await invoke({ method: 'POST', body: event(question).body });
  assert.equal(response.statusCode, 502);
  assert.match(response.body.error, /HTTP 401.*invalid api key/);
  assert.doesNotMatch(JSON.stringify(response.body), /test-key/);
});
