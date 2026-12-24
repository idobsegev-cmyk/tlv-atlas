// Feedback from the public site (section 35 on Vercel). The Claude page keeps its notes in the artifact's own database;
// a copy of the site on its own domain has none, so its notes come here and are kept as one small JSON file each in the
// project's Vercel Blob store (BLOB_READ_WRITE_TOKEN, set by Vercel when the store is connected).
//   POST /api/feedback        one record, as the page builds it (anyone; size and rate limited)
//   GET  /api/feedback?key=…  every record, newest first, for reading the notes (FEEDBACK_KEY); &probe=1 writes a test note first
const API = 'https://blob.vercel-storage.com';
const VER = '7';
const MAX = 24000;            // bytes in one record
const hits = new Map();       // a few sends a minute from one address, per warm instance

function tooMany(ip) {
  const now = Date.now(), w = (hits.get(ip) || []).filter(t => now - t < 60000);
  w.push(now); hits.set(ip, w);
  if (hits.size > 5000) hits.clear();
  return w.length > 12;
}
const clean = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';

function shape(r) {
  if (!r || typeof r !== 'object' || Array.isArray(r)) return null;
  if (!/^(fb|lk|gn)-[a-z0-9-]{4,40}$/.test(String(r.id || ''))) return null;
  const at = new Date(r.at);
  if (isNaN(at) || Math.abs(Date.now() - at) > 7 * 864e5) return null;
  const o = { ...r, id: r.id, at: at.toISOString(), status: 'new', reply: '', free: clean(r.free, 4000), via: 'vercel' };
  return JSON.stringify(o).length <= MAX ? o : null;
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  let s = '';
  for await (const c of req) { s += c; if (s.length > MAX + 1000) throw new Error('too big'); }
  return JSON.parse(s || '{}');
}

async function putBlob(token, path, body) {
  const r = await fetch(API + '/' + path, {
    method: 'PUT', body,
    headers: { authorization: 'Bearer ' + token, 'x-api-version': VER, 'x-content-type': 'application/json', 'x-add-random-suffix': '1', 'x-cache-control-max-age': '60' }
  });
  if (!r.ok) throw new Error('blob put ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return r.json();
}

async function listBlobs(token) {
  const out = []; let cursor = '';
  for (let i = 0; i < 20; i++) {
    const u = API + '?prefix=fb%2F&limit=1000' + (cursor ? '&cursor=' + encodeURIComponent(cursor) : '');
    const r = await fetch(u, { headers: { authorization: 'Bearer ' + token, 'x-api-version': VER } });
    if (!r.ok) throw new Error('blob list ' + r.status + ' ' + (await r.text()).slice(0, 200));
    const j = await r.json();
    out.push(...(j.blobs || []));
    if (!j.hasMore || !j.cursor) break;
    cursor = j.cursor;
  }
  return out;
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return res.status(503).json({ ok: false, error: 'no_store' });
  try {
    if (req.method === 'POST') {
      const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
      if (tooMany(ip)) return res.status(429).json({ ok: false, error: 'rate' });
      let body; try { body = await readBody(req); } catch (e) { return res.status(400).json({ ok: false, error: 'body' }); }
      const rec = shape(body);
      if (!rec) return res.status(400).json({ ok: false, error: 'shape' });
      const day = rec.at.slice(0, 10);
      await putBlob(token, 'fb/' + day + '/' + rec.id + '.json', JSON.stringify(rec));
      return res.status(200).json({ ok: true, id: rec.id });
    }
    if (req.method === 'GET') {
      const key = process.env.FEEDBACK_KEY;
      if (!key || String((req.query && req.query.key) || '') !== key) return res.status(403).json({ ok: false, error: 'key' });
      // ?probe=1 with the key writes one test note first, so the whole round trip can be checked from a GET
      if (req.query && req.query.probe) { const t = new Date().toISOString(); await putBlob(token, 'fb/' + t.slice(0, 10) + '/probe-' + Date.now().toString(36) + '.json', JSON.stringify({ id: 'probe-' + Date.now().toString(36), at: t, cat: 'probe', free: 'בדיקת חיבור', via: 'vercel', status: 'seen' })); }
      const blobs = (await listBlobs(token)).sort((a, b) => String(b.uploadedAt).localeCompare(String(a.uploadedAt))).slice(0, 500);
      const rows = [];
      for (let i = 0; i < blobs.length; i += 20) {
        const part = await Promise.all(blobs.slice(i, i + 20).map(b => fetch(b.url).then(r => r.ok ? r.json() : null).catch(() => null)));
        for (let k = 0; k < part.length; k++) if (part[k]) rows.push({ ...part[k], _path: blobs[i + k].pathname });
      }
      return res.status(200).json({ ok: true, n: rows.length, rows });
    }
    res.setHeader('allow', 'GET, POST');
    return res.status(405).json({ ok: false, error: 'method' });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e && e.message || e).slice(0, 300) });
  }
}
