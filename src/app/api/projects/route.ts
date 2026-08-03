import { desc } from "drizzle-orm";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { db } from "@/lib/db";
import { projects } from "@/db/schema";

const projectSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).optional(),
  description: z.string().min(10),
  thumbnail: z.string().url().optional().nullable(),
  techStack: z.array(z.string()).default([]),
  demoUrl: z.string().url().optional().nullable(),
  repoUrl: z.string().url().optional().nullable(),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  featured: z.boolean().default(false),
});

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET() {
  try {
    const list = await db().select().from(projects).orderBy(desc(projects.createdAt));
    return Response.json({ success: true, data: list });
  } catch (err) {
    console.error("Projects list failed:", err);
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
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { success: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid." },
      { status: 400 }
    );
  }
  try {
    const [row] = await db()
      .insert(projects)
      .values({
        ...parsed.data,
        slug: parsed.data.slug ?? slugify(parsed.data.title),
      })
      .returning();
    revalidatePath("/");
    return Response.json({ success: true, data: row }, { status: 201 });
  } catch (err) {
    console.error("Project create failed:", err);
    return Response.json({ success: false, error: "Gagal menyimpan proyek." }, { status: 500 });
  }
}
