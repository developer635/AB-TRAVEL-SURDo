import express from 'express';
import { db } from '../db.js';
import { requireAuth, requireRole, hashPassword, logActivity } from '../auth.js';

const router = express.Router();

// All routes here require super_admin role
router.use(requireAuth);
router.use(requireRole('super_admin'));

// GET /api/users
router.get('/', async (req, res) => {
  try {
    const users = await db.prepare('SELECT id, username, email, full_name, role, status, last_login, created_at FROM users ORDER BY id ASC').all();
    res.json({ success: true, count: users.length, users });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/users
router.post('/', async (req, res) => {
  try {
    const { username, email, password, full_name, role } = req.body;

    if (!username || !email || !password || !full_name) {
      return res.status(400).json({ success: false, error: 'Barcha maydonlar to‘ldirilishi shart.' });
    }

    if (password.length < 8) {
      return res.status(400).json({ success: false, error: 'Parol kamida 8 belgidan iborat bo‘lsin.' });
    }

    // Check unique
    const existing = await db.prepare('SELECT id FROM users WHERE username = ? OR email = ?').get(username.trim().toLowerCase(), email.trim().toLowerCase());
    if (existing) {
      return res.status(400).json({ success: false, error: 'Bunday login yoki email bilan foydalanuvchi mavjud.' });
    }

    const passwordHash = await hashPassword(password);
    const validRoles = ['super_admin', 'content_manager', 'booking_manager'];
    const assignedRole = validRoles.includes(role) ? role : 'content_manager';

    const stmt = db.prepare(`
      INSERT INTO users (username, email, password_hash, full_name, role, status)
      VALUES (?, ?, ?, ?, ?, 'active')
    `);

    const result = await stmt.run(
      username.trim().toLowerCase(),
      email.trim().toLowerCase(),
      passwordHash,
      full_name.trim(),
      assignedRole
    );

    await logActivity(req.user.id, req.user.username, 'Yangi admin yaratildi', `Admin: ${username} (${assignedRole})`, req.ip);

    res.json({ success: true, message: 'Foydalanuvchi muvaffaqiyatli yaratildi!', id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /api/users/:id
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { full_name, role, status, newPassword } = req.body;

    const user = await db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if (!user) return res.status(404).json({ success: false, error: 'Foydalanuvchi topilmadi.' });

    // Update details
    await db.prepare(`
      UPDATE users SET
        full_name = COALESCE(?, full_name),
        role = COALESCE(?, role),
        status = COALESCE(?, status)
      WHERE id = ?
    `).run(full_name, role, status, id);

    // If new password provided
    if (newPassword && newPassword.length >= 8) {
      const newHash = await hashPassword(newPassword);
      await db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(newHash, id);
    }

    await logActivity(req.user.id, req.user.username, 'Admin tahrirlandi', `Foydalanuvchi ID: ${id} (${user.username})`, req.ip);

    res.json({ success: true, message: 'Foydalanuvchi ma‘lumotlari yangilandi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/users/:id
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;

    if (Number(id) === Number(req.user.id)) {
      return res.status(400).json({ success: false, error: 'O‘zingizning hisobingizni o‘chira olmaysiz.' });
    }

    const user = await db.prepare('SELECT username FROM users WHERE id = ?').get(id);
    if (!user) return res.status(404).json({ success: false, error: 'Foydalanuvchi topilmadi.' });

    await db.prepare('DELETE FROM users WHERE id = ?').run(id);

    await logActivity(req.user.id, req.user.username, 'Admin o‘chirildi', `Foydalanuvchi: ${user.username}`, req.ip);

    res.json({ success: true, message: 'Foydalanuvchi o‘chirildi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
