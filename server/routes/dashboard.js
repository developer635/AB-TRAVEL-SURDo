import express from 'express';
import { db } from '../db.js';
import { requireAuth } from '../auth.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  try {
    const totalBookingsRes = await db.prepare('SELECT COUNT(*) as count FROM bookings').get();
    const newBookingsRes = await db.prepare("SELECT COUNT(*) as count FROM bookings WHERE status = 'new'").get();
    const confirmedBookingsRes = await db.prepare("SELECT COUNT(*) as count FROM bookings WHERE status = 'confirmed'").get();
    const totalToursRes = await db.prepare('SELECT COUNT(*) as count FROM tours').get();
    const totalDestinationsRes = await db.prepare('SELECT COUNT(*) as count FROM destinations').get();
    const totalMessagesRes = await db.prepare('SELECT COUNT(*) as count FROM messages').get();
    const unreadMessagesRes = await db.prepare("SELECT COUNT(*) as count FROM messages WHERE status = 'unread'").get();

    const totalBookings = Number(totalBookingsRes?.count || 0);
    const newBookings = Number(newBookingsRes?.count || 0);
    const confirmedBookings = Number(confirmedBookingsRes?.count || 0);
    const totalTours = Number(totalToursRes?.count || 0);
    const totalDestinations = Number(totalDestinationsRes?.count || 0);
    const totalMessages = Number(totalMessagesRes?.count || 0);
    const unreadMessages = Number(unreadMessagesRes?.count || 0);

    // Recent 5 bookings
    const recentBookings = await db.prepare(`
      SELECT id, code, tour_title, travel_date, travelers_count, full_name, phone_number, communication_channel, status, created_at
      FROM bookings
      ORDER BY id DESC
      LIMIT 5
    `).all();

    // Recent 8 activity logs
    const recentLogs = await db.prepare(`
      SELECT id, username, action, details, created_at
      FROM activity_logs
      ORDER BY id DESC
      LIMIT 8
    `).all();

    // Popular tours based on bookings count
    const popularTours = await db.prepare(`
      SELECT tour_title, COUNT(*) as booking_count
      FROM bookings
      GROUP BY tour_title
      ORDER BY booking_count DESC
      LIMIT 4
    `).all();

    // Monthly bookings distribution (e.g. for chart)
    const monthlyStats = await db.prepare(`
      SELECT strftime('%Y-%m', created_at) as month, COUNT(*) as count
      FROM bookings
      GROUP BY month
      ORDER BY month ASC
      LIMIT 6
    `).all();

    res.json({
      success: true,
      stats: {
        totalBookings,
        newBookings,
        confirmedBookings,
        totalTours,
        totalDestinations,
        totalMessages,
        unreadMessages,
      },
      recentBookings,
      recentLogs,
      popularTours,
      monthlyStats,
    });
  } catch (err) {
    console.error('Dashboard stats error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
