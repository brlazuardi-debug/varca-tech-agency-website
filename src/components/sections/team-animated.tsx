"use client";

import { motion } from "framer-motion";

import type { TeamMember } from "@/db/schema";
import { GithubIcon, LinkedinIcon } from "@/components/layout/social-icons";
import { cn } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

function TeamCard({
  member,
  featured,
  index,
}: {
  member: TeamMember;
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
        "group relative rounded-2xl border border-border bg-card p-6 text-center shadow-card transition-all duration-300 hover:shadow-card-hover glass-panel",
        featured && "lg:col-span-2 lg:text-left lg:flex lg:items-center lg:gap-6 lg:p-8"
      )}
    >
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-primary/0 transition-all duration-300 group-hover:bg-primary" />

      <div className={cn("mx-auto", featured && "lg:mx-0")}>
        <div className="relative inline-block">
          {member.photoUrl ? (
            <img
              src={member.photoUrl}
              alt={member.name}
              className={cn(
                "rounded-full object-cover transition-all duration-300",
                featured ? "h-28 w-28 ring-4 ring-primary/20" : "h-20 w-20 ring-2 ring-border",
                "group-hover:ring-primary/40"
              )}
            />
          ) : (
            <div
              className={cn(
                "flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold transition-all duration-300",
                featured ? "h-28 w-28 text-3xl ring-4 ring-primary/20 group-hover:ring-primary/40" : "h-20 w-20 text-2xl ring-2 ring-border group-hover:ring-primary/40"
              )}
            >
              {member.name.charAt(0)}
            </div>
          )}
          {/* Online indicator */}
          {member.isActive && (
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 border-2 border-card group-hover:scale-110 transition-transform" />
          )}
        </div>
      </div>

      <div className={cn("mt-4", featured && "lg:mt-0 lg:flex-1")}>
        <h3 className={cn("font-bold text-foreground text-lg", featured && "lg:text-xl")}>
          {member.name}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-primary">{member.role}</p>

        {/* Skills */}
        {member.skills && member.skills.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1.5 mt-3">
            {member.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="bg-accent text-accent-foreground px-2 py-0.5 rounded text-xs font-medium"
              >
                {skill}
              </span>
            ))}
            {member.skills.length > 3 && (
              <span className="bg-muted text-muted-foreground px-2 py-0.5 rounded text-xs font-medium">
                +{member.skills.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Bio */}
        {member.bio && (
          <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
            {member.bio}
          </p>
        )}

        {/* Social Links */}
        {(member.linkedin || member.github) && (
          <div className={cn("mt-4 flex justify-center gap-2", featured && "lg:justify-start")}>
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn ${member.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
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
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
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

export function TeamAnimated({ members }: { members: TeamMember[] }) {
  return (
    <section id="team" className="scroll-mt-20 py-24 border-t border-border/40 gradient-mesh noise-grain">
      <div className="mx-auto max-w-7xl px-6 md:px-10 relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="h-px w-6 bg-primary" />
              Tim Kami
              <span className="h-px w-6 bg-primary" />
            </span>
          </motion.div>
          <motion.h2
            variants={item}
            className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-foreground"
          >
            Orang-orang di balik setiap produk
          </motion.h2>
          <motion.p variants={item} className="mt-4 text-lg text-muted-foreground">
            Tim kecil yang menerapkan standar engineering tinggi. Hasilnya bisa Anda lihat dari kualitas setiap produk yang kami kirim.
          </motion.p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {members.map((m, i) => (
            <TeamCard key={m.id} member={m} featured={i === 0} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
