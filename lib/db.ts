import { Pool } from "pg";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const globalForPg = globalThis as unknown as { pool?: Pool };
export const db = globalForPg.pool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
  max: 5
});
if (process.env.NODE_ENV !== "production") globalForPg.pool = db;
