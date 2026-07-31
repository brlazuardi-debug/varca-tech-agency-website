"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const STATS = [
  { value: "2024", label: "Tahun berdiri", highlight: false },
  { value: "15+", label: "Proyek selesai", highlight: true },
  { value: "100%", label: "Ketepatan rilis", highlight: false },
  { value: "24/7", label: "Dukungan teknis", highlight: false },
];

const PILLARS = [
  {
    label: "Arsitektur Bersih",
    desc: "Kode yang terstruktur dan maintainable dari hari pertama.",
  },
  {
    label: "Desain Tidak Lekang Waktu",
    desc: "UI yang relevan bertahun-tahun, bukan tren sesaat.",
  },
  {
    label: "Transparansi Penuh",
    desc: "Progress jelas, komunikasi terbuka, tidak ada surprise.",
  },
];

function StatsCard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl border border-border/50 bg-white p-8 shadow-card"
    >
      {/* Decorative geometric accent */}
      <div
        className="pointer-events-none absolute -right-4 -top-4 h-32 w-32 rounded-full opacity-[0.04]"
        style={{ background: "oklch(0.42 0.19 265)" }}
      />

      <div className="grid grid-cols-2 gap-5">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.08, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className={`rounded-xl p-5 ${s.highlight ? "bg-primary/5 border border-primary/15" : "bg-muted/40"}`}
          >
            <p
              className={`text-3xl font-bold ${s.highlight ? "text-primary" : "text-foreground"}`}
            >
              {s.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Bottom divider with accent */}
      <div className="mt-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <div className="h-1.5 w-1.5 rounded-full bg-primary/60" />
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Pillar labels */}
      <div className="mt-5 space-y-2.5">
        {PILLARS.map((p) => (
          <div key={p.label} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <div>
              <span className="text-sm font-medium text-foreground">{p.label}</span>
              <span className="text-sm text-muted-foreground"> — {p.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2 md:items-center">
        {/* Left: Content */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.div variants={item}>
            {/* Section label */}
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
              <span className="h-px w-6 bg-primary" />
              Tentang Kami
            </span>
          </motion.div>

          <motion.h2
            variants={item}
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Membangun digital yang{" "}
            <span className="text-primary">bertahan lama</span>
          </motion.h2>

          <motion.p variants={item} className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Kami adalah tim yang percaya bahwa produk digital yang baik dibangun dari fondasi
            yang kokoh — arsitektur yang bersih, kode yang teruji, dan desain yang tidak lekang
            waktu.
          </motion.p>

          <motion.p variants={item} className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Berbasis di Indonesia, kami melayani klien dari startup baru hingga perusahaan yang
            butuh transformasi digital. Dari konsep hingga rilis dan maintenance.
          </motion.p>

          {/* Geometric divider */}
          <motion.div variants={item} className="mt-8 flex items-center gap-2">
            <div className="h-px flex-1 bg-border" />
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
              <rect x="2" y="2" width="12" height="12" stroke="currentColor" strokeWidth="1.5" transform="rotate(15 8 8)" />
            </svg>
            <div className="h-px flex-1 bg-border" />
          </motion.div>

          <motion.p variants={item} className="mt-6 text-base leading-relaxed text-foreground/80">
            Setiap keputusan teknis kami didasarkan pada satu pertanyaan:{" "}
            <em className="font-medium text-foreground">apakah ini akan tetap relevan dalam 5 tahun?</em>
          </motion.p>
        </motion.div>

        {/* Right: Stats + Pillars card */}
        <StatsCard />
      </div>
    </section>
  );
}
