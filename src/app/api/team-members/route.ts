import { asc } from "drizzle-orm";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { teamMembers } from "@/db/schema";

const teamMemberSchema = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  bio: z.string().optional().nullable(),
  photoUrl: z.string().url().optional().nullable(),
  skills: z.array(z.string()).default([]),
  linkedin: z.string().url().optional().nullable(),
  github: z.string().url().optional().nullable(),
  displayOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export async function GET() {
  try {
    const list = await db()
      .select()
      .from(teamMembers)
      .orderBy(asc(teamMembers.displayOrder));
    return Response.json({ success: true, data: list });
  } catch (err) {
    console.error("Team members list failed:", err);
    return Response.json({ success: false, error: "Gagal mengambil data." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, error: "Body JSON tidak valid." }, { status: 400 });
  }
  const parsed = teamMemberSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { success: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." },
      { status: 400 }
    );
  }
  try {
    const [row] = await db()
      .insert(teamMembers)
      .values(parsed.data)
      .returning();
    revalidatePath("/");
    return Response.json({ success: true, data: row }, { status: 201 });
  } catch (err) {
    console.error("Team member create failed:", err);
    return Response.json({ success: false, error: "Gagal menyimpan." }, { status: 500 });
  }
}
