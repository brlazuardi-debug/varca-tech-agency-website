import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { services } from "@/db/schema";

const updateSchema = z
  .object({
    name: z.string().min(2).optional(),
    slug: z.string().min(2).optional(),
    description: z.string().min(10).optional(),
    features: z.array(z.string()).optional(),
    priceStarting: z.coerce.string().nullable().optional(),
    priceCurrency: z.string().max(10).optional(),
    status: z.enum(["active", "inactive", "archived"]).optional(),
    displayOrder: z.coerce.number().int().optional(),
  })
  .refine((v) => Object.keys(v).length > 0, "Tidak ada field yang diupdate.");

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const [row] = await db()
      .select()
      .from(services)
      .where(eq(services.id, Number(id)))
      .limit(1);
    if (!row)
      return Response.json({ success: false, error: "Layanan tidak ditemukan." }, { status: 404 });
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Service get failed:", err);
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
      .update(services)
      .set(parsed.data)
      .where(eq(services.id, Number(id)))
      .returning();
    if (!row)
      return Response.json({ success: false, error: "Layanan tidak ditemukan." }, { status: 404 });
    revalidatePath("/");
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Service update failed:", err);
    return Response.json({ success: false, error: "Gagal mengupdate layanan." }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const [row] = await db()
      .update(services)
      .set({ status: "archived" })
      .where(eq(services.id, Number(id)))
      .returning();
    if (!row)
      return Response.json({ success: false, error: "Layanan tidak ditemukan." }, { status: 404 });
    revalidatePath("/");
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Service delete failed:", err);
    return Response.json({ success: false, error: "Gagal menghapus layanan." }, { status: 500 });
  }
}
