import { desc, eq } from "drizzle-orm";
import { ExternalLink, FolderKanban } from "lucide-react";

import { db } from "@/lib/db";
import { projects } from "@/db/schema";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export async function Portfolio() {
  const list = await db()
    .select()
    .from(projects)
    .where(eq(projects.status, "published"))
    .orderBy(desc(projects.createdAt));

  if (list.length === 0) {
    return (
      <section id="portfolio" className="scroll-mt-20 bg-white py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Portfolio
          </h2>
          <div className="mt-12 flex flex-col items-center gap-3 text-slate-500">
            <FolderKanban className="h-12 w-12" />
            <p className="font-medium text-slate-700">Belum ada proyek</p>
            <p className="text-sm">Proyek pertama akan tampil di sini.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          Portfolio
        </h2>
        <p className="mt-4 text-lg text-slate-600">Beberapa proyek yang pernah kami kerjakan.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => {
            const href = p.demoUrl ?? p.repoUrl;
            return (
              <Card key={p.id} className="group overflow-hidden">
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  {p.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                      <span className="text-lg font-bold text-white/80">{p.title.charAt(0)}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {href && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-900"
                      >
                        Lihat Proyek <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
                <CardHeader className="pb-0">
                  <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
                </CardHeader>
                <CardContent className="pt-3">
                  <p className="line-clamp-2 text-sm text-slate-600">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.techStack.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-sky-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
