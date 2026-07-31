import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";
import { z } from "zod";

import { db } from "@/lib/db";
import { inquiries } from "@/db/schema";

const statusSchema = z.object({ status: z.enum(["new", "contacted", "closed"]) });

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, error: "Body JSON tidak valid." }, { status: 400 });
  }
  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ success: false, error: "Status tidak valid." }, { status: 400 });
  }
  try {
    const [row] = await db()
      .update(inquiries)
      .set({ status: parsed.data.status })
      .where(eq(inquiries.id, Number(id)))
      .returning();
    if (!row)
      return Response.json({ success: false, error: "Inquiry tidak ditemukan." }, { status: 404 });
    return Response.json({ success: true, data: row });
  } catch (err) {
    console.error("Inquiry status update failed:", err);
    return Response.json({ success: false, error: "Gagal mengupdate inquiry." }, { status: 500 });
  }
}
