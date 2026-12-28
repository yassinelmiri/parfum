import { Pool } from "pg";

const globalForPg = globalThis as unknown as { pool?: Pool };

function getPool(): Pool {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing. Add it in Vercel Project Settings → Environment Variables.");
  }

  if (!globalForPg.pool) {
    globalForPg.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
      max: 5
    });
  }

  return globalForPg.pool;
}

// Create the database connection only when an API request actually uses it.
// This prevents Next.js build-time page-data collection from requiring DB secrets.
export const db = {
  query: (text: string, values?: unknown[]) => getPool().query(text, values as any[] | undefined),
  connect: () => getPool().connect()
};
