import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

// GET /api/services
router.get('/', async (req, res) => {
  try {
    const showAll = req.query.all === 'true';
    let query = 'SELECT * FROM services';
    if (!showAll) query += ' WHERE is_published = TRUE';
    query += ' ORDER BY display_order ASC, id ASC';

    const items = await db.prepare(query).all();
    const formatted = items.map(s => ({
      ...s,
      is_published: Boolean(s.is_published),
    }));
    res.json({ success: true, count: formatted.length, services: formatted });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/services (protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const b = req.body;
    const newId = b.id || 'service-' + Date.now();
    const stmt = db.prepare(`
      INSERT INTO services (id, title_uz, title_ru, title_en, desc_uz, desc_ru, desc_en, icon, display_order, is_published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    await stmt.run(
      newId,
      b.title_uz || 'Xizmat', b.title_ru || 'Услуга', b.title_en || 'Service',
      b.desc_uz || '', b.desc_ru || '', b.desc_en || '',
      b.icon || 'ShieldCheck', Number(b.display_order) || 0, b.is_published !== false
    );

    await logActivity(req.user.id, req.user.username, 'Xizmat qo‘shildi', `Xizmat: ${b.title_uz}`, req.ip);

    res.json({ success: true, message: 'Xizmat muvaffaqiyatli saqlandi!', id: newId });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/services/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const b = req.body;
    const stmt = db.prepare(`
      UPDATE services SET
        title_uz = ?, title_ru = ?, title_en = ?,
        desc_uz = ?, desc_ru = ?, desc_en = ?,
        icon = ?, display_order = ?, is_published = ?
      WHERE id = ?
    `);

    await stmt.run(
      b.title_uz, b.title_ru, b.title_en,
      b.desc_uz, b.desc_ru, b.desc_en,
      b.icon || 'ShieldCheck', Number(b.display_order) || 0, Boolean(b.is_published),
      id
    );

    await logActivity(req.user.id, req.user.username, 'Xizmat yangilandi', `Xizmat: ${b.title_uz}`, req.ip);

    res.json({ success: true, message: 'Xizmat muvaffaqiyatli yangilandi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/services/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    await db.prepare('DELETE FROM services WHERE id = ?').run(id);
    await logActivity(req.user.id, req.user.username, 'Xizmat o‘chirildi', `Xizmat ID: ${id}`, req.ip);
    res.json({ success: true, message: 'Xizmat muvaffaqiyatli o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
