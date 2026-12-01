let initialized = false;
let initializationPromise = null;
let appPromise = null;

export default async function handler(req, res) {
  const hasDatabaseUrl = Boolean(
    process.env.POSTGRES_URL
    || process.env.POSTGRES_PRISMA_URL
    || process.env.DATABASE_URL
    || process.env.POSTGRES_URL_NON_POOLING
    || (process.env.POSTGRES_POOLER_HOST && process.env.POSTGRES_PASSWORD && process.env.POSTGRES_DATABASE)
  );
  if (!hasDatabaseUrl) {
    return res.status(503).json({
      success: false,
      error: 'Vercel sozlamalarida PostgreSQL ulanish manzili topilmadi. POSTGRES_URL yoki DATABASE_URL ni tekshiring.',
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
