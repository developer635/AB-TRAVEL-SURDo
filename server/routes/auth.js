import express from 'express';
import { db } from '../db.js';
import { 
  hashPassword, 
  verifyPassword, 
  generateToken, 
  checkRateLimit, 
  recordFailedAttempt, 
  resetAttempts, 
  requireAuth, 
  logActivity 
} from '../auth.js';

const router = express.Router();

// 1. Check if initial setup is required
router.get('/status', async (req, res) => {
  try {
    const result = await db.prepare('SELECT COUNT(*) as count FROM users').get();
    res.json({
      success: true,
      setupRequired: Number(result?.count || 0) === 0,
      totalAdmins: Number(result?.count || 0),
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. Initial Setup: Create the first Super Admin
router.post('/setup', async (req, res) => {
  try {
    const userCount = await db.prepare('SELECT COUNT(*) as count FROM users').get();
    if (Number(userCount?.count || 0) > 0) {
      return res.status(403).json({ 
        success: false, 
        error: 'Tizim allaqachon sozlangan. Boshqa administrator qo‘shish uchun tizimga kiring.' 
      });
    }

    const { username, email, password, full_name } = req.body;

    if (!username || !email || !password || !full_name) {
      return res.status(400).json({ success: false, error: 'Barcha maydonlarni to‘ldirish shart.' });
    }

    if (password.length < 8) {
      return res.status(400).json({ success: false, error: 'Parol kamida 8 ta belgidan iborat bo‘lishi lozim.' });
    }

    const passwordHash = await hashPassword(password);

    const insertUser = db.prepare(`
      INSERT INTO users (username, email, password_hash, full_name, role, status)
      VALUES (?, ?, ?, ?, 'super_admin', 'active')
    `);

    const result = await insertUser.run(username.trim().toLowerCase(), email.trim().toLowerCase(), passwordHash, full_name.trim());
    const newUser = await db.prepare('SELECT id, username, email, full_name, role, status FROM users WHERE id = ?').get(result.lastInsertRowid);

    const token = generateToken(newUser);

    // Set secure cookie
    res.cookie('ab_admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    await logActivity(newUser.id, newUser.username, 'Boshlang‘ich Super Admin yaratildi', 'Ilk sozlash muvaffaqiyatli yakunlandi', req.ip);

    res.json({
      success: true,
      message: 'Super Administrator muvaffaqiyatli yaratildi!',
      token,
      user: newUser,
    });
  } catch (err) {
    console.error('Setup error:', err);
    res.status(500).json({ success: false, error: err.message || 'Ichki server xatoligi yuz berdi.' });
  }
});

// 3. Login
router.post('/login', async (req, res) => {
  const ip = req.ip || req.connection.remoteAddress;

  try {
    checkRateLimit(ip);

    const { usernameOrEmail, password } = req.body;

    if (!usernameOrEmail || !password) {
      return res.status(400).json({ success: false, error: 'Login va parolni kiriting.' });
    }

    const query = usernameOrEmail.includes('@')
      ? 'SELECT * FROM users WHERE email = ? COLLATE NOCASE'
      : 'SELECT * FROM users WHERE username = ? COLLATE NOCASE';

    const user = await db.prepare(query).get(usernameOrEmail.trim().toLowerCase());

    if (!user) {
      recordFailedAttempt(ip);
      return res.status(401).json({ success: false, error: 'Login yoki parol noto‘g‘ri.' });
    }

    if (user.status !== 'active') {
      return res.status(403).json({ success: false, error: 'Ushbu foydalanuvchi hisobi faolsizlantirilgan.' });
    }

    const isMatch = await verifyPassword(password, user.password_hash);
    if (!isMatch) {
      recordFailedAttempt(ip);
      return res.status(401).json({ success: false, error: 'Login yoki parol noto‘g‘ri.' });
    }

    // Success: reset attempts
    resetAttempts(ip);

    // Update last_login
    await db.prepare("UPDATE users SET last_login = datetime('now') WHERE id = ?").run(user.id);

    const safeUser = {
      id: user.id,
      username: user.username,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
      status: user.status,
    };

    const token = generateToken(safeUser);

    res.cookie('ab_admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    await logActivity(user.id, user.username, 'Tizimga kirish', 'Muvaffaqiyatli kirildi', ip);

    res.json({
      success: true,
      message: 'Xush kelibsiz!',
      token,
      user: safeUser,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message || 'Xatolik yuz berdi.' });
  }
});

// 4. Logout
router.post('/logout', (req, res) => {
  res.clearCookie('ab_admin_token');
  res.json({ success: true, message: 'Tizimdan muvaffaqiyatli chiqildi.' });
});

// 5. Get current profile
router.get('/me', requireAuth, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// 6. Change Password
router.post('/change-password', requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, error: 'Eski va yangi parolni kiriting.' });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ success: false, error: 'Yangi parol kamida 8 ta belgidan iborat bo‘lishi lozim.' });
    }

    const userWithHash = await db.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.user.id);
    const isMatch = await verifyPassword(currentPassword, userWithHash.password_hash);

    if (!isMatch) {
      return res.status(400).json({ success: false, error: 'Joriy parol noto‘g‘ri kiritildi.' });
    }

    const newHash = await hashPassword(newPassword);
    await db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(newHash, req.user.id);

    await logActivity(req.user.id, req.user.username, 'Parol o‘zgartirildi', 'Shaxsiy parol yangilandi', req.ip);

    res.json({ success: true, message: 'Parol muvaffaqiyatli yangilandi!' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
