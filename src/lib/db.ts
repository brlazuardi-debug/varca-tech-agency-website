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
