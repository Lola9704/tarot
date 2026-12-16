// Vercel Project Settings > Environment Variables:
// RESEND_API_KEY and QUESTION_FROM_EMAIL (for example onboarding@resend.dev before
// domain verification, or energytherapy@agraal.org once verified on Resend).
const MAX_FILE_BYTES = 3 * 1024 * 1024;
const MAX_REQUEST_BYTES = 4.25 * 1024 * 1024;
const QUESTION_RECIPIENT = 'clenella@gmail.com';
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

function parseMultipart(body, contentType) {
  const boundaryMatch = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType);
  if (!boundaryMatch) throw new Error('invalid_multipart');
  const boundary = boundaryMatch[1] || boundaryMatch[2].trim();
  if (!boundary || boundary.length > 200) throw new Error('invalid_multipart');

  const delimiter = Buffer.from(`--${boundary}`);
  const separator = Buffer.from('\r\n\r\n');
  const fields = Object.create(null);
  let cursor = body.indexOf(delimiter);
  if (cursor !== 0) throw new Error('invalid_multipart');

  while (cursor !== -1) {
    cursor += delimiter.length;
    if (body.subarray(cursor, cursor + 2).toString() === '--') break;
    if (body.subarray(cursor, cursor + 2).toString() !== '\r\n') throw new Error('invalid_multipart');
    const headersEnd = body.indexOf(separator, cursor + 2);
    if (headersEnd === -1) throw new Error('invalid_multipart');
    const headerText = body.toString('latin1', cursor + 2, headersEnd);
    const disposition = /^content-disposition:\s*form-data;([^\r\n]+)$/im.exec(headerText);
    if (!disposition) throw new Error('invalid_multipart');
    const nameMatch = /\bname="([^"]+)"/i.exec(disposition[1]);
    if (!nameMatch) throw new Error('invalid_multipart');

    const contentStart = headersEnd + separator.length;
    const nextDelimiter = body.indexOf(delimiter, contentStart);
    if (nextDelimiter === -1 || nextDelimiter < 2) throw new Error('invalid_multipart');
    const contentEnd = nextDelimiter - 2;
    const name = nameMatch[1];
    if (Object.hasOwn(fields, name)) throw new Error('invalid_multipart');
    const filenameMatch = /\bfilename="([^"]*)"/i.exec(disposition[1]);
    if (filenameMatch) {
      const typeMatch = /^content-type:\s*([^\r\n]+)/im.exec(headerText);
      fields[name] = {
        name: filenameMatch[1],
        type: typeMatch ? typeMatch[1].trim().toLowerCase() : 'application/octet-stream',
        content: body.subarray(contentStart, contentEnd).toString('base64')
      };
    } else {
      fields[name] = body.toString('utf8', contentStart, contentEnd);
    }
    cursor = nextDelimiter;
  }
  return fields;
}

function parseBody(body, contentType = '') {
  if (Buffer.isBuffer(body)) {
    if (/^multipart\/form-data\b/i.test(contentType)) return parseMultipart(body, contentType);
    body = body.toString('utf8');
  }
  if (typeof body === 'string') {
    if (/^multipart\/form-data\b/i.test(contentType)) return parseMultipart(Buffer.from(body, 'binary'), contentType);
    return JSON.parse(body);
  }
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
    const body = await readBody(req);
    payload = parseBody(body, req.headers['content-type'] || '');
  } catch (error) {
    if (error.code === 'request_too_large') return respond(res, 413, { error: 'The request exceeds the 4 MB upload limit.' });
    return respond(res, 400, { error: 'The request body is invalid. Submit the form with all required fields and a proof attachment.' });
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return respond(res, 400, { error: 'Please provide a valid name, email, reading type, and question.' });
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

  const readingType = { tarot: 'Tarot — Unspoken Blocks', oracle: 'Oracle — Clarity & Solutions', energy: 'Direct Energy — No Cards' }[payload.readingType];
  const request = {
    from: QUESTION_FROM_EMAIL,
    to: [QUESTION_RECIPIENT],
    ...(process.env.QUESTION_SEND_CONFIRMATION === 'true' ? { cc: [payload.email.trim()] } : {}),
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
      const details = await response.json().catch(() => ({}));
      const message = typeof details.message === 'string' ? `: ${details.message.slice(0, 300)}` : '';
      console.error('Question email delivery failed with status:', response.status);
      return respond(res, 502, { error: `Email provider rejected the submission (HTTP ${response.status})${message}` });
    }
    return respond(res, 200, {
      ok: true,
      fallbackUrl: `mailto:${QUESTION_RECIPIENT}`
    });
  } catch (error) {
    console.error('Question email delivery failed:', error.name);
    return respond(res, 502, { error: `Could not connect to the email provider (${error.name || 'network error'}). Check the Vercel function logs and try again.` });
  }
}

module.exports = handler;
module.exports.MAX_FILE_BYTES = MAX_FILE_BYTES;
module.exports.rateLimits = rateLimits;
module.exports.config = { api: { bodyParser: false } };
