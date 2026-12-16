const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { handler } = require('../netlify/functions/chat');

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

test('requires a server-side key and valid conversation', async () => {
  delete process.env.ANTHROPIC_API_KEY;
  assert.equal((await handler(event(question))).statusCode, 503);
  process.env.ANTHROPIC_API_KEY = 'test-key';
  assert.equal((await handler({ httpMethod: 'GET' })).statusCode, 405);
  assert.equal((await handler(event({ ...question, language: '__proto__' }))).statusCode, 400);
  assert.equal((await handler(event({ ...question, messages: [{ role: 'assistant', content: 'test' }] }))).statusCode, 400);
  assert.equal((await handler(event({ ...question, messages: [{ role: 'user', content: 'x'.repeat(4001) }] }))).statusCode, 400);
});

test('sends bounded conversation and selected language to Anthropic without exposing the key', async () => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  process.env.ANTHROPIC_MODEL = 'test-model';
  global.fetch = async (url, options) => {
    assert.equal(url, 'https://api.anthropic.com/v1/messages');
    assert.equal(options.headers['x-api-key'], 'test-key');
    const body = JSON.parse(options.body);
    assert.equal(body.model, 'test-model');
    assert.match(body.system, /French/);
    assert.deepEqual(body.messages, question.messages);
    return { ok: true, json: async () => ({ content: [{ type: 'text', text: 'Voici la réponse.' }] }) };
  };
  const response = await handler(event(question));
  assert.equal(response.statusCode, 200);
  assert.deepEqual(JSON.parse(response.body), { reply: 'Voici la réponse.' });
  assert.doesNotMatch(response.body, /test-key/);
});

test('reports provider failures without returning provider details', async () => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  global.fetch = async () => ({ ok: false, status: 429 });
  const response = await handler(event(question));
  assert.equal(response.statusCode, 502);
  assert.doesNotMatch(response.body, /test-key|429/);
});
