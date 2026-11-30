import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

// GET /api/destinations
router.get('/', async (req, res) => {
  try {
    const showAll = req.query.all === 'true';
    let query = 'SELECT * FROM destinations';
    if (!showAll) {
      query += ' WHERE is_published = TRUE';
    }
    query += ' ORDER BY display_order ASC, id ASC';

    const destinations = await db.prepare(query).all();
    const formatted = destinations.map(d => {
      let gallery = [];
      let highlights_uz = [];
      let highlights_ru = [];
      let highlights_en = [];

      try { gallery = typeof d.gallery === 'string' ? JSON.parse(d.gallery || '[]') : (d.gallery || []); } catch (e) {}
      try { highlights_uz = typeof d.highlights_uz === 'string' ? JSON.parse(d.highlights_uz || '[]') : (d.highlights_uz || []); } catch (e) {}
      try { highlights_ru = typeof d.highlights_ru === 'string' ? JSON.parse(d.highlights_ru || '[]') : (d.highlights_ru || []); } catch (e) {}
      try { highlights_en = typeof d.highlights_en === 'string' ? JSON.parse(d.highlights_en || '[]') : (d.highlights_en || []); } catch (e) {}

      return {
        ...d,
        gallery,
        highlights_uz,
        highlights_ru,
        highlights_en,
        is_published: Boolean(d.is_published),
      };
    });

    res.json({ success: true, count: formatted.length, destinations: formatted });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/destinations (protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const b = req.body;
    const newId = b.id || (b.name_uz || 'destination').toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now();

    const stmt = db.prepare(`
      INSERT INTO destinations (
        id, name_uz, name_ru, name_en,
        region_uz, region_ru, region_en,
        description_uz, description_ru, description_en,
        image, gallery, accessible_spots_count, rating,
        badge_uz, badge_ru, badge_en,
        highlights_uz, highlights_ru, highlights_en,
        sign_video_url, display_order, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = await stmt.run(
      newId,
      b.name_uz || 'Yangi maskan',
      b.name_ru || b.name_uz || 'Новая локация',
      b.name_en || b.name_uz || 'New Destination',
      b.region_uz || "O'zbekiston",
      b.region_ru || 'Узбекистан',
      b.region_en || 'Uzbekistan',
      b.description_uz || '',
      b.description_ru || '',
      b.description_en || '',
      b.image || '/assets/destinations/khiva.jpg',
      JSON.stringify(b.gallery || []),
      Number(b.accessible_spots_count) || 5,
      Number(b.rating) || 4.9,
      b.badge_uz || 'UNESCO',
      b.badge_ru || 'ЮНЕСКО',
      b.badge_en || 'UNESCO',
      JSON.stringify(b.highlights_uz || []),
      JSON.stringify(b.highlights_ru || []),
      JSON.stringify(b.highlights_en || []),
      b.sign_video_url || '',
      Number(b.display_order) || 0,
      b.is_published !== false
    );

    await logActivity(req.user.id, req.user.username, 'Yangi yo‘nalish qo‘shildi', `Maskan: ${b.name_uz}`, req.ip);

    res.json({ success: true, message: 'Yo‘nalish muvaffaqiyatli saqlandi!', id: newId });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/destinations/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const b = req.body;

    const stmt = db.prepare(`
      UPDATE destinations SET
        name_uz = ?, name_ru = ?, name_en = ?,
        region_uz = ?, region_ru = ?, region_en = ?,
        description_uz = ?, description_ru = ?, description_en = ?,
        image = ?, gallery = ?, accessible_spots_count = ?, rating = ?,
        badge_uz = ?, badge_ru = ?, badge_en = ?,
        highlights_uz = ?, highlights_ru = ?, highlights_en = ?,
        sign_video_url = ?, display_order = ?, is_published = ?
      WHERE id = ?
    `);

    await stmt.run(
      b.name_uz, b.name_ru, b.name_en,
      b.region_uz, b.region_ru, b.region_en,
      b.description_uz, b.description_ru, b.description_en,
      b.image,
      typeof b.gallery === 'string' ? b.gallery : JSON.stringify(b.gallery || []),
      Number(b.accessible_spots_count) || 5,
      Number(b.rating) || 4.9,
      b.badge_uz, b.badge_ru, b.badge_en,
      typeof b.highlights_uz === 'string' ? b.highlights_uz : JSON.stringify(b.highlights_uz || []),
      typeof b.highlights_ru === 'string' ? b.highlights_ru : JSON.stringify(b.highlights_ru || []),
      typeof b.highlights_en === 'string' ? b.highlights_en : JSON.stringify(b.highlights_en || []),
      b.sign_video_url || '',
      Number(b.display_order) || 0,
      Boolean(b.is_published),
      id
    );

    await logActivity(req.user.id, req.user.username, 'Yo‘nalish yangilandi', `Maskan: ${b.name_uz}`, req.ip);

    res.json({ success: true, message: 'Yo‘nalish muvaffaqiyatli yangilandi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/destinations/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const item = await db.prepare('SELECT name_uz FROM destinations WHERE id = ?').get(id);
    if (!item) return res.status(404).json({ success: false, error: 'Yo‘nalish topilmadi.' });

    await db.prepare('DELETE FROM destinations WHERE id = ?').run(id);

    await logActivity(req.user.id, req.user.username, 'Yo‘nalish o‘chirildi', `Maskan: ${item.name_uz}`, req.ip);

    res.json({ success: true, message: 'Yo‘nalish muvaffaqiyatli o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
