const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/chat');

const originalFetch = global.fetch;
const originalKey = process.env.ANTHROPIC_API_KEY;
const originalModel = process.env.CLAUDE_MODEL;
after(() => {
  global.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.ANTHROPIC_API_KEY;
  else process.env.ANTHROPIC_API_KEY = originalKey;
  if (originalModel === undefined) delete process.env.CLAUDE_MODEL;
  else process.env.CLAUDE_MODEL = originalModel;
});

const event = payload => ({ httpMethod: 'POST', body: JSON.stringify(payload) });
const question = { language: 'fr', messages: [{ role: 'user', content: 'Comment réserver ?' }] };
const apiResponse = (payload, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  statusText: '',
  text: async () => JSON.stringify(payload)
});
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
  process.env.CLAUDE_MODEL = 'test-model';
  global.fetch = async (url, options) => {
    assert.equal(url, 'https://api.anthropic.com/v1/messages');
    assert.equal(options.headers['x-api-key'], 'test-key');
    assert.equal(options.headers['anthropic-version'], '2023-06-01');
    const body = JSON.parse(options.body);
    assert.equal(body.model, 'test-model');
    assert.match(body.system, /French/);
    assert.deepEqual(body.messages, question.messages);
    return apiResponse({ content: [{ type: 'text', text: 'Voici la réponse.' }] });
  };
  const response = await invoke({ method: 'POST', body: event(question).body });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { reply: 'Voici la réponse.' });
  assert.doesNotMatch(JSON.stringify(response.body), /test-key/);
});

test('uses a current default model when no model override is configured', async () => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  delete process.env.CLAUDE_MODEL;
  global.fetch = async (url, options) => {
    assert.equal(JSON.parse(options.body).model, 'claude-sonnet-4-6');
    return apiResponse({ content: [{ type: 'text', text: 'Bonjour.' }] });
  };
  const response = await invoke({ method: 'POST', body: event(question).body });
  assert.equal(response.statusCode, 200);
});

test('returns the provider HTTP status and exact diagnostic message without exposing the API key', async () => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  global.fetch = async () => apiResponse({ error: { message: 'invalid api key' } }, 401);
  const response = await invoke({ method: 'POST', body: event(question).body });
  assert.equal(response.statusCode, 401);
  assert.deepEqual(response.body, { error: 'invalid api key', status: 401 });
  assert.doesNotMatch(JSON.stringify(response.body), /test-key/);
});

test('returns server connection errors in the response JSON', async () => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  global.fetch = async () => {
    const error = new Error('connect ECONNREFUSED 203.0.113.1:443');
    error.code = 'ECONNREFUSED';
    throw error;
  };
  const response = await invoke({ method: 'POST', body: event(question).body });
  assert.equal(response.statusCode, 502);
  assert.deepEqual(response.body, {
    error: 'connect ECONNREFUSED 203.0.113.1:443',
    status: 502,
    code: 'ECONNREFUSED'
  });
});
