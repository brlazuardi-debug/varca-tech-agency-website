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
      className="relative overflow-hidden rounded-2xl glass-panel p-8"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

      <div className="grid grid-cols-2 gap-5 relative z-10">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className={`rounded-xl p-5 ${s.highlight ? "bg-accent border border-primary/20" : "bg-muted/50"}`}
          >
            <p className={`text-3xl font-bold ${s.highlight ? "text-primary" : "text-foreground"}`}>
              {s.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="mt-5 space-y-3">
        {PILLARS.map((p) => (
          <div key={p.label} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <div>
              <span className="text-sm font-semibold text-foreground">{p.label}</span>
              <span className="text-sm text-muted-foreground"> — {p.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24 border-t border-border/40 gradient-mesh noise-grain">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 md:grid-cols-2 md:items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-px w-6 bg-primary" />
            Tentang Kami
          </span>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Membangun sistem digital yang <span className="text-primary">bertahan lama</span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Kami adalah tim yang percaya bahwa produk digital yang baik dibangun dari fondasi yang kokoh — arsitektur yang bersih, kode yang teruji, dan desain intuitif.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Berbasis di Indonesia, kami melayani startup hingga enterprise dalam transformasi digital dari konsep awal hingga maintenance jangka panjang.
          </p>

          <div className="mt-8 flex items-center gap-2">
            <div className="h-px flex-1 bg-border" />
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
              <rect x="2" y="2" width="12" height="12" stroke="currentColor" strokeWidth="1.5" transform="rotate(15 8 8)" />
            </svg>
            <div className="h-px flex-1 bg-border" />
          </div>

          <p className="mt-6 text-base leading-relaxed text-foreground/90 font-medium">
            Setiap keputusan teknis kami didasarkan pada satu prinsip utama: <em className="font-bold text-primary italic">apakah solusi ini tetap relevan dan reliable dalam 5+ tahun mendatang?</em>
          </p>
        </motion.div>

        <StatsCard />
      </div>
    </section>
  );
}
