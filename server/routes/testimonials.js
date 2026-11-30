import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

// GET /api/testimonials
router.get('/', async (req, res) => {
  try {
    const showAll = req.query.all === 'true';
    let query = 'SELECT * FROM testimonials';
    if (!showAll) query += ' WHERE is_published = TRUE';
    query += ' ORDER BY display_order ASC, id ASC';

    const items = await db.prepare(query).all();
    const formatted = items.map(t => ({
      ...t,
      is_featured: Boolean(t.is_featured),
      is_published: Boolean(t.is_published)
    }));

    res.json({ success: true, count: formatted.length, testimonials: formatted });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/testimonials (protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const b = req.body;
    const stmt = db.prepare(`
      INSERT INTO testimonials (author_name, quote_uz, quote_ru, quote_en, avatar_url, rating, is_featured, display_order, is_published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = await stmt.run(
      b.author_name || 'Sayohatchi',
      b.quote_uz || '', b.quote_ru || '', b.quote_en || '',
      b.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      Number(b.rating) || 5,
      Boolean(b.is_featured),
      Number(b.display_order) || 0,
      b.is_published !== false
    );

    await logActivity(req.user.id, req.user.username, 'Fikr qo‘shildi', `Muallif: ${b.author_name}`, req.ip);

    res.json({ success: true, message: 'Fikr muvaffaqiyatli saqlandi!', id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/testimonials/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const b = req.body;
    const stmt = db.prepare(`
      UPDATE testimonials SET
        author_name = ?, quote_uz = ?, quote_ru = ?, quote_en = ?,
        avatar_url = ?, rating = ?, is_featured = ?, display_order = ?, is_published = ?
      WHERE id = ?
    `);

    await stmt.run(
      b.author_name, b.quote_uz, b.quote_ru, b.quote_en,
      b.avatar_url, Number(b.rating) || 5,
      Boolean(b.is_featured), Number(b.display_order) || 0, Boolean(b.is_published),
      id
    );

    await logActivity(req.user.id, req.user.username, 'Fikr yangilandi', `Muallif: ${b.author_name}`, req.ip);

    res.json({ success: true, message: 'Fikr muvaffaqiyatli yangilandi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/testimonials/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    await db.prepare('DELETE FROM testimonials WHERE id = ?').run(id);
    await logActivity(req.user.id, req.user.username, 'Fikr o‘chirildi', `Fikr ID: ${id}`, req.ip);
    res.json({ success: true, message: 'Fikr muvaffaqiyatli o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
