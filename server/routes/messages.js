import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

// POST /api/messages (public - contact form)
router.post('/', async (req, res) => {
  try {
    const { customer_name, contact_info, preferred_channel, message } = req.body;
    if (!customer_name || !contact_info || !message) {
      return res.status(400).json({ success: false, error: 'Ism, aloqa ma‘lumoti va xabar matni talab qilinadi.' });
    }

    const stmt = db.prepare(`
      INSERT INTO messages (customer_name, contact_info, preferred_channel, message, status)
      VALUES (?, ?, ?, ?, 'unread')
    `);

    const result = await stmt.run(
      customer_name.trim(),
      contact_info.trim(),
      preferred_channel || 'telegram',
      message.trim()
    );

    res.json({
      success: true,
      message: 'Xabaringiz qabul qilindi! Tez orada mutaxassisimiz siz bilan bog‘lanadi.',
      id: result.lastInsertRowid
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/messages (protected)
router.get('/', requireAuth, async (req, res) => {
  try {
    const { status } = req.query;
    let query = 'SELECT * FROM messages WHERE 1=1';
    const params = [];
    if (status && status !== 'all') {
      query += ' AND status = ?';
      params.push(status);
    }
    query += ' ORDER BY id DESC';

    const messages = await db.prepare(query).all(...params);
    res.json({ success: true, count: messages.length, messages });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/messages/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const { status, internal_notes } = req.body;

    const stmt = db.prepare(`
      UPDATE messages SET
        status = COALESCE(?, status),
        internal_notes = COALESCE(?, internal_notes)
      WHERE id = ?
    `);

    await stmt.run(status, internal_notes, id);

    await logActivity(req.user.id, req.user.username, 'Murojaat holati yangilandi', `Murojaat ID: ${id}, Holat: ${status}`, req.ip);

    res.json({ success: true, message: 'Murojaat yangilandi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/messages/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    await db.prepare('DELETE FROM messages WHERE id = ?').run(id);
    await logActivity(req.user.id, req.user.username, 'Murojaat o‘chirildi', `Murojaat ID: ${id}`, req.ip);
    res.json({ success: true, message: 'Murojaat muvaffaqiyatli o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
