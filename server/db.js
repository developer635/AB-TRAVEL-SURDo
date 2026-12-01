import 'dotenv/config';
import pg from 'pg';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const { Pool } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Prefer the platform's pooled URL in serverless deployments. DATABASE_URL is
// still supported for local development and manually configured environments.
const databaseUrlEntry = [
  ['DATABASE_URL', process.env.DATABASE_URL],
  ['POSTGRES_URL', process.env.POSTGRES_URL],
  ['POSTGRES_PRISMA_URL', process.env.POSTGRES_PRISMA_URL],
  ['POSTGRES_URL_NON_POOLING', process.env.POSTGRES_URL_NON_POOLING],
].find(([, value]) => Boolean(value));
const poolerHost = process.env.POSTGRES_POOLER_HOST;
const poolerPassword = process.env.POSTGRES_PASSWORD;
const poolerDatabase = process.env.POSTGRES_DATABASE;
const poolerUsername = process.env.POSTGRES_USER
  || (process.env.SUPABASE_PROJECT_REF ? `postgres.${process.env.SUPABASE_PROJECT_REF}` : '');
let databaseUrl = databaseUrlEntry?.[1];
let connectionSource = databaseUrlEntry?.[0];

if (!databaseUrl && poolerHost && poolerPassword && poolerDatabase && poolerUsername) {
  const host = poolerHost.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const poolerUrl = new URL(`postgresql://${encodeURIComponent(poolerUsername)}:${encodeURIComponent(poolerPassword)}@${host}`);
  if (!poolerUrl.port) poolerUrl.port = '6543';
  poolerUrl.pathname = `/${encodeURIComponent(poolerDatabase)}`;
  poolerUrl.searchParams.set('sslmode', 'require');
  databaseUrl = poolerUrl.toString();
  connectionSource = 'POSTGRES_POOLER_HOST';
}
const isPostgres = Boolean(databaseUrl);
const isVercel = Boolean(process.env.VERCEL);
let pgPool = null;
let sqliteDb = null;

if (isPostgres) {
  let connectionString = databaseUrl;
  if (isVercel) {
    try {
      const url = new URL(databaseUrl);
      // Supavisor's 5432 endpoint is session mode and is too restrictive for
      // horizontally scaled functions. Use transaction mode for Vercel.
      if (url.hostname.endsWith('.pooler.supabase.com') && url.port === '5432') {
        url.port = '6543';
        connectionString = url.toString();
      }
    } catch (error) {
      console.error('Invalid PostgreSQL connection URL:', error.message);
      throw error;
    }
  }

  console.log(`🔌 Connecting to PostgreSQL via ${connectionSource}${isVercel ? ' (serverless pool)' : ''}...`);
  pgPool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: isVercel ? 1 : Math.max(1, Number(process.env.PG_POOL_MAX) || 5),
    idleTimeoutMillis: isVercel ? 5000 : 30000,
    connectionTimeoutMillis: 15000,
    allowExitOnIdle: isVercel,
  });
} else {
  console.log('📁 Connecting to local SQLite database...');
  const { DatabaseSync } = await import('node:sqlite');
  const DB_PATH = path.join(__dirname, 'data', 'ab_travel.sqlite');
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  sqliteDb = new DatabaseSync(DB_PATH);
  sqliteDb.exec('PRAGMA foreign_keys = ON;');
  sqliteDb.exec('PRAGMA journal_mode = WAL;');
}

function toPgSql(sql) {
  let idx = 1;
  return sql.replace(/\?/g, () => `$${idx++}`);
}

export const db = {
  isPostgres,
  pool: pgPool,
  sqlite: sqliteDb,

  prepare(sql) {
    if (isPostgres) {
      const isInsert = /^\s*insert\s+into/i.test(sql);
      let pgSql = toPgSql(sql);
      if (isInsert && !/returning/i.test(pgSql)) {
        pgSql += ' RETURNING id';
      }

      return {
        async get(...params) {
          const flat = params.flat();
          const res = await pgPool.query(pgSql, flat);
          return res.rows[0] || null;
        },
        async all(...params) {
          const flat = params.flat();
          const res = await pgPool.query(pgSql, flat);
          return res.rows;
        },
        async run(...params) {
          const flat = params.flat();
          const res = await pgPool.query(pgSql, flat);
          return {
            changes: res.rowCount,
            lastInsertRowid: res.rows[0]?.id || null,
          };
        },
      };
    } else {
      const stmt = sqliteDb.prepare(sql);
      return {
        async get(...params) {
          return stmt.get(...params.flat()) || null;
        },
        async all(...params) {
          return stmt.all(...params.flat());
        },
        async run(...params) {
          return stmt.run(...params.flat());
        },
      };
    }
  },

  async query(sql, params = []) {
    if (isPostgres) {
      return (await pgPool.query(toPgSql(sql), params.flat())).rows;
    } else {
      return sqliteDb.prepare(sql).all(...params.flat());
    }
  },

  async queryOne(sql, params = []) {
    if (isPostgres) {
      return (await pgPool.query(toPgSql(sql), params.flat())).rows[0] || null;
    } else {
      return sqliteDb.prepare(sql).get(...params.flat()) || null;
    }
  },

  async execute(sql, params = []) {
    if (isPostgres) {
      const res = await pgPool.query(toPgSql(sql), params.flat());
      return { changes: res.rowCount };
    } else {
      return sqliteDb.prepare(sql).run(...params.flat());
    }
  },
};

export async function initDatabase() {
  if (isPostgres) {
    try {
      // Ensure compatibility functions exist in Supabase
      await pgPool.query(`
        CREATE OR REPLACE FUNCTION datetime(text) 
        RETURNS timestamptz 
        AS $$ SELECT NOW(); $$ 
        LANGUAGE SQL IMMUTABLE;
      `);
      await pgPool.query(`
        CREATE OR REPLACE FUNCTION strftime(fmt text, ts timestamptz) 
        RETURNS text AS $$
          SELECT to_char(ts, 'YYYY-MM');
        $$ LANGUAGE SQL IMMUTABLE;
      `);
      await pgPool.query(`
        CREATE COLLATION IF NOT EXISTS nocase (
          provider = icu, 
          locale = 'und-u-ks-level2', 
          deterministic = false
        );
      `);
      console.log('✅ Supabase PostgreSQL compatibility helpers verified.');
    } catch (e) {
      console.warn('Supabase init warning:', e.message);
    }

    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS homepage_content (
        id INTEGER PRIMARY KEY,
        content TEXT NOT NULL DEFAULT '{}',
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await pgPool.query(`INSERT INTO homepage_content (id, content) VALUES (1, '{}') ON CONFLICT (id) DO NOTHING`);
  } else {
    // SQLite schema creation
    sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS homepage_content (
        id INTEGER PRIMARY KEY,
        content TEXT NOT NULL DEFAULT '{}',
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
    sqliteDb.prepare(`INSERT OR IGNORE INTO homepage_content (id, content) VALUES (1, '{}')`).run();
    console.log('SQLite schema ready.');
  }
}
