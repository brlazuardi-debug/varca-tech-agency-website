"use client";

import { motion } from "framer-motion";
import { desc, eq } from "drizzle-orm";
import { ArrowUpRight, FolderKanban } from "lucide-react";

import { db } from "@/lib/db";
import { projects } from "@/db/schema";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

async function getProjects() {
  return db()
    .select()
    .from(projects)
    .where(eq(projects.status, "published"))
    .orderBy(desc(projects.createdAt));
}

function ProjectCard({
  project,
  index,
}: {
  project: Awaited<ReturnType<typeof getProjects>>[0];
  index: number;
}) {
  const href = project.demoUrl ?? project.repoUrl;

  return (
    <motion.div
      variants={cardItem}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="group relative overflow-hidden shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover">
        {/* Image area */}
        <div className="relative aspect-video overflow-hidden bg-muted">
          {project.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.thumbnail}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-foreground/5 to-foreground/10">
              {/* Geometric fallback */}
              <svg viewBox="0 0 80 80" className="h-16 w-16 text-foreground/10" aria-hidden="true">
                <rect x="10" y="20" width="60" height="40" stroke="currentColor" strokeWidth="2" fill="none" />
                <line x1="10" y1="20" x2="40" y2="0" stroke="currentColor" strokeWidth="2" />
                <line x1="40" y1="0" x2="70" y2="20" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="mt-3 text-sm font-medium text-foreground/30">{project.title.charAt(0)}</span>
            </div>
          )}

          {/* Hover overlay with action */}
          {href && (
            <div className="absolute inset-0 flex items-center justify-center bg-foreground/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-foreground shadow-lg transition-transform duration-200 hover:scale-105"
              >
                Lihat Proyek <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}

          {/* Project count badge — top right */}
          <span className="absolute right-3 top-3 rounded-md bg-background/90 px-2 py-1 text-xs font-medium text-foreground/70 backdrop-blur-sm">
            #{index + 1}
          </span>
        </div>

        {/* Info */}
        <CardHeader className="pb-0">
          <h3 className="text-base font-semibold text-foreground">{project.title}</h3>
        </CardHeader>
        <CardContent className="pt-3">
          <p className="line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
          {/* Tech tags — pill with subtle border */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((t) => (
              <span
                key={t}
                className="rounded-full border border-border/60 bg-muted/60 px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export async function Portfolio() {
  const list = await getProjects();

  if (list.length === 0) {
    return (
      <section id="portfolio" className="scroll-mt-20 bg-white py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <motion.div variants={cardItem}>
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
                <span className="h-px w-6 bg-primary" />
                Portfolio
                <span className="h-px w-6 bg-primary" />
              </span>
            </motion.div>
            <motion.h2
              variants={cardItem}
              className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Portfolio
            </motion.h2>
          </motion.div>
          <div className="mt-12 flex flex-col items-center gap-3 text-muted-foreground">
            <FolderKanban className="h-12 w-12 text-primary/30" />
            <p className="font-medium text-foreground/60">Belum ada proyek</p>
            <p className="text-sm">Proyek pertama akan tampil di sini.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <motion.div variants={cardItem}>
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
              <span className="h-px w-6 bg-primary" />
              Portfolio
            </span>
          </motion.div>
          <motion.h2
            variants={cardItem}
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Beberapa proyek yang pernah kami kerjakan
          </motion.h2>
          <motion.p variants={cardItem} className="mt-4 text-lg text-muted-foreground">
            Setiap proyek adalah bukti nyata kemampuan engineering dan desain kami.
          </motion.p>

          {/* Geometric divider */}
          <motion.div variants={cardItem} className="mt-6 flex items-center gap-2">
            <div className="h-px flex-1 bg-border" />
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
              <polygon points="8,1 15,8 8,15 1,8" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            <div className="h-px flex-1 bg-border" />
          </motion.div>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
