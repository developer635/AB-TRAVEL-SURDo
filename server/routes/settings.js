import express from 'express';
import { db } from '../db.js';
import { requireAuth, requireRole, logActivity } from '../auth.js';

const router = express.Router();

// GET /api/settings (public or admin)
router.get('/', async (req, res) => {
  try {
    const settings = await db.prepare('SELECT * FROM general_settings WHERE id = 1').get();
    res.json({ success: true, settings });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/settings (protected - super_admin)
router.put('/', requireAuth, requireRole('super_admin'), async (req, res) => {
  try {
    const b = req.body;
    const stmt = db.prepare(`
      UPDATE general_settings SET
        site_name = ?, site_logo = ?,
        contact_phone = ?, contact_telegram = ?, contact_telegram_url = ?,
        contact_instagram = ?, contact_instagram_url = ?,
        office_address_uz = ?, office_address_ru = ?, office_address_en = ?,
        default_language = ?, maintenance_mode = ?,
        seo_global_title = ?, seo_global_desc = ?,
        updated_at = datetime('now')
      WHERE id = 1
    `);

    await stmt.run(
      b.site_name || 'AB Travel Surdo',
      b.site_logo || '/assets/logo.png',
      b.contact_phone || '+998 91 615 56 99',
      b.contact_telegram || '@Xaydarov_099',
      b.contact_telegram_url || 'https://t.me/Xaydarov_099',
      b.contact_instagram || '@ab_travel_uz',
      b.contact_instagram_url || 'https://www.instagram.com/ab_travel_uz/',
      b.office_address_uz || "Toshkent shahri, O'zbekiston",
      b.office_address_ru || 'г. Ташкент, Узбекистан',
      b.office_address_en || 'Tashkent city, Uzbekistan',
      b.default_language || 'uz',
      Boolean(b.maintenance_mode),
      b.seo_global_title || "AB Travel Surdo — O'zbekistonda inklyuziv turizm",
      b.seo_global_desc || "Eshitishida va nutqida cheklovi bo'lgan insonlar uchun professional inklyuziv sayohatlar va surdo-gidlar xizmati."
    );

    await logActivity(req.user.id, req.user.username, 'Tizim sozlamalari yangilandi', 'Asosiy sozlamalar o‘zgartirildi', req.ip, 'settings');

    const updated = await db.prepare('SELECT * FROM general_settings WHERE id = 1').get();
    res.json({ success: true, message: 'Sozlamalar saqlandi!', settings: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/settings/logs (protected - available to authenticated admins)
router.get('/logs', requireAuth, async (req, res) => {
  try {
    const { category, search, username, limit = 100 } = req.query;
    let query = 'SELECT * FROM activity_logs WHERE 1=1';
    const params = [];

    if (category && category !== 'all') {
      query += ' AND category = ?';
      params.push(category);
    }

    if (username && username !== 'all') {
      query += ' AND username = ?';
      params.push(username);
    }

    if (search) {
      query += ' AND (action LIKE ? OR details LIKE ? OR username LIKE ?)';
      const s = `%${search}%`;
      params.push(s, s, s);
    }

    query += ' ORDER BY id DESC LIMIT ?';
    params.push(Number(limit) || 100);

    const logs = await db.prepare(query).all(...params);

    // Also get quick stats
    const totalLogsRes = await db.prepare('SELECT COUNT(*) as count FROM activity_logs').get();
    const publishCountRes = await db.prepare("SELECT COUNT(*) as count FROM activity_logs WHERE category = 'publish'").get();
    const heroCountRes = await db.prepare("SELECT COUNT(*) as count FROM activity_logs WHERE category = 'hero'").get();
    const toursCountRes = await db.prepare("SELECT COUNT(*) as count FROM activity_logs WHERE category = 'tours'").get();

    res.json({ 
      success: true, 
      count: logs.length, 
      logs,
      stats: {
        totalLogs: Number(totalLogsRes?.count || 0),
        publishCount: Number(publishCountRes?.count || 0),
        heroCount: Number(heroCountRes?.count || 0),
        toursCount: Number(toursCountRes?.count || 0),
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
