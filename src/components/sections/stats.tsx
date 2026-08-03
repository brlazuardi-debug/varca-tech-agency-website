"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "99.9%", label: "Uptime Server" },
  { value: "150+", label: "Klien Korporasi" },
  { value: "45M", label: "Panggilan API per Hari" },
  { value: "24/7", label: "Dukungan Aktif" },
];

export function Stats() {
  return (
    <section id="stats" className="py-20 border-y border-border/40 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center px-4 glass-panel rounded-xl py-6"
            >
              <div className="text-4xl md:text-5xl font-extrabold text-primary mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
