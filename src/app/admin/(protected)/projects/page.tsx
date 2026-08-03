import { desc } from "drizzle-orm";
import { FolderKanban } from "lucide-react";

import { db } from "@/lib/db";
import { projects } from "@/db/schema";
import { ProjectDialog } from "@/components/admin/project-dialog";

const statusStyles: Record<string, string> = {
  published: "admin-badge-success",
  draft: "admin-badge-warning",
  archived: "admin-badge-default",
};

export default async function ProjectsPage() {
  const list = await db().select().from(projects).orderBy(desc(projects.createdAt));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--adm-t-base)]">Proyek</h1>
          <p className="mt-1 text-sm text-[var(--adm-t-muted)]">Kelola proyek portfolio.</p>
        </div>
        <ProjectDialog mode="create" />
      </div>

      <div className="grid gap-4">
        {list.length === 0 && (
          <div className="admin-glass rounded-xl p-8 text-center text-[var(--adm-t-muted)]">
            Belum ada proyek.
          </div>
        )}
        {list.map((p) => (
          <div
            key={p.id}
            className="admin-glass rounded-xl p-6 transition-all hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              {/* Thumbnail */}
              {p.thumbnail && (
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                  {p.featured && (
                    <span className="absolute top-1 left-1 admin-badge admin-badge-purple text-xs">
                      Featured
                    </span>
                  )}
                </div>
              )}

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-[var(--adm-t-base)]">{p.title}</h3>
                  <span className={cn("admin-badge", statusStyles[p.status] ?? "admin-badge-default")}>
                    {p.status}
                  </span>
                  {p.featured && !p.thumbnail && (
                    <span className="admin-badge admin-badge-purple">Featured</span>
                  )}
                </div>
                <p className="mt-1 text-sm text-[var(--adm-t-muted)] line-clamp-2 max-w-2xl">
                  {p.description}
                </p>

                {/* Tech Stack */}
                {p.techStack && p.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {p.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="admin-badge admin-badge-info text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {p.techStack.length > 5 && (
                      <span className="admin-badge admin-badge-default text-xs">
                        +{p.techStack.length - 5}
                      </span>
                    )}
                  </div>
                )}

                {/* URLs */}
                <div className="flex items-center gap-4 mt-3 text-xs">
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--adm-primary)] hover:underline"
                    >
                      Demo →
                    </a>
                  )}
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--adm-t-muted)] hover:text-[var(--adm-t-base)]"
                    >
                      Repo →
                    </a>
                  )}
                  <span className="text-[var(--adm-t-light)]">
                    {new Date(p.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <ProjectDialog
                mode="edit"
                project={{ ...p, status: p.status as "draft" | "published" | "archived" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
