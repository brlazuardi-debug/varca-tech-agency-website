"use client";

import { motion } from "framer-motion";
import { asc, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { teamMembers } from "@/db/schema";
import { GithubIcon, LinkedinIcon } from "@/components/layout/social-icons";
import { cn } from "@/lib/utils";

async function getTeam() {
  return db()
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.isActive, true))
    .orderBy(asc(teamMembers.displayOrder));
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

// Lead/first member gets a featured card treatment
function TeamCard({
  member,
  featured,
  index,
}: {
  member: Awaited<ReturnType<typeof getTeam>>[0];
  featured: boolean;
  index: number;
}) {
  return (
    <motion.div
      variants={item}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.06 }}
      className={cn(
        "group relative rounded-2xl border border-border/50 bg-white p-6 text-center transition-all duration-300 hover:shadow-card-hover",
        featured && "lg:col-span-2 lg:text-left lg:flex lg:items-center lg:gap-6 lg:p-8"
      )}
    >
      {/* Top accent line on hover */}
      <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-primary/0 transition-all duration-300 group-hover:bg-primary/40" />

      {/* Avatar */}
      <div className={cn("mx-auto", featured && "lg:mx-0")}>
        <div className="relative inline-block">
          {member.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={member.photoUrl}
              alt={member.name}
              className={cn(
                "rounded-full object-cover transition-all duration-300",
                featured ? "h-28 w-28 ring-4 ring-primary/10" : "h-20 w-20 ring-2 ring-border",
                "group-hover:ring-primary/30"
              )}
            />
          ) : (
            <div
              className={cn(
                "flex items-center justify-center rounded-full bg-foreground font-bold text-background transition-all duration-300",
                featured ? "h-28 w-28 text-3xl ring-4 ring-primary/10 group-hover:ring-primary/30" : "h-20 w-20 text-2xl ring-2 ring-border group-hover:ring-primary/30"
              )}
            >
              {member.name.charAt(0)}
            </div>
          )}
          {/* Glow dot */}
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </div>

      {/* Info */}
      <div className={cn("mt-4", featured && "lg:mt-0 lg:flex-1")}>
        <h3 className={cn("font-semibold text-foreground", featured && "lg:text-xl")}>
          {member.name}
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{member.role}</p>

        {/* Social links */}
        {(member.linkedin || member.github) && (
          <div className={cn("mt-4 flex justify-center gap-2", featured && "lg:justify-start")}>
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn ${member.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            )}
            {member.github && (
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub ${member.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export async function Team() {
  const list = await getTeam();

  return (
    <section id="team" className="scroll-mt-20 bg-muted/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
              <span className="h-px w-6 bg-primary" />
              Tim Kami
              <span className="h-px w-6 bg-primary" />
            </span>
          </motion.div>
          <motion.h2
            variants={item}
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Orang-orang di balik setiap produk
          </motion.h2>
          <motion.p variants={item} className="mt-4 text-lg text-muted-foreground">
            Tim kecil, dampak besar. Setiap anggota memiliki keahlian mendalam di bidangnya.
          </motion.p>
        </motion.div>

        {/* Team grid — first member featured, rest standard */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((m, i) => (
            <TeamCard key={m.id} member={m} featured={i === 0} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
