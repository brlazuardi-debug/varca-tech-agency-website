import { asc, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { services } from "@/db/schema";
import { ServicesAnimated } from "@/components/sections/services-animated";

async function getServices() {
  return db()
    .select()
    .from(services)
    .where(eq(services.status, "active"))
    .orderBy(asc(services.displayOrder));
}

export async function Services() {
  const list = await getServices();

  return <ServicesAnimated services={list} />;
}
