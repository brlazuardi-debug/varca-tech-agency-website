import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { teamMembers } from "@/db/schema";

const updateSchema = z
  .object({
    name: z.string().min(2).optional(),
    role: z.string().min(2).optional(),
    bio: z.string().optional().nullable(),
    photoUrl: z.string().url().nullable().optional(),
    skills: z.array(z.string()).optional(),
    linkedin: z.string().url().nullable().optional(),
    github: z.string().url().nullable().optional(),
    displayOrder: z.number().int().optional(),
    isActive: z.boolean().optional(),
  })
  .refine((v) => Object.keys(v).length > 0, "Tidak ada field yang diupdate.");

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const [row] = await db()
      .select()
      .from(teamMembers)
      .where(eq(teamMembers.id, Number(id)))
      .limit(1);
    if (!row)
      return Response.json({ success: false, error: "Anggota tim tidak ditemukan." }, { status: 404 });
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Team member get failed:", err);
    return Response.json({ success: false, error: "Gagal mengambil data." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, error: "Body JSON tidak valid." }, { status: 400 });
  }
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { success: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." },
      { status: 400 }
    );
  }
  try {
    const [row] = await db()
      .update(teamMembers)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(teamMembers.id, Number(id)))
      .returning();
    if (!row)
      return Response.json({ success: false, error: "Anggota tim tidak ditemukan." }, { status: 404 });
    revalidatePath("/");
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Team member update failed:", err);
    return Response.json({ success: false, error: "Gagal mengupdate." }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const [row] = await db()
      .delete(teamMembers)
      .where(eq(teamMembers.id, Number(id)))
      .returning();
    if (!row)
      return Response.json({ success: false, error: "Anggota tim tidak ditemukan." }, { status: 404 });
    revalidatePath("/");
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Team member delete failed:", err);
    return Response.json({ success: false, error: "Gagal menghapus." }, { status: 500 });
  }
}
