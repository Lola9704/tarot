// Vercel Project Settings > Environment Variables:
// RESEND_API_KEY and QUESTION_FROM_EMAIL (for example onboarding@resend.dev before
// domain verification, or energytherapy@agraal.org once verified on Resend).
const MAX_REQUEST_BYTES = 16 * 1024;
const QUESTION_RECIPIENT = 'business@agraal.org';
const READING_OPTIONS = Object.freeze({
  'block-check': {
    label: 'Block Check — $50',
    paymentUrl: 'https://buy.stripe.com/5kQfZaeOM5x2fBL9mvg7e0a'
  },
  'unspoken-blocks': {
    label: 'Unspoken Blocks Reading — $75',
    paymentUrl: 'https://buy.stripe.com/6oU00ccGEbVqblv9mvg7e0b'
  },
  'deep-clarity': {
    label: 'Deep Clarity & Strategy — $150',
    paymentUrl: 'https://buy.stripe.com/3cI5kw3644sYblv2Y7g7e0c'
  },
  'sliding-scale': {
    label: 'Sliding-scale / Pay-what-you-need donation (low budget)',
    paymentUrl: 'https://buy.stripe.com/00w14gfSQ8Je75fbuDg7e09'
  }
});
const rateLimits = new Map();

function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body) || typeof req.body === 'string') return req.body;
    return req.body;
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    length += buffer.length;
    if (length > MAX_REQUEST_BYTES) {
      const error = new Error('request_too_large');
      error.code = 'request_too_large';
      throw error;
    }
    chunks.push(buffer);
  }
  return Buffer.concat(chunks, length);
}

function parseBody(body) {
  if (Buffer.isBuffer(body)) body = body.toString('utf8');
  return typeof body === 'string' ? JSON.parse(body) : body;
}

function getClientKey(req) {
  const forwarded = req.headers['x-forwarded-for'];
  const ip = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '';
  return ip || req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(key, now = Date.now()) {
  const oneHourAgo = now - 60 * 60 * 1000;
  const timestamps = (rateLimits.get(key) || []).filter(timestamp => timestamp > oneHourAgo);
  if (timestamps.length >= 4) {
    rateLimits.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimits.set(key, timestamps);
  for (const [client, entries] of rateLimits) {
    if (entries.every(timestamp => timestamp <= oneHourAgo)) rateLimits.delete(client);
  }
  return false;
}

async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return respond(res, 405, { error: 'method_not_allowed' });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return respond(res, 403, { error: 'origin_not_allowed' });
    } catch {
      return respond(res, 403, { error: 'origin_not_allowed' });
    }
  }

  let payload;
  try {
    const body = await readBody(req);
    payload = parseBody(body);
  } catch (error) {
    if (error.code === 'request_too_large') return respond(res, 413, { error: 'The request exceeds the size limit.' });
    return respond(res, 400, { error: 'The request body is invalid. Submit an email, selected option, and question.' });
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return respond(res, 400, { error: 'Please provide an email, selected option, and question.' });
  }
  if (Buffer.byteLength(JSON.stringify(payload)) > MAX_REQUEST_BYTES) {
    return respond(res, 413, { error: 'request_too_large' });
  }
  if (typeof payload.website === 'string' && payload.website.trim()) {
    return respond(res, 200, { ok: true });
  }
  if (typeof payload.email !== 'string' || payload.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
      typeof payload.question !== 'string' || !payload.question.trim() || payload.question.length > 5000 ||
      typeof payload.readingOption !== 'string' || !Object.hasOwn(READING_OPTIONS, payload.readingOption)) {
    return respond(res, 400, { error: 'invalid_request' });
  }

  if (isRateLimited(getClientKey(req))) return respond(res, 429, { error: 'rate_limited' });
  const { RESEND_API_KEY, QUESTION_FROM_EMAIL } = process.env;
  const missingVariables = [
    !RESEND_API_KEY && 'RESEND_API_KEY',
    !QUESTION_FROM_EMAIL && 'QUESTION_FROM_EMAIL'
  ].filter(Boolean);
  if (missingVariables.length) {
    return respond(res, 503, {
      error: `Email delivery is not configured. Add ${missingVariables.join(' and ')} to Vercel Project Settings > Environment Variables, then redeploy.`
    });
  }

  const readingOption = READING_OPTIONS[payload.readingOption];
  const request = {
    from: QUESTION_FROM_EMAIL,
    to: [QUESTION_RECIPIENT],
    ...(process.env.QUESTION_SEND_CONFIRMATION === 'true' ? { cc: [payload.email.trim()] } : {}),
    reply_to: payload.email.trim(),
    subject: `New reading question — ${readingOption.label}`,
    text: [
      `Email: ${payload.email.trim()}`,
      `Selected option: ${readingOption.label}`,
      `Stripe payment link: ${readingOption.paymentUrl}`,
      '',
      'Question / current situation:',
      payload.question.trim()
    ].join('\n')
  };

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) {
      const details = await response.json().catch(() => ({}));
      const message = typeof details.message === 'string' ? `: ${details.message.slice(0, 300)}` : '';
      console.error('Question email delivery failed with status:', response.status);
      return respond(res, 502, { error: `Email provider rejected the submission (HTTP ${response.status})${message}` });
    }
    return respond(res, 200, { ok: true });
  } catch (error) {
    console.error('Question email delivery failed:', error.name);
    return respond(res, 502, { error: `Could not connect to the email provider (${error.name || 'network error'}). Check the Vercel function logs and try again.` });
  }
}

module.exports = handler;
module.exports.rateLimits = rateLimits;
module.exports.config = { api: { bodyParser: false } };
