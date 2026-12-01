import express from 'express';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';
import { UPLOAD_DIR } from '../uploads.js';
import { ensureStorageBucket, hasRemoteStorage, storageBucket, supabaseStorage } from '../storage.js';

// Multer storage
const storage = hasRemoteStorage ? multer.memoryStorage() : multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const safeBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${safeBase}-${unique}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|svg|gif|mp4|webm|quicktime/;
  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
  const mime = file.mimetype.toLowerCase();

  if (allowed.test(ext) || allowed.test(mime)) {
    cb(null, true);
  } else {
    cb(new Error('Faqat rasm yoki video formatlari qabul qilinadi (.jpg, .png, .webp, .svg, .mp4, .webm)'));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // up to 100MB
  fileFilter,
});

const router = express.Router();

// Public list used by the homepage gallery. Keep the admin library protected.
router.get('/gallery', async (req, res) => {
  try {
    const mediaList = await db.prepare(`
      SELECT id, original_name, mime_type, file_url, file_category
      FROM media
      WHERE file_category = 'gallery'
      ORDER BY id DESC
    `).all();
    res.json({ success: true, media: mediaList });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/media (protected)
router.get('/', requireAuth, async (req, res) => {
  try {
    const { category } = req.query;
    let query = 'SELECT * FROM media';
    const params = [];
    if (category && category !== 'all') {
      query += ' WHERE file_category = ?';
      params.push(category);
    }
    query += ' ORDER BY id DESC';

    const mediaList = await db.prepare(query).all(...params);
    res.json({ success: true, count: mediaList.length, media: mediaList });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/media/upload (protected)
router.post('/upload', requireAuth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Fayl yuklanmadi.' });
    }

    const file = req.file;
    const isVideo = file.mimetype.startsWith('video');
    const category = req.body.category === 'gallery' ? 'gallery' : (isVideo ? 'video' : 'image');
    let filename;
    let fileUrl;
    if (hasRemoteStorage) {
      await ensureStorageBucket();
      const ext = path.extname(file.originalname).toLowerCase();
      const baseName = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_') || 'media';
      filename = `${category}/${Date.now()}-${Math.round(Math.random() * 1e9)}-${baseName}${ext}`;
      const { error: uploadError } = await supabaseStorage.storage
        .from(storageBucket)
        .upload(filename, file.buffer, { contentType: file.mimetype, upsert: false });
      if (uploadError) throw uploadError;
      const { data } = supabaseStorage.storage.from(storageBucket).getPublicUrl(filename);
      fileUrl = data.publicUrl;
    } else {
      filename = file.filename;
      fileUrl = `/uploads/${file.filename}`;
    }

    const stmt = db.prepare(`
      INSERT INTO media (filename, original_name, mime_type, file_size, file_url, file_category)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const result = await stmt.run(
      filename,
      file.originalname,
      file.mimetype,
      file.size,
      fileUrl,
      category
    );

    await logActivity(req.user.id, req.user.username, 'Fayl yuklandi', `Fayl: ${file.originalname} (${(file.size / 1024).toFixed(1)} KB)`, req.ip);

    res.json({
      success: true,
      message: 'Fayl muvaffaqiyatli yuklandi!',
      file: {
        id: result.lastInsertRowid,
        filename,
        original_name: file.originalname,
        url: fileUrl,
        size: file.size,
        mime_type: file.mimetype,
        category,
      }
    });
  } catch (err) {
    console.error('Media upload error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/media/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const item = await db.prepare('SELECT * FROM media WHERE id = ?').get(id);
    if (!item) return res.status(404).json({ success: false, error: 'Fayl topilmadi.' });

    // Remove file from disk
    if (hasRemoteStorage && item.filename.includes('/')) {
      const { error } = await supabaseStorage.storage.from(storageBucket).remove([item.filename]);
      if (error) console.error('Could not remove file from Supabase Storage:', error);
    } else {
      const diskPath = path.join(UPLOAD_DIR, item.filename);
      if (fs.existsSync(diskPath)) {
        try {
          fs.unlinkSync(diskPath);
        } catch (e) {
          console.error('Could not remove file from disk:', e);
        }
      }
    }

    await db.prepare('DELETE FROM media WHERE id = ?').run(id);

    await logActivity(req.user.id, req.user.username, 'Fayl o‘chirildi', `Fayl: ${item.original_name}`, req.ip);

    res.json({ success: true, message: 'Fayl muvaffaqiyatli o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
