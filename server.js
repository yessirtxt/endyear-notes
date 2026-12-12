// Zero-dependency server for the End-Year Notes wall.
// Run:  node server.js        (Node 18+)
// Env:  PORT=3000  OWNER_NAME="Your Name"  ADMIN_KEY=secret  GIPHY_API_KEY=xxxx
//       UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN  -> store notes in Upstash Redis
//       (otherwise notes are stored in data/notes.json)
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 3000;
const OWNER = process.env.OWNER_NAME || 'Me';
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const GIPHY_KEY = process.env.GIPHY_API_KEY || '';
const PUB = __dirname;
const STATIC = new Set(['/index.html', '/app.js', '/styles.css', '/favicon.ico']);
const REDIS_URL = (process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || '';
const USE_REDIS = !!(REDIS_URL && REDIS_TOKEN);
const DATA_DIR = path.join(__dirname, 'data');
const DATA = path.join(DATA_DIR, 'notes.json');
const MAX_BODY = 4 * 1024 * 1024;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.webp': 'image/webp',
};

// ---------- storage ----------
async function redis(cmd) {
  const r = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error('Database error: ' + (j.error || r.status));
  return j.result;
}
const store = USE_REDIS ? {
  async load() {
    const flat = (await redis(['HGETALL', 'notes'])) || [];
    const out = [];
    for (let i = 1; i < flat.length; i += 2) { try { out.push(JSON.parse(flat[i])); } catch {} }
    return out.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  add: n => redis(['HSET', 'notes', n.id, JSON.stringify(n)]),
  remove: id => redis(['HDEL', 'notes', id]),
} : {
  async load() {
    try { return JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch { return []; }
  },
  async add() { this.flush(); },
  async remove() { this.flush(); },
  flush() {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = DATA + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(notes));
    fs.renameSync(tmp, DATA);
  },
};
let notes = [];
let ready = store.load().then(n => { notes = n; }).catch(e => { console.error(e); ready = null; });
async function ensureReady() {
  if (!ready) ready = store.load().then(n => { notes = n; });
  await ready;
}

function send(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error('too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const num = (v, lo, hi, d) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : d);
const ANIMS = ['none', 'bounce', 'spin', 'pulse', 'wiggle', 'float'];

function cleanNote(b) {
  const message = str(b.message, 1000).trim();
  if (!message) throw new Error('Message is required');
  let gif = str(b.gif, 3_500_000);
  if (gif && !/^https:\/\//i.test(gif) && !/^data:image\/(gif|png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(gif)) gif = '';
  const stickers = Array.isArray(b.stickers) ? b.stickers.slice(0, 30).map(s => ({
    type: s.type === 'badge' ? 'badge' : 'emoji',
    v: str(s.v, 24),
    style: str(s.style, 20),
    x: num(s.x, 0, 100, 50), y: num(s.y, 0, 100, 50),
    s: num(s.s, 4, 40, 12), r: num(s.r, -180, 180, 0),
    anim: ANIMS.includes(s.anim) ? s.anim : 'none',
  })).filter(s => s.v) : [];
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name: str(b.name, 40).trim() || 'Anonymous',
    message,
    font: str(b.font, 40),
    size: num(b.size, 3, 10, 6),
    theme: str(b.theme, 30),
    ink: /^#[0-9a-f]{6}$/i.test(b.ink) ? b.ink : null,
    align: ['left', 'center', 'right'].includes(b.align) ? b.align : 'left',
    gif: gif || null,
    stickers,
  };
}

async function giphy(q) {
  const base = q
    ? `https://api.giphy.com/v1/gifs/search?q=${encodeURIComponent(q)}&`
    : 'https://api.giphy.com/v1/gifs/trending?';
  const r = await fetch(`${base}api_key=${GIPHY_KEY}&limit=24&rating=pg`);
  const j = await r.json();
  return (j.data || []).map(g => ({
    id: g.id,
    preview: g.images?.fixed_width_small?.url || g.images?.fixed_width?.url,
    url: g.images?.downsized_medium?.url || g.images?.original?.url,
  })).filter(g => g.preview && g.url);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const p = url.pathname;
  try {
    if (p === '/api/config' && req.method === 'GET') {
      return send(res, 200, { owner: OWNER, giphy: !!GIPHY_KEY, server: true });
    }
    if (p === '/api/notes' && req.method === 'GET') {
      await ensureReady();
      return send(res, 200, notes);
    }
    if (p === '/api/notes' && req.method === 'POST') {
      await ensureReady();
      const note = cleanNote(JSON.parse(await readBody(req)));
      notes.unshift(note);
      try { await store.add(note); } catch (e) { notes.shift(); throw e; }
      return send(res, 201, note);
    }
    const del = p.match(/^\/api\/notes\/([\w-]+)$/);
    if (del && req.method === 'DELETE') {
      if (!ADMIN_KEY || req.headers['x-admin-key'] !== ADMIN_KEY) return send(res, 403, { error: 'Forbidden' });
      await ensureReady();
      notes = notes.filter(n => n.id !== del[1]);
      await store.remove(del[1]);
      return send(res, 200, { ok: true });
    }
    if (p === '/api/gifs' && req.method === 'GET') {
      if (!GIPHY_KEY) return send(res, 200, []);
      return send(res, 200, await giphy(url.searchParams.get('q') || ''));
    }
    if (p.startsWith('/api/')) return send(res, 404, { error: 'Not found' });

    // static files
    const rel = p === '/' ? '/index.html' : p;
    if (!STATIC.has(rel)) { res.writeHead(404); return res.end('Not found'); }
    const file = path.join(PUB, rel);
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); return res.end('Not found'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(buf);
    });
  } catch (e) {
    send(res, 400, { error: e.message || 'Bad request' });
  }
});

server.listen(PORT, () => console.log(`✨ End-year notes for ${OWNER} running at http://localhost:${PORT} (storage: ${USE_REDIS ? 'Upstash Redis' : 'local file'})`));
