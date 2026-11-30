import express from 'express';
import { db } from '../db.js';
import { requireAuth, logActivity } from '../auth.js';

const router = express.Router();

// Helper to generate unique booking code: AB-2025-XXXX
function generateBookingCode() {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `AB-${year}-${random}`;
}

// POST /api/bookings (public - from website booking modal)
router.post('/', async (req, res) => {
  try {
    const {
      tour_id,
      tour_title,
      travel_date,
      travelers_count,
      full_name,
      phone_number,
      communication_channel,
      need_surdo,
      need_wheelchair,
      need_guide,
      need_written,
      notes,
    } = req.body;

    if (!full_name || !phone_number) {
      return res.status(400).json({ success: false, error: 'Ism va telefon raqam kiritilishi shart.' });
    }

    const code = generateBookingCode();

    const stmt = db.prepare(`
      INSERT INTO bookings (
        code, tour_id, tour_title, travel_date, travelers_count,
        full_name, phone_number, communication_channel,
        need_surdo, need_wheelchair, need_guide, need_written,
        notes, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')
    `);

    const result = await stmt.run(
      code,
      tour_id || null,
      tour_title || 'Maxsus tanlangan sayohat',
      travel_date || '',
      Number(travelers_count) || 1,
      full_name.trim(),
      phone_number.trim(),
      communication_channel || 'telegram',
      Boolean(need_surdo),
      Boolean(need_wheelchair),
      Boolean(need_guide),
      Boolean(need_written),
      notes || ''
    );

    res.json({
      success: true,
      message: 'Buyurtmangiz muvaffaqiyatli qabul qilindi!',
      code,
      bookingId: result.lastInsertRowid,
    });
  } catch (err) {
    console.error('Booking submission error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/bookings (protected)
router.get('/', requireAuth, async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = 'SELECT * FROM bookings WHERE 1=1';
    const params = [];

    if (status && status !== 'all') {
      query += ' AND status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (full_name LIKE ? OR phone_number LIKE ? OR code LIKE ? OR tour_title LIKE ?)';
      const s = `%${search}%`;
      params.push(s, s, s, s);
    }

    query += ' ORDER BY id DESC';

    const bookings = await db.prepare(query).all(...params);

    const formatted = bookings.map(b => ({
      ...b,
      need_surdo: Boolean(b.need_surdo),
      need_wheelchair: Boolean(b.need_wheelchair),
      need_guide: Boolean(b.need_guide),
      need_written: Boolean(b.need_written),
    }));

    res.json({ success: true, count: formatted.length, bookings: formatted });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/bookings/export/csv (protected)
router.get('/export/csv', requireAuth, async (req, res) => {
  try {
    const bookings = await db.prepare('SELECT * FROM bookings ORDER BY id DESC').all();

    let csv = 'ID,Kod,Mijoz,Telefon,Kanal,Tur,Sana,Kishilar,Surdo-tarjimon,Arava,Holat,Yaratilgan\n';

    bookings.forEach(b => {
      const row = [
        b.id,
        `"${b.code}"`,
        `"${(b.full_name || '').replace(/"/g, '""')}"`,
        `"${(b.phone_number || '').replace(/"/g, '""')}"`,
        b.communication_channel,
        `"${(b.tour_title || '').replace(/"/g, '""')}"`,
        `"${b.travel_date || ''}"`,
        b.travelers_count,
        b.need_surdo ? 'Ha' : 'Yoq',
        b.need_wheelchair ? 'Ha' : 'Yoq',
        b.status,
        `"${b.created_at}"`
      ].join(',');
      csv += row + '\n';
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="ab-travel-bronlar-${Date.now()}.csv"`);
    res.status(200).send('\uFEFF' + csv);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/bookings/:id (protected)
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const booking = await db.prepare('SELECT * FROM bookings WHERE id = ?').get(req.params.id);
    if (!booking) return res.status(404).json({ success: false, error: 'Bron topilmadi.' });

    booking.need_surdo = Boolean(booking.need_surdo);
    booking.need_wheelchair = Boolean(booking.need_wheelchair);
    booking.need_guide = Boolean(booking.need_guide);
    booking.need_written = Boolean(booking.need_written);

    res.json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/bookings/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const { status, internal_notes } = req.body;

    const stmt = db.prepare(`
      UPDATE bookings SET
        status = COALESCE(?, status),
        internal_notes = COALESCE(?, internal_notes),
        updated_at = datetime('now')
      WHERE id = ?
    `);

    await stmt.run(status, internal_notes, id);

    await logActivity(req.user.id, req.user.username, 'Bron holati yangilandi', `Bron ID: ${id}, Yangi holat: ${status}`, req.ip);

    res.json({ success: true, message: 'Bron muvaffaqiyatli yangilandi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/bookings/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const booking = await db.prepare('SELECT code FROM bookings WHERE id = ?').get(id);
    if (!booking) return res.status(404).json({ success: false, error: 'Bron topilmadi.' });

    await db.prepare('DELETE FROM bookings WHERE id = ?').run(id);

    await logActivity(req.user.id, req.user.username, 'Bron o‘chirildi', `Bron kodi: ${booking.code}`, req.ip);

    res.json({ success: true, message: 'Bron muvaffaqiyatli o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
