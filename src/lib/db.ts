// WAJIB: db.ts hanya boleh dipakai di Server Components/RSC.
// Tanpa ini, kode neon() + DATABASE_URL ikut ter-bundle ke client bundle,
// dan browser akan throw "DATABASE_URL is not set" saat hydration
// (crash semua animasi Framer Motion, lihat bug hero 2026-07-31).
// JANGAN HAPUS import ini.
import "server-only";

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "../db/schema";

const globalForDb = globalThis as unknown as {
  __varcaDb?: ReturnType<typeof createDb>;
};

function createDb() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is not set");
  const sql = neon(databaseUrl);
  return drizzle(sql, { schema });
}

export function db() {
  if (!globalForDb.__varcaDb) globalForDb.__varcaDb = createDb();
  return globalForDb.__varcaDb;
}
