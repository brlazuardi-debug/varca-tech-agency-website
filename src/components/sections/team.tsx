import { asc, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { teamMembers } from "@/db/schema";
import { TeamAnimated } from "@/components/sections/team-animated";

async function getTeam() {
  return db()
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.isActive, true))
    .orderBy(asc(teamMembers.displayOrder));
}

export async function Team() {
  const list = await getTeam();

  return <TeamAnimated members={list} />;
}
