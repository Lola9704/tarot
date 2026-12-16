const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/send-question');

const originalFetch = global.fetch;
const originalEnvironment = {
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  QUESTION_RECIPIENT: process.env.QUESTION_RECIPIENT,
  QUESTION_FROM_EMAIL: process.env.QUESTION_FROM_EMAIL
};
after(() => {
  global.fetch = originalFetch;
  for (const [key, value] of Object.entries(originalEnvironment)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

function invoke(payload, overrides = {}) {
  const req = {
    method: 'POST',
    body: payload,
    headers: { host: 'example.test', origin: 'https://example.test', 'x-forwarded-for': '198.51.100.17' },
    socket: { remoteAddress: '198.51.100.17' },
    ...overrides
  };
  const res = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    end(body) { this.body = JSON.parse(body); }
  };
  return handler(req, res).then(() => ({ status: res.statusCode, headers: res.headers, body: res.body }));
}

const validPayload = () => ({
  name: 'Luna',
  email: 'reader@example.test',
  readingType: 'tarot',
  question: 'What is happening in my current situation?',
  proof: {
    name: 'receipt.png',
    type: 'image/png',
    content: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).toString('base64')
  }
});

test('requires a valid question, supported reading type, and donation proof', async () => {
  const missingProof = validPayload();
  delete missingProof.proof;
  assert.equal((await invoke(missingProof)).status, 400);
  assert.deepEqual((await invoke({ ...validPayload(), readingType: 'future-prediction' })).body, { error: 'invalid_request' });
  assert.deepEqual((await invoke({ ...validPayload(), proof: { ...validPayload().proof, type: 'text/html' } })).body, { error: 'invalid_file' });
  assert.deepEqual((await invoke({ ...validPayload(), proof: { ...validPayload().proof, content: Buffer.from('<script>').toString('base64') } })).body, { error: 'invalid_file' });
  const oversized = { ...validPayload(), proof: { ...validPayload().proof, content: Buffer.alloc(handler.MAX_FILE_BYTES + 1).toString('base64') } };
  assert.equal((await invoke(oversized)).status, 413);
});

test('emails the question and attachment through Resend without exposing the recipient in the page', async () => {
  process.env.RESEND_API_KEY = 'test-resend-key';
  process.env.QUESTION_RECIPIENT = 'private@example.test';
  process.env.QUESTION_FROM_EMAIL = 'Daisy <verified@example.test>';
  global.fetch = async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    assert.equal(options.headers.Authorization, 'Bearer test-resend-key');
    const body = JSON.parse(options.body);
    assert.deepEqual(body.to, ['private@example.test']);
    assert.equal(body.reply_to, 'reader@example.test');
    assert.equal(body.attachments[0].filename, 'donation-proof.png');
    assert.equal(body.attachments[0].content, validPayload().proof.content);
    return { ok: true };
  };
  const result = await invoke(validPayload());
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.equal(result.body.fallbackUrl, 'mailto:private@example.test');
  assert.doesNotMatch(JSON.stringify(result.body), /test-resend-key/);
});

test('rejects cross-origin requests and reports missing delivery configuration', async () => {
  assert.equal((await invoke(validPayload(), { headers: { host: 'example.test', origin: 'https://attacker.test' } })).status, 403);
  delete process.env.RESEND_API_KEY;
  assert.equal((await invoke(validPayload(), { headers: { host: 'example.test', origin: 'https://example.test', 'x-forwarded-for': '198.51.100.18' } })).status, 503);
});
