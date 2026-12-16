const MAX_FILE_BYTES = 3 * 1024 * 1024;
const MAX_REQUEST_BYTES = 4.25 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  'application/pdf',
  'image/avif',
  'image/gif',
  'image/jpeg',
  'image/png',
  'image/webp'
]);
const READING_TYPES = new Set(['tarot', 'oracle', 'energy']);
const rateLimits = new Map();

function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function parseBody(body) {
  if (typeof body === 'string') return JSON.parse(body);
  return body;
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

function validateProof(proof) {
  if (!proof || typeof proof !== 'object' || typeof proof.name !== 'string' ||
      typeof proof.type !== 'string' || typeof proof.content !== 'string' ||
      !ALLOWED_TYPES.has(proof.type)) return { error: 'invalid_file' };
  if (proof.content.length > Math.ceil(MAX_FILE_BYTES / 3) * 4 + 4) return { error: 'file_too_large' };
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(proof.content)) {
    return { error: 'invalid_file' };
  }
  const buffer = Buffer.from(proof.content, 'base64');
  if (!buffer.length || buffer.length > MAX_FILE_BYTES || buffer.toString('base64') !== proof.content) {
    return { error: buffer.length > MAX_FILE_BYTES ? 'file_too_large' : 'invalid_file' };
  }
  const signatures = {
    'application/pdf': () => buffer.subarray(0, 5).toString() === '%PDF-',
    'image/avif': () => buffer.length > 12 && buffer.toString('ascii', 4, 12).startsWith('ftyp') &&
      /avif|avis/.test(buffer.toString('ascii', 8, 16)),
    'image/gif': () => ['GIF87a', 'GIF89a'].includes(buffer.subarray(0, 6).toString()),
    'image/jpeg': () => buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff,
    'image/png': () => buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
    'image/webp': () => buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP'
  };
  if (!signatures[proof.type]()) return { error: 'invalid_file' };
  const extension = proof.type === 'application/pdf' ? '.pdf' :
    proof.type === 'image/jpeg' ? '.jpg' :
      proof.type === 'image/png' ? '.png' :
        proof.type === 'image/gif' ? '.gif' :
          proof.type === 'image/webp' ? '.webp' : '.avif';
  return {
    filename: `donation-proof${extension}`,
    content: proof.content,
    type: proof.type
  };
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
    payload = parseBody(req.body);
  } catch {
    return respond(res, 400, { error: 'invalid_request' });
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return respond(res, 400, { error: 'invalid_request' });
  }
  if (Buffer.byteLength(JSON.stringify(payload)) > MAX_REQUEST_BYTES) {
    return respond(res, 413, { error: 'file_too_large' });
  }
  if (typeof payload.website === 'string' && payload.website.trim()) {
    return respond(res, 200, { ok: true });
  }
  if (typeof payload.name !== 'string' || !payload.name.trim() || payload.name.length > 160 ||
      typeof payload.email !== 'string' || payload.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
      typeof payload.question !== 'string' || !payload.question.trim() || payload.question.length > 5000 ||
      !READING_TYPES.has(payload.readingType)) {
    return respond(res, 400, { error: 'invalid_request' });
  }
  const proof = validateProof(payload.proof);
  if (proof.error) return respond(res, proof.error === 'file_too_large' ? 413 : 400, { error: proof.error });

  if (isRateLimited(getClientKey(req))) return respond(res, 429, { error: 'rate_limited' });
  const { RESEND_API_KEY, QUESTION_RECIPIENT, QUESTION_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !QUESTION_RECIPIENT || !QUESTION_FROM_EMAIL ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(QUESTION_RECIPIENT)) {
    return respond(res, 503, { error: 'delivery_not_configured' });
  }

  const readingType = { tarot: 'Tarot — Unspoken Blocks', oracle: 'Oracle — Clarity & Solutions', energy: 'Direct Energy — No Cards' }[payload.readingType];
  const request = {
    from: QUESTION_FROM_EMAIL,
    to: [QUESTION_RECIPIENT],
    reply_to: payload.email.trim(),
    subject: `New reading question — ${readingType}`,
    text: [
      `Name / Pseudo: ${payload.name.trim()}`,
      `Email: ${payload.email.trim()}`,
      `Reading type: ${readingType}`,
      '',
      'Question / current situation:',
      payload.question.trim()
    ].join('\n'),
    attachments: [{ filename: proof.filename, content: proof.content }]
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
      console.error('Question email delivery failed with status:', response.status);
      return respond(res, 502, { error: 'delivery_failed' });
    }
    return respond(res, 200, {
      ok: true,
      fallbackUrl: `mailto:${QUESTION_RECIPIENT}`
    });
  } catch (error) {
    console.error('Question email delivery failed:', error.name);
    return respond(res, 502, { error: 'delivery_failed' });
  }
}

module.exports = handler;
module.exports.MAX_FILE_BYTES = MAX_FILE_BYTES;
module.exports.rateLimits = rateLimits;
