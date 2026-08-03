import { asc, eq } from "drizzle-orm";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { services } from "@/db/schema";

const serviceSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2).optional(),
  description: z.string().min(10),
  features: z.array(z.string()).default([]),
  priceStarting: z.coerce.string().optional().nullable(),
  priceCurrency: z.string().max(10).default("IDR"),
  status: z.enum(["active", "inactive", "archived"]).default("active"),
  displayOrder: z.coerce.number().int().default(0),
});

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// GET /api/services — public, active only for landing
export async function GET() {
  try {
    const list = await db()
      .select()
      .from(services)
      .where(eq(services.status, "active"))
      .orderBy(asc(services.displayOrder));
    return Response.json({ success: true, data: list });
  } catch (err) {
    console.error("Services list failed:", err);
    return Response.json({ success: false, error: "Gagal mengambil data." }, { status: 500 });
  }
}

// POST /api/services — admin only
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, error: "Body JSON tidak valid." }, { status: 400 });
  }
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { success: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." },
      { status: 400 }
    );
  }
  try {
    const [row] = await db()
      .insert(services)
      .values({
        ...parsed.data,
        slug: parsed.data.slug ?? slugify(parsed.data.name),
      })
      .returning();
    revalidatePath("/");
    return Response.json({ success: true, data: row }, { status: 201 });
  } catch (err) {
    console.error("Service create failed:", err);
    return Response.json({ success: false, error: "Gagal menyimpan layanan." }, { status: 500 });
  }
}
