let initialized = false;
let initializationPromise = null;
let appPromise = null;

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({
      success: false,
      error: 'Vercel sozlamalarida DATABASE_URL yo‘q. Supabase PostgreSQL ulanish manzilini Environment Variables bo‘limiga qo‘shing.',
    });
  }

  try {
    if (!appPromise) {
      appPromise = import('../server/app.js').then((module) => module.default);
    }
    const [{ initDatabase }, app] = await Promise.all([
      import('../server/db.js'),
      appPromise,
    ]);

    if (!initialized) {
      if (!initializationPromise) initializationPromise = initDatabase();
      await initializationPromise;
      initialized = true;
    }

    return app(req, res);
  } catch (error) {
    console.error('Vercel API initialization failed:', error);
    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        error: 'Server bazasiga ulanishda xatolik. Vercel Function Logs va DATABASE_URL sozlamasini tekshiring.',
      });
    }
  }
}
