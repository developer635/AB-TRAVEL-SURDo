import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from './db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'ab_travel_surdo_super_secure_jwt_secret_2025_998916155699';
const TOKEN_EXPIRY = '7d';

// In-memory rate limiting for login attempts
const loginAttempts = new Map(); // ip -> { count, lockedUntil }

export function checkRateLimit(ip) {
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (!record) return true;

  if (record.lockedUntil && record.lockedUntil > now) {
    const remainingMinutes = Math.ceil((record.lockedUntil - now) / 60000);
    throw new Error(`Xavfsizlik: juda ko'p noto'g'ri urinishlar. Iltimos ${remainingMinutes} daqiqadan so'ng qayta urinib ko'ring.`);
  }

  if (record.lockedUntil && record.lockedUntil <= now) {
    loginAttempts.delete(ip);
    return true;
  }

  return true;
}

export function recordFailedAttempt(ip) {
  const now = Date.now();
  const record = loginAttempts.get(ip) || { count: 0, lockedUntil: null };
  record.count += 1;

  if (record.count >= 5) {
    record.lockedUntil = now + 15 * 60 * 1000; // lock for 15 minutes
  }

  loginAttempts.set(ip, record);
}

export function resetAttempts(ip) {
  loginAttempts.delete(ip);
}

export async function hashPassword(plainText) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plainText, salt);
}

export async function verifyPassword(plainText, hash) {
  return bcrypt.compare(plainText, hash);
}

export function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      fullName: user.full_name,
    },
    JWT_SECRET,
    { expiresIn: TOKEN_EXPIRY }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}

// Authentication middleware
export async function requireAuth(req, res, next) {
  let token = null;

  // 1. From HttpOnly cookie
  if (req.cookies && req.cookies.ab_admin_token) {
    token = req.cookies.ab_admin_token;
  }

  // 2. From Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, error: 'Avtorizatsiya talab qilinadi. Tizimga kiring.' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ success: false, error: 'Sessiya muddati tugagan yoki token noto‘g‘ri.' });
  }

  // Fetch fresh user record from DB to verify user is active
  try {
    const user = await db.prepare('SELECT id, username, email, full_name, role, status FROM users WHERE id = ?').get(decoded.id);
    if (!user || user.status !== 'active') {
      return res.status(401).json({ success: false, error: 'Foydalanuvchi hisobi faol emas yoki o‘chirilgan.' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Avtorizatsiya tekshirishda xatolik yuz berdi.' });
  }
}

// Role-based authorization middleware
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Avtorizatsiya talab qilinadi.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        error: `Ruxsat yo‘q: bu amalni bajarish uchun [${allowedRoles.join(', ')}] huquqi talab etiladi.` 
      });
    }

    next();
  };
}

// Helper to log administrative actions
export async function logActivity(userId, username, action, details = '', ip = '', category = null) {
  try {
    let cat = category;
    if (!cat) {
      const lower = (action + ' ' + details).toLowerCase();
      if (lower.includes('publish') || lower.includes("e'lon") || lower.includes('ommaga')) cat = 'publish';
      else if (lower.includes('hero')) cat = 'hero';
      else if (lower.includes('tur')) cat = 'tours';
      else if (lower.includes('yo‘nalish') || lower.includes('maskan')) cat = 'destinations';
      else if (lower.includes('bron') || lower.includes('buyurtma')) cat = 'bookings';
      else if (lower.includes('media') || lower.includes('fayl') || lower.includes('video')) cat = 'media';
      else if (lower.includes('xizmat')) cat = 'services';
      else if (lower.includes('fikr') || lower.includes('testimonial')) cat = 'testimonials';
      else if (lower.includes('murojaat') || lower.includes('xabar')) cat = 'messages';
      else if (lower.includes('admin') || lower.includes('parol') || lower.includes('kirish')) cat = 'security';
      else cat = 'settings';
    }

    await db.prepare(`
      INSERT INTO activity_logs (user_id, username, action, details, ip_address, category)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(userId || null, username, action, details, ip || '', cat);
  } catch (e) {
    console.error('Failed to log admin activity:', e);
  }
}
