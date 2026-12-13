import http from 'node:http';
import nodemailer from 'nodemailer';

const PORT = Number(process.env.PORT || 3000);
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER || '';
const SMTP_PASS = process.env.SMTP_PASS || '';
const MAIL_TO = process.env.MAIL_TO || 'leaguesphere@bumbleflies.de';
const MAIL_FROM = process.env.MAIL_FROM || SMTP_USER;
const MAIL_FROM_NAME = process.env.MAIL_FROM_NAME || 'LeagueSphere Website';
const MAX_BODY = 64 * 1024;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

if (!SMTP_USER || !SMTP_PASS || !MAIL_TO || !MAIL_FROM) {
  console.error('Missing SMTP_USER, SMTP_PASS, MAIL_TO or MAIL_FROM');
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error('body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function parseBody(raw, contentType) {
  if (contentType.includes('application/json')) {
    const data = JSON.parse(raw || '{}');
    return data && typeof data === 'object' ? data : {};
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function redirect(res, location) {
  res.writeHead(303, { Location: location, 'Cache-Control': 'no-store' });
  res.end();
}

function safeLang(value) {
  return ['de', 'en', 'nl'].includes(value) ? value : 'de';
}

function startPath(lang) {
  return lang === 'de' ? '/de/start/' : `/${lang}/start/`;
}

function thankYouPath(lang) {
  if (lang === 'de') return '/de/danke/';
  if (lang === 'nl') return '/nl/bedankt/';
  return '/en/thank-you/';
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('healthy\n');
    return;
  }

  if (req.method !== 'POST' || !req.url.startsWith('/api/contact')) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('not found\n');
    return;
  }

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
  if (rateLimited(ip)) {
    res.writeHead(429, { 'Content-Type': 'text/plain', 'Retry-After': '3600' });
    res.end('too many requests\n');
    return;
  }

  let form;
  try {
    const raw = await readBody(req);
    form = parseBody(raw, req.headers['content-type'] || '');
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('bad request\n');
    return;
  }

  const lang = safeLang(clean(form.lang));

  // Honeypot: real people never fill this hidden field.
  if (clean(form.website)) {
    redirect(res, thankYouPath(lang));
    return;
  }

  const organisation = clean(form.organisation);
  const role = clean(form.role);
  const country = clean(form.country);
  const teams = clean(form.teams);
  const tools = clean(form.tools);
  const email = clean(form.email);
  const message = clean(form.message);
  const consent = clean(form.consent);

  if (!organisation || !country || !email || !consent || !isEmail(email)) {
    redirect(res, startPath(lang) + '?error=1');
    return;
  }

  const lines = [
    `Organisation: ${organisation}`,
    `Rolle: ${role || '-'}`,
    `Land: ${country}`,
    `Teams: ${teams || '-'}`,
    `Aktuelle Tools: ${tools || '-'}`,
    `E-Mail: ${email}`,
    '',
    message || '(keine Nachricht)',
  ];

  try {
    await transporter.sendMail({
      from: `"${MAIL_FROM_NAME}" <${MAIL_FROM}>`,
      to: MAIL_TO,
      replyTo: email,
      subject: `[LeagueSphere] Anfrage: ${organisation}`,
      text: lines.join('\n'),
    });
    redirect(res, thankYouPath(lang));
  } catch (error) {
    console.error('send failed', error?.message || error);
    redirect(res, startPath(lang) + '?error=1');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`form listening on ${PORT}`);
});
