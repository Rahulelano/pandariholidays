// Pandari Holidays backend: gallery API + admin auth, media stored in MongoDB Atlas (GridFS)
import dotenv from 'dotenv';
import express from 'express';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient, GridFSBucket, ObjectId } from 'mongodb';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const {
  MONGODB_URI,
  DB_NAME = 'pandariholidays',
  ADMIN_PASSWORD,
  JWT_SECRET,
  PORT = 6058,
} = process.env;

if (!MONGODB_URI || !ADMIN_PASSWORD || !JWT_SECRET) {
  console.error('Missing MONGODB_URI, ADMIN_PASSWORD or JWT_SECRET in server/.env');
  process.exit(1);
}

const MAX_FILE_MB = 100;
const TOKEN_HOURS = 12;

// ---------- Mongo ----------
const client = new MongoClient(MONGODB_URI);
await client.connect();
const db = client.db(DB_NAME);
const gallery = db.collection('gallery');
const bucket = new GridFSBucket(db, { bucketName: 'media' });
await gallery.createIndex({ createdAt: -1 });
console.log(`Connected to MongoDB (${DB_NAME})`);

// ---------- Auth (HMAC-signed token) ----------
function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', JWT_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verify(token) {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', JWT_SECRET).update(body).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const payload = JSON.parse(Buffer.from(body, 'base64url').toString());
  if (payload.exp < Date.now()) return null;
  return payload;
}

function requireAdmin(req, res, next) {
  const token = (req.headers.authorization || '').replace(/^Bearer /, '');
  if (!verify(token)) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

// simple brute-force protection: 10 failed attempts per IP per 15 min
const attempts = new Map();
function tooManyAttempts(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || now - rec.start > 15 * 60 * 1000) return false;
  return rec.count >= 10;
}
function recordFail(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || now - rec.start > 15 * 60 * 1000) attempts.set(ip, { start: now, count: 1 });
  else rec.count += 1;
}

// ---------- App ----------
const app = express();
app.use(express.json());

app.post('/api/admin/login', (req, res) => {
  const ip = req.ip;
  if (tooManyAttempts(ip)) {
    return res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' });
  }
  const { password } = req.body || {};
  if (!password || !safeEqual(password, ADMIN_PASSWORD)) {
    recordFail(ip);
    return res.status(401).json({ error: 'Wrong password' });
  }
  attempts.delete(ip);
  const token = sign({ role: 'admin', exp: Date.now() + TOKEN_HOURS * 3600 * 1000 });
  res.json({ token });
});

app.get('/api/admin/verify', requireAdmin, (_req, res) => res.json({ ok: true }));

function toPublic(doc) {
  return {
    id: doc._id.toString(),
    title: doc.title,
    category: doc.category,
    type: doc.type,
    mimeType: doc.mimeType,
    size: doc.size,
    url: `/api/media/${doc.fileId.toString()}`,
    createdAt: doc.createdAt,
  };
}

// Public: list gallery
app.get('/api/gallery', async (req, res) => {
  const filter = {};
  if (req.query.type === 'image' || req.query.type === 'video') filter.type = req.query.type;
  const docs = await gallery.find(filter).sort({ createdAt: -1 }).toArray();
  res.json(docs.map(toPublic));
});

// Public: stream media (supports Range for video seeking)
app.get('/api/media/:fileId', async (req, res) => {
  let fileId;
  try {
    fileId = new ObjectId(req.params.fileId);
  } catch {
    return res.status(404).end();
  }
  const file = await db.collection('media.files').findOne({ _id: fileId });
  if (!file) return res.status(404).end();

  const total = file.length;
  const mime = file.metadata?.mimeType || 'application/octet-stream';
  res.setHeader('Content-Type', mime);
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

  const range = req.headers.range;
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    let start = m && m[1] ? parseInt(m[1], 10) : 0;
    let end = m && m[2] ? parseInt(m[2], 10) : total - 1;
    if (!m[1] && m[2]) {
      start = Math.max(total - parseInt(m[2], 10), 0);
      end = total - 1;
    }
    if (start >= total || end >= total || start > end) {
      res.setHeader('Content-Range', `bytes */${total}`);
      return res.status(416).end();
    }
    res.status(206);
    res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
    res.setHeader('Content-Length', end - start + 1);
    bucket.openDownloadStream(fileId, { start, end: end + 1 }).on('error', () => res.end()).pipe(res);
  } else {
    res.setHeader('Content-Length', total);
    bucket.openDownloadStream(fileId).on('error', () => res.end()).pipe(res);
  }
});

// Admin: upload (multiple files)
const upload = multer({
  dest: os.tmpdir(),
  limits: { fileSize: MAX_FILE_MB * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/');
    cb(ok ? null : new Error('Only image and video files are allowed'), ok);
  },
});

app.post('/api/admin/gallery', requireAdmin, upload.array('files', 20), async (req, res) => {
  const files = req.files || [];
  if (!files.length) return res.status(400).json({ error: 'No files uploaded' });
  const title = (req.body.title || '').trim();
  const category = (req.body.category || '').trim();
  const created = [];
  try {
    for (const f of files) {
      const fileId = await new Promise((resolve, reject) => {
        const up = bucket.openUploadStream(f.originalname, {
          metadata: { mimeType: f.mimetype },
        });
        fs.createReadStream(f.path)
          .pipe(up)
          .on('error', reject)
          .on('finish', () => resolve(up.id));
      });
      const doc = {
        title: title || path.parse(f.originalname).name,
        category,
        type: f.mimetype.startsWith('video/') ? 'video' : 'image',
        mimeType: f.mimetype,
        size: f.size,
        fileId,
        createdAt: new Date(),
      };
      const r = await gallery.insertOne(doc);
      created.push(toPublic({ ...doc, _id: r.insertedId }));
    }
    res.status(201).json(created);
  } finally {
    for (const f of files) fs.promises.unlink(f.path).catch(() => {});
  }
});

// Admin: edit title / category
app.patch('/api/admin/gallery/:id', requireAdmin, async (req, res) => {
  let _id;
  try {
    _id = new ObjectId(req.params.id);
  } catch {
    return res.status(404).json({ error: 'Not found' });
  }
  const update = {};
  if (typeof req.body.title === 'string') update.title = req.body.title.trim();
  if (typeof req.body.category === 'string') update.category = req.body.category.trim();
  const r = await gallery.findOneAndUpdate({ _id }, { $set: update }, { returnDocument: 'after' });
  if (!r) return res.status(404).json({ error: 'Not found' });
  res.json(toPublic(r));
});

// Admin: delete
app.delete('/api/admin/gallery/:id', requireAdmin, async (req, res) => {
  let _id;
  try {
    _id = new ObjectId(req.params.id);
  } catch {
    return res.status(404).json({ error: 'Not found' });
  }
  const doc = await gallery.findOne({ _id });
  if (!doc) return res.status(404).json({ error: 'Not found' });
  await bucket.delete(doc.fileId).catch(() => {});
  await gallery.deleteOne({ _id });
  res.json({ ok: true });
});

// Errors (multer limits etc.)
app.use('/api', (err, _req, res, _next) => {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: `File too large (max ${MAX_FILE_MB} MB)` });
  }
  console.error(err);
  res.status(400).json({ error: err.message || 'Request failed' });
});

// ---------- Serve built frontend (production) ----------
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(distDir, 'index.html')));
}

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
