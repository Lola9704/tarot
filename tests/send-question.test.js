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

const validPayload = (overrides = {}) => ({
  email: 'reader@example.test',
  readingOption: 'block-check',
  question: 'What is happening in my current situation?',
  ...overrides
});

test('requires a valid email, selected option, and question without a receipt', async () => {
  assert.deepEqual((await invoke({ readingOption: 'block-check', question: 'What is happening now?' })).body, { error: 'invalid_request' });
  assert.deepEqual((await invoke(validPayload({ email: 'invalid' }))).body, { error: 'invalid_request' });
  assert.deepEqual((await invoke(validPayload({ readingOption: 'future-prediction' }))).body, { error: 'invalid_request' });
  assert.deepEqual((await invoke(validPayload({ question: '   ' }))).body, { error: 'invalid_request' });
});

test('emails the selected option and question to the business inbox through Resend', async () => {
  process.env.RESEND_API_KEY = 'test-resend-key';
  process.env.QUESTION_RECIPIENT = 'attacker@example.test';
  process.env.QUESTION_FROM_EMAIL = 'Daisy <verified@example.test>';
  global.fetch = async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    assert.equal(options.headers.Authorization, 'Bearer test-resend-key');
    const body = JSON.parse(options.body);
    assert.deepEqual(body.to, ['business@agraal.org']);
    assert.equal(body.reply_to, 'reader@example.test');
    assert.equal(body.subject, 'New reading question — Block Check — $50');
    assert.match(body.text, /Selected option: Block Check — \$50/);
    assert.match(body.text, /https:\/\/buy\.stripe\.com\/5kQfZaeOM5x2fBL9mvg7e0a/);
    assert.match(body.text, /What is happening in my current situation\?/);
    assert.equal('attachments' in body, false);
    return { ok: true };
  };
  const result = await invoke(validPayload());
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, { ok: true });
  assert.doesNotMatch(JSON.stringify(result.body), /test-resend-key/);
});

test('maps each remaining paid tier to its Stripe checkout', async () => {
  process.env.RESEND_API_KEY = 'test-resend-key';
  process.env.QUESTION_FROM_EMAIL = 'Daisy <verified@example.test>';
  const options = [
    ['unspoken-blocks', 'Unspoken Blocks Reading — $75', 'https://buy.stripe.com/6oU00ccGEbVqblv9mvg7e0b'],
    ['deep-clarity', 'Deep Clarity & Strategy — $150', 'https://buy.stripe.com/3cI5kw3644sYblv2Y7g7e0c']
  ];
  for (const [index, [readingOption, label, paymentUrl]] of options.entries()) {
    global.fetch = async (url, request) => {
      const body = JSON.parse(request.body);
      assert.equal(body.subject, `New reading question — ${label}`);
      assert.ok(body.text.includes(paymentUrl));
      return { ok: true };
    };
    const result = await invoke(validPayload({ readingOption }), {
      headers: {
        host: 'example.test',
        origin: 'https://example.test',
        'x-forwarded-for': `198.51.100.${21 + index}`
      }
    });
    assert.equal(result.status, 200);
  }
});

test('accepts streamed JSON and includes the sliding-scale Stripe link', async () => {
  process.env.RESEND_API_KEY = 'test-resend-key';
  process.env.QUESTION_FROM_EMAIL = 'Daisy <verified@example.test>';
  const request = Buffer.from(JSON.stringify(validPayload({ readingOption: 'sliding-scale' })));
  global.fetch = async (url, options) => {
    const body = JSON.parse(options.body);
    assert.deepEqual(body.to, ['business@agraal.org']);
    assert.match(body.text, /Selected option: Sliding-scale \/ Pay-what-you-need donation \(low budget\)/);
    assert.match(body.text, /https:\/\/buy\.stripe\.com\/00w14gfSQ8Je75fbuDg7e09/);
    return { ok: true };
  };
  const result = await invoke(undefined, {
    body: undefined,
    [Symbol.asyncIterator]: async function* () { yield request; },
    headers: {
      host: 'example.test',
      origin: 'https://example.test',
      'content-type': 'application/json',
      'x-forwarded-for': '198.51.100.19'
    }
  });
  assert.equal(result.status, 200);
});

test('rejects cross-origin requests and reports missing delivery configuration', async () => {
  assert.equal((await invoke(validPayload(), { headers: { host: 'example.test', origin: 'https://attacker.test' } })).status, 403);
  delete process.env.RESEND_API_KEY;
  const missingKey = await invoke(validPayload(), { headers: { host: 'example.test', origin: 'https://example.test', 'x-forwarded-for': '198.51.100.18' } });
  assert.equal(missingKey.status, 503);
  assert.match(missingKey.body.error, /RESEND_API_KEY/);
  process.env.RESEND_API_KEY = 'test-resend-key';
  delete process.env.QUESTION_FROM_EMAIL;
  const missingSender = await invoke(validPayload(), { headers: { host: 'example.test', origin: 'https://example.test', 'x-forwarded-for': '198.51.100.20' } });
  assert.equal(missingSender.status, 503);
  assert.match(missingSender.body.error, /QUESTION_FROM_EMAIL/);
});
