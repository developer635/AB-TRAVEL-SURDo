import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

// GET /api/tours (public or admin)
router.get('/', async (req, res) => {
  try {
    const showAll = req.query.all === 'true';
    let query = 'SELECT * FROM tours';
    if (!showAll) {
      query += ' WHERE is_published = TRUE';
    }
    query += ' ORDER BY display_order ASC, id DESC';

    const tours = await db.prepare(query).all();

    // Parse JSON fields if any (highlights, itinerary)
    const formatted = tours.map(t => {
      let highlights_uz = [];
      let highlights_ru = [];
      let highlights_en = [];
      let itinerary = [];

      try { highlights_uz = typeof t.highlights_uz === 'string' ? JSON.parse(t.highlights_uz || '[]') : (t.highlights_uz || []); } catch (e) {}
      try { highlights_ru = typeof t.highlights_ru === 'string' ? JSON.parse(t.highlights_ru || '[]') : (t.highlights_ru || []); } catch (e) {}
      try { highlights_en = typeof t.highlights_en === 'string' ? JSON.parse(t.highlights_en || '[]') : (t.highlights_en || []); } catch (e) {}
      try { itinerary = typeof t.itinerary === 'string' ? JSON.parse(t.itinerary || '[]') : (t.itinerary || []); } catch (e) {}

      return {
        ...t,
        highlights_uz,
        highlights_ru,
        highlights_en,
        itinerary,
        surdo_guide: Boolean(t.surdo_guide),
        wheelchair_accessible: Boolean(t.wheelchair_accessible),
        visual_alerts: Boolean(t.visual_alerts),
        easy_transport: Boolean(t.easy_transport),
        is_featured: Boolean(t.is_featured),
        is_published: Boolean(t.is_published),
      };
    });

    res.json({ success: true, count: formatted.length, tours: formatted });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/tours/:id
router.get('/:id', async (req, res) => {
  try {
    const tour = await db.prepare('SELECT * FROM tours WHERE id = ?').get(req.params.id);
    if (!tour) {
      return res.status(404).json({ success: false, error: 'Tur topilmadi.' });
    }

    try { tour.highlights_uz = typeof tour.highlights_uz === 'string' ? JSON.parse(tour.highlights_uz || '[]') : (tour.highlights_uz || []); } catch (e) { tour.highlights_uz = []; }
    try { tour.highlights_ru = typeof tour.highlights_ru === 'string' ? JSON.parse(tour.highlights_ru || '[]') : (tour.highlights_ru || []); } catch (e) { tour.highlights_ru = []; }
    try { tour.highlights_en = typeof tour.highlights_en === 'string' ? JSON.parse(tour.highlights_en || '[]') : (tour.highlights_en || []); } catch (e) { tour.highlights_en = []; }
    try { tour.itinerary = typeof tour.itinerary === 'string' ? JSON.parse(tour.itinerary || '[]') : (tour.itinerary || []); } catch (e) { tour.itinerary = []; }

    tour.surdo_guide = Boolean(tour.surdo_guide);
    tour.wheelchair_accessible = Boolean(tour.wheelchair_accessible);
    tour.visual_alerts = Boolean(tour.visual_alerts);
    tour.easy_transport = Boolean(tour.easy_transport);
    tour.is_featured = Boolean(tour.is_featured);
    tour.is_published = Boolean(tour.is_published);

    res.json({ success: true, tour });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/tours (protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const b = req.body;
    const slug = b.slug || (b.title_uz || 'tour').toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now();
    const newId = b.id || slug;

    const stmt = db.prepare(`
      INSERT INTO tours (
        id, slug, title_uz, title_ru, title_en, category_uz, category_ru, category_en,
        description_uz, description_ru, description_en, duration_uz, duration_ru, duration_en,
        location_uz, location_ru, location_en, price, price_formatted_uz, price_formatted_ru, price_formatted_en,
        rating, reviews_count, image, badge_uz, badge_ru, badge_en,
        surdo_guide, wheelchair_accessible, visual_alerts, easy_transport,
        highlights_uz, highlights_ru, highlights_en, itinerary, sign_video_url,
        is_featured, display_order, is_published
      ) VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?
      )
    `);

    const result = await stmt.run(
      newId,
      slug,
      b.title_uz || 'Yangi tur',
      b.title_ru || b.title_uz || 'Новый тур',
      b.title_en || b.title_uz || 'New Tour',
      b.category_uz || 'Tarixiy',
      b.category_ru || 'Исторический',
      b.category_en || 'Historical',
      b.description_uz || '',
      b.description_ru || '',
      b.description_en || '',
      b.duration_uz || '1 kun',
      b.duration_ru || '1 день',
      b.duration_en || '1 day',
      b.location_uz || "O'zbekiston",
      b.location_ru || 'Узбекистан',
      b.location_en || 'Uzbekistan',
      Number(b.price) || 0,
      b.price_formatted_uz || 'Kelishilgan narx',
      b.price_formatted_ru || 'Договорная',
      b.price_formatted_en || 'Negotiable',
      Number(b.rating) || 5.0,
      Number(b.reviews_count) || 0,
      b.image || '/assets/tours/khiva.jpg',
      b.badge_uz || '',
      b.badge_ru || '',
      b.badge_en || '',
      Boolean(b.surdo_guide),
      Boolean(b.wheelchair_accessible),
      Boolean(b.visual_alerts),
      Boolean(b.easy_transport),
      JSON.stringify(b.highlights_uz || []),
      JSON.stringify(b.highlights_ru || []),
      JSON.stringify(b.highlights_en || []),
      JSON.stringify(b.itinerary || []),
      b.sign_video_url || '',
      Boolean(b.is_featured),
      Number(b.display_order) || 0,
      b.is_published !== false
    );

    await logActivity(req.user.id, req.user.username, 'Yangi tur qo‘shildi', `Tur: ${b.title_uz}`, req.ip);

    res.json({ success: true, message: 'Tur muvaffaqiyatli yaratildi!', id: newId });
  } catch (err) {
    console.error('Tour create error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/tours/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const b = req.body;

    const stmt = db.prepare(`
      UPDATE tours SET
        slug = ?, title_uz = ?, title_ru = ?, title_en = ?,
        category_uz = ?, category_ru = ?, category_en = ?,
        description_uz = ?, description_ru = ?, description_en = ?,
        duration_uz = ?, duration_ru = ?, duration_en = ?,
        location_uz = ?, location_ru = ?, location_en = ?,
        price = ?, price_formatted_uz = ?, price_formatted_ru = ?, price_formatted_en = ?,
        rating = ?, reviews_count = ?, image = ?,
        badge_uz = ?, badge_ru = ?, badge_en = ?,
        surdo_guide = ?, wheelchair_accessible = ?, visual_alerts = ?, easy_transport = ?,
        highlights_uz = ?, highlights_ru = ?, highlights_en = ?,
        itinerary = ?, sign_video_url = ?,
        is_featured = ?, display_order = ?, is_published = ?,
        updated_at = datetime('now')
      WHERE id = ?
    `);

    await stmt.run(
      b.slug,
      b.title_uz, b.title_ru, b.title_en,
      b.category_uz, b.category_ru, b.category_en,
      b.description_uz, b.description_ru, b.description_en,
      b.duration_uz, b.duration_ru, b.duration_en,
      b.location_uz, b.location_ru, b.location_en,
      Number(b.price) || 0, b.price_formatted_uz, b.price_formatted_ru, b.price_formatted_en,
      Number(b.rating) || 5.0, Number(b.reviews_count) || 0, b.image,
      b.badge_uz, b.badge_ru, b.badge_en,
      Boolean(b.surdo_guide), Boolean(b.wheelchair_accessible), Boolean(b.visual_alerts), Boolean(b.easy_transport),
      typeof b.highlights_uz === 'string' ? b.highlights_uz : JSON.stringify(b.highlights_uz || []),
      typeof b.highlights_ru === 'string' ? b.highlights_ru : JSON.stringify(b.highlights_ru || []),
      typeof b.highlights_en === 'string' ? b.highlights_en : JSON.stringify(b.highlights_en || []),
      typeof b.itinerary === 'string' ? b.itinerary : JSON.stringify(b.itinerary || []),
      b.sign_video_url || '',
      Boolean(b.is_featured), Number(b.display_order) || 0, Boolean(b.is_published),
      id
    );

    await logActivity(req.user.id, req.user.username, 'Tur yangilandi', `Tur ID: ${id} (${b.title_uz})`, req.ip);

    res.json({ success: true, message: 'Tur muvaffaqiyatli yangilandi!' });
  } catch (err) {
    console.error('Tour update error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/tours/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const tour = await db.prepare('SELECT title_uz FROM tours WHERE id = ?').get(id);
    if (!tour) return res.status(404).json({ success: false, error: 'Tur topilmadi.' });

    await db.prepare('DELETE FROM tours WHERE id = ?').run(id);

    await logActivity(req.user.id, req.user.username, 'Tur o‘chirildi', `Tur: ${tour.title_uz} (ID: ${id})`, req.ip);

    res.json({ success: true, message: 'Tur muvaffaqiyatli o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/tours/:id/duplicate (protected)
router.post('/:id/duplicate', requireAuth, async (req, res) => {
  try {
    const tour = await db.prepare('SELECT * FROM tours WHERE id = ?').get(req.params.id);
    if (!tour) return res.status(404).json({ success: false, error: 'Tur topilmadi.' });

    const newId = (tour.id || 'tour') + '-copy-' + Date.now();
    tour.id = newId;
    tour.slug = tour.slug + '-copy-' + Date.now();
    tour.title_uz = tour.title_uz + ' (Nusxa)';
    tour.title_ru = tour.title_ru + ' (Копия)';
    tour.title_en = tour.title_en + ' (Copy)';

    const cols = Object.keys(tour);
    const placeholders = cols.map(() => '?').join(', ');
    const values = cols.map(c => tour[c]);

    await db.prepare(`INSERT INTO tours (${cols.join(', ')}) VALUES (${placeholders})`).run(...values);

    await logActivity(req.user.id, req.user.username, 'Tur nusxalandi', `Nusxa: ${tour.title_uz}`, req.ip);

    res.json({ success: true, message: 'Tur muvaffaqiyatli nusxalandi!', id: newId });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
