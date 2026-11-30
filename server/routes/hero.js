import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

// Helper to sanitize hero object
function formatHero(hero, isDraft = false) {
  if (!hero) return null;
  let data = { ...hero };

  if (isDraft && hero.draft_data) {
    try {
      const parsed = JSON.parse(hero.draft_data);
      data = { ...data, ...parsed, is_preview_draft: true };
    } catch (e) {
      console.error('Failed to parse draft_data:', e);
    }
  }

  return {
    ...data,
    video_autoplay: Boolean(data.video_autoplay),
    video_muted: Boolean(data.video_muted),
    video_loop: Boolean(data.video_loop),
    sign_video_enabled: Boolean(data.sign_video_enabled),
    has_unpublished_changes: Boolean(hero.has_unpublished_changes),
    published_at: hero.published_at || hero.updated_at,
    draft_saved_at: hero.draft_saved_at,
  };
}

// GET /api/hero (public or preview)
router.get('/', async (req, res) => {
  try {
    const isDraftPreview = req.query.preview === 'draft';
    const hero = await db.prepare('SELECT * FROM hero_settings WHERE id = 1').get();
    if (!hero) {
      return res.status(404).json({ success: false, error: 'Hero ma‘lumotlari topilmadi.' });
    }

    const formatted = formatHero(hero, isDraftPreview);
    res.json({ success: true, hero: formatted });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/hero/draft (Save Draft without publishing)
router.post('/draft', requireAuth, async (req, res) => {
  try {
    const draftPayload = req.body;
    const jsonStr = JSON.stringify(draftPayload);

    await db.prepare(`
      UPDATE hero_settings SET
        draft_data = ?,
        has_unpublished_changes = TRUE,
        draft_saved_at = datetime('now')
      WHERE id = 1
    `).run(jsonStr);

    await logActivity(
      req.user.id, 
      req.user.username, 
      'Hero qoralamasi saqlandi (Draft saved)', 
      'Hero banner o‘zgarishlari qoralama sifatida saqlandi (hali e‘lon qilinmagan)', 
      req.ip,
      'hero'
    );

    const freshHero = await db.prepare('SELECT * FROM hero_settings WHERE id = 1').get();
    res.json({ 
      success: true, 
      message: 'Qoralama muvaffaqiyatli saqlandi! Saytga chiqishidan oldin uni preview qilib ko‘rishingiz mumkin.',
      hero: formatHero(freshHero, true)
    });
  } catch (err) {
    console.error('Hero draft error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/hero/publish (Publish Draft live to website)
router.post('/publish', requireAuth, async (req, res) => {
  try {
    const hero = await db.prepare('SELECT * FROM hero_settings WHERE id = 1').get();
    let body = req.body;

    // If body is empty, take from draft_data
    if ((!body || Object.keys(body).length <= 1) && hero.draft_data) {
      try {
        body = JSON.parse(hero.draft_data);
      } catch (e) {}
    }

    const stmt = db.prepare(`
      UPDATE hero_settings SET
        headline_uz = ?, headline_ru = ?, headline_en = ?,
        highlight_uz = ?, highlight_ru = ?, highlight_en = ?,
        description_uz = ?, description_ru = ?, description_en = ?,
        badge_uz = ?, badge_ru = ?, badge_en = ?,
        primary_cta_text_uz = ?, primary_cta_text_ru = ?, primary_cta_text_en = ?, primary_cta_url = ?,
        secondary_cta_text_uz = ?, secondary_cta_text_ru = ?, secondary_cta_text_en = ?, secondary_cta_url = ?,
        background_type = ?, background_image_url = ?, background_video_url = ?,
        video_poster_url = ?, video_autoplay = ?, video_muted = ?, video_loop = ?,
        feature_surdo_uz = ?, feature_surdo_ru = ?, feature_surdo_en = ?,
        feature_transport_uz = ?, feature_transport_ru = ?, feature_transport_en = ?,
        feature_safety_uz = ?, feature_safety_ru = ?, feature_safety_en = ?,
        feature_inclusive_uz = ?, feature_inclusive_ru = ?, feature_inclusive_en = ?,
        sign_video_enabled = ?, sign_video_title_uz = ?, sign_video_url = ?, sign_video_thumbnail = ?,
        draft_data = NULL,
        has_unpublished_changes = FALSE,
        published_at = datetime('now'),
        updated_at = datetime('now')
      WHERE id = 1
    `);

    await stmt.run(
      body.headline_uz || "Sayohat qilish — har bir insonning",
      body.headline_ru || "Путешествия — право каждого",
      body.headline_en || "Traveling is the right of every",
      body.highlight_uz || "huquqi",
      body.highlight_ru || "человека",
      body.highlight_en || "person",
      body.description_uz || "O‘zbekiston bo‘ylab hamma uchun qulay va inklyuziv sayohatlar.",
      body.description_ru || "Комфортные и инклюзивные путешествия по всему Узбекистану для всех.",
      body.description_en || "Comfortable and inclusive travel across Uzbekistan for everyone.",
      body.badge_uz || "Inklyuziv turizm",
      body.badge_ru || "Инклюзивный туризм",
      body.badge_en || "Inclusive Tourism",
      body.primary_cta_text_uz || "Sayohatlarni ko‘rish",
      body.primary_cta_text_ru || "Посмотреть туры",
      body.primary_cta_text_en || "Explore Tours",
      body.primary_cta_url || "#tours",
      body.secondary_cta_text_uz || "Bron qilish",
      body.secondary_cta_text_ru || "Забронировать",
      body.secondary_cta_text_en || "Book Now",
      body.secondary_cta_url || "#book",
      body.background_type || "image",
      body.background_image_url || "/assets/hero-bg.jpg",
      body.background_video_url || "",
      body.video_poster_url || "/assets/hero-bg.jpg",
      Boolean(body.video_autoplay),
      Boolean(body.video_muted),
      Boolean(body.video_loop),
      body.feature_surdo_uz || "Surdo-gidlar",
      body.feature_surdo_ru || "Сурдогиды",
      body.feature_surdo_en || "Sign Interpreters",
      body.feature_transport_uz || "Qulay transport",
      body.feature_transport_ru || "Удобный транспорт",
      body.feature_transport_en || "Accessible Transport",
      body.feature_safety_uz || "Xavfsiz sayohat",
      body.feature_safety_ru || "Безопасное путешествие",
      body.feature_safety_en || "Safe Travel",
      body.feature_inclusive_uz || "Inklyuziv xizmat",
      body.feature_inclusive_ru || "Инклюзивный сервис",
      body.feature_inclusive_en || "Inclusive Service",
      Boolean(body.sign_video_enabled),
      body.sign_video_title_uz || "Imo-ishora tili",
      body.sign_video_url || "",
      body.sign_video_thumbnail || "/assets/interpreter.jpg"
    );

    await logActivity(
      req.user.id, 
      req.user.username, 
      'Hero banner ommaga e‘lon qilindi (Publish)', 
      'Hero sozlamalari muvaffaqiyatli publish qilindi va ommaga chiqarildi', 
      req.ip,
      'publish'
    );

    const freshHero = await db.prepare('SELECT * FROM hero_settings WHERE id = 1').get();
    res.json({ 
      success: true, 
      message: 'O‘zgarishlar muvaffaqiyatli e‘lon qilindi (Published)! Hozir barcha sayohatchilarga ko‘rinmoqda.',
      hero: formatHero(freshHero, false)
    });
  } catch (err) {
    console.error('Hero publish error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/hero/discard (Discard Draft)
router.post('/discard', requireAuth, async (req, res) => {
  try {
    await db.prepare(`
      UPDATE hero_settings SET
        draft_data = NULL,
        has_unpublished_changes = FALSE
      WHERE id = 1
    `).run();

    await logActivity(
      req.user.id, 
      req.user.username, 
      'Hero qoralamasi bekor qilindi (Discard)', 
      'Qoralama o‘chirildi va e‘lon qilingan holatga qaytarildi', 
      req.ip,
      'hero'
    );

    const freshHero = await db.prepare('SELECT * FROM hero_settings WHERE id = 1').get();
    res.json({ 
      success: true, 
      message: 'Qoralama bekor qilindi va e‘lon qilingan asl holat tiklandi.',
      hero: formatHero(freshHero, false)
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/hero (direct update - also updates draft)
router.put('/', requireAuth, async (req, res) => {
  try {
    const body = req.body;
    const jsonStr = JSON.stringify(body);

    await db.prepare(`
      UPDATE hero_settings SET
        draft_data = ?,
        has_unpublished_changes = TRUE,
        draft_saved_at = datetime('now')
      WHERE id = 1
    `).run(jsonStr);

    await logActivity(req.user.id, req.user.username, 'Hero sozlamalari yangilandi (Qoralama)', 'Bosh sahifa hero banneri tahrirlandi', req.ip, 'hero');

    const freshHero = await db.prepare('SELECT * FROM hero_settings WHERE id = 1').get();
    res.json({ 
      success: true, 
      message: 'Hero qoralamasi saqlandi! Jonli saytga chiqarish uchun "Publish" tugmasini bosing.', 
      hero: formatHero(freshHero, true) 
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
