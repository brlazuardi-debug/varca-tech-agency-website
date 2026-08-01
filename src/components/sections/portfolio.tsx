import { desc, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { projects } from "@/db/schema";
import { PortfolioAnimated } from "@/components/sections/portfolio-animated";

async function getProjects() {
  return db()
    .select()
    .from(projects)
    .where(eq(projects.status, "published"))
    .orderBy(desc(projects.createdAt));
}

export async function Portfolio() {
  const list = await getProjects();

  return <PortfolioAnimated projects={list} />;
}
