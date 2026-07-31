import { NextRequest } from "next/server";
import { z } from "zod";

import { db } from "@/lib/db";
import { inquiries } from "@/db/schema";

const inquirySchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  company: z.string().max(255).optional().nullable(),
  serviceId: z.number().int().positive().optional().nullable(),
  budgetRange: z.string().max(100).optional().nullable(),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

type RateBucket = { count: number; resetAt: number };
const rateLimit = new Map<string, RateBucket>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateLimit.get(ip);
  if (!bucket || bucket.resetAt < now) {
    rateLimit.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > 5;
}

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (isRateLimited(ip)) {
    return Response.json(
      { success: false, error: "Terlalu banyak permintaan. Coba lagi dalam 1 menit." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, error: "Body JSON tidak valid." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Data tidak valid.";
    return Response.json({ success: false, error: first }, { status: 400 });
  }

  try {
    const [row] = await db()
      .insert(inquiries)
      .values({
        name: parsed.data.name,
        email: parsed.data.email,
        company: parsed.data.company ?? null,
        serviceId: parsed.data.serviceId ?? null,
        budgetRange: parsed.data.budgetRange ?? null,
        message: parsed.data.message,
        ipAddress: ip,
        status: "new",
        source: "website",
      })
      .returning();

    return Response.json({ success: true, data: row }, { status: 201 });
  } catch (err) {
    console.error("Inquiry insert failed:", err);
    return Response.json(
      { success: false, error: "Gagal menyimpan inquiry. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
