import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

// GET /api/sign-language
router.get('/', async (req, res) => {
  try {
    const showAll = req.query.all === 'true';
    let query = 'SELECT * FROM sign_language_videos';
    if (!showAll) query += ' WHERE is_published = TRUE';
    query += ' ORDER BY display_order ASC, id ASC';

    const videos = await db.prepare(query).all();
    const formatted = videos.map(v => ({
      ...v,
      is_published: Boolean(v.is_published)
    }));

    res.json({ success: true, count: formatted.length, videos: formatted });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/sign-language (protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const b = req.body;
    const stmt = db.prepare(`
      INSERT INTO sign_language_videos (
        title_uz, title_ru, title_en, duration,
        captions_uz, captions_ru, captions_en,
        video_url, thumbnail_url, related_section, display_order, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = await stmt.run(
      b.title_uz || 'Yangi imo-ishora videosi',
      b.title_ru || b.title_uz || 'Новое видео на жестовом языке',
      b.title_en || b.title_uz || 'New Sign Language Video',
      b.duration || '01:30',
      b.captions_uz || '',
      b.captions_ru || '',
      b.captions_en || '',
      b.video_url || '',
      b.thumbnail_url || '/assets/interpreter.jpg',
      b.related_section || 'general',
      Number(b.display_order) || 0,
      b.is_published !== false
    );

    await logActivity(req.user.id, req.user.username, 'Imo-ishora videosi qo‘shildi', `Video: ${b.title_uz}`, req.ip);

    res.json({ success: true, message: 'Video muvaffaqiyatli saqlandi!', id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/sign-language/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const b = req.body;

    const stmt = db.prepare(`
      UPDATE sign_language_videos SET
        title_uz = ?, title_ru = ?, title_en = ?, duration = ?,
        captions_uz = ?, captions_ru = ?, captions_en = ?,
        video_url = ?, thumbnail_url = ?, related_section = ?,
        display_order = ?, is_published = ?
      WHERE id = ?
    `);

    await stmt.run(
      b.title_uz, b.title_ru, b.title_en, b.duration,
      b.captions_uz, b.captions_ru, b.captions_en,
      b.video_url, b.thumbnail_url, b.related_section,
      Number(b.display_order) || 0, Boolean(b.is_published),
      id
    );

    await logActivity(req.user.id, req.user.username, 'Imo-ishora videosi yangilandi', `Video ID: ${id}`, req.ip);

    res.json({ success: true, message: 'Video muvaffaqiyatli yangilandi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/sign-language/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const item = await db.prepare('SELECT title_uz FROM sign_language_videos WHERE id = ?').get(id);
    if (!item) return res.status(404).json({ success: false, error: 'Video topilmadi.' });

    await db.prepare('DELETE FROM sign_language_videos WHERE id = ?').run(id);

    await logActivity(req.user.id, req.user.username, 'Imo-ishora videosi o‘chirildi', `Video: ${item.title_uz}`, req.ip);

    res.json({ success: true, message: 'Video muvaffaqiyatli o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
