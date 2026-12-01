import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const row = await db.prepare('SELECT content FROM homepage_content WHERE id = 1').get();
    const content = typeof row?.content === 'string' ? JSON.parse(row.content) : (row?.content || {});
    res.json({ success: true, content });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.put('/', requireAuth, async (req, res) => {
  try {
    const content = req.body?.content;
    if (!content || typeof content !== 'object' || Array.isArray(content)) {
      return res.status(400).json({ success: false, error: 'Bosh sahifa ma’lumotlari noto‘g‘ri.' });
    }

    const serialized = JSON.stringify(content);
    await db.prepare(`
      INSERT INTO homepage_content (id, content, updated_at)
      VALUES (1, ?, CURRENT_TIMESTAMP)
      ON CONFLICT (id) DO UPDATE SET content = EXCLUDED.content, updated_at = CURRENT_TIMESTAMP
    `).run(serialized);

    await logActivity(req.user.id, req.user.username, 'Bosh sahifa yangilandi', 'Bosh sahifa matnlari va rasmi o‘zgartirildi', req.ip, 'homepage');
    res.json({ success: true, content });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
