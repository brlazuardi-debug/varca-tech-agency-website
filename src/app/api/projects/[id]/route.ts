import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { projects } from "@/db/schema";

const updateSchema = z
  .object({
    title: z.string().min(2).optional(),
    slug: z.string().min(2).optional(),
    description: z.string().min(10).optional(),
    thumbnail: z.string().url().nullable().optional(),
    techStack: z.array(z.string()).optional(),
    demoUrl: z.string().url().nullable().optional(),
    repoUrl: z.string().url().nullable().optional(),
    status: z.enum(["draft", "published", "archived"]).optional(),
    featured: z.boolean().optional(),
  })
  .refine((v) => Object.keys(v).length > 0, "Tidak ada field yang diupdate.");

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const [row] = await db()
      .select()
      .from(projects)
      .where(eq(projects.id, Number(id)))
      .limit(1);
    if (!row)
      return Response.json({ success: false, error: "Proyek tidak ditemukan." }, { status: 404 });
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Project get failed:", err);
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
      .update(projects)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(projects.id, Number(id)))
      .returning();
    if (!row)
      return Response.json({ success: false, error: "Proyek tidak ditemukan." }, { status: 404 });
    revalidatePath("/");
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Project update failed:", err);
    return Response.json({ success: false, error: "Gagal mengupdate proyek." }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const [row] = await db()
      .update(projects)
      .set({ status: "archived", updatedAt: new Date() })
      .where(eq(projects.id, Number(id)))
      .returning();
    if (!row)
      return Response.json({ success: false, error: "Proyek tidak ditemukan." }, { status: 404 });
    revalidatePath("/");
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Project delete failed:", err);
    return Response.json({ success: false, error: "Gagal menghapus proyek." }, { status: 500 });
  }
}
