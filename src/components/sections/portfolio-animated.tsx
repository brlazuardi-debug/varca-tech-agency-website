"use client";

import { motion } from "framer-motion";
import type { Project } from "@/db/schema";

const STITCH_PROJECTS = [
  {
    title: "Nexus Financial Platform",
    category: "FinTech",
    secondaryTag: "Data Vis",
    description: "Antarmuka trading berkecepatan tinggi untuk kebutuhan lembaga keuangan.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhJeRgMWMqXdU_OCdOkNd00nEUEk2WuH_bHkeu6FS-_9MZah_skeG2m_lWpiiPNSvIZ9uQ68DPqcVIjXtvW5Uv6G6m5eB-us-My6kDvujv7jYmU5sxoPEuoOrGzL91odFQJhsTeYlNogyP6gVSTzEAoNLJvXdu9rrhQJTdoy_FOEiAxVEVBMmJLF5mLLeuRwmVa6ta8WZzFshna6huTIeNeAxtfZXYFiQYnEwFnv4SkwhSh1Sr0ggVkA",
  },
  {
    title: "Aero Logistics Grid",
    category: "Logistics",
    secondaryTag: "Mapping",
    description: "Sistem pelacakan rantai pasok dengan pemrosesan data geografis secara real-time.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD2hAZQKdfeuu1v5gAp2Ok_7anTCOp8t87tFWDgylNMRmKrZFJTfEtjXHhRVN-clhXF9TfDffmgwTgo0C1lvnW37Ami8gVD_SWAyigqAeeiyKAr86NVg_BB4e5ibmvsENstnHsr6u7jkvdRn3f4sbgRAFbgUrSim_7ASFGfjjFmAX2r2H4KNvHEFYxCOto7esupslxPU2KL_E_hMokPM45aF3lEM6-AgRJjfFPLZ1VJr__mrC_Z65TgRA",
  },
];

export function PortfolioAnimated({ projects }: { projects?: Project[] }) {
  const displayProjects =
    projects && projects.length > 0
      ? projects.map((p) => ({
          title: p.title,
          category: p.techStack[0] || "Software",
          secondaryTag: p.techStack[1] || "Engineering",
          description: p.description || "",
          image: p.thumbnail || STITCH_PROJECTS[0].image,
        }))
      : STITCH_PROJECTS;

  return (
    <section id="portfolio" className="py-24 px-6 md:px-10 border-t border-border/30 gradient-mesh noise-grain">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Proyek Pilihan</h2>
            <p className="text-lg text-muted-foreground">Beberapa karya yang sudah kami rilis dan masih dipakai sampai sekarang.</p>
          </div>
          <a
            href="#contact"
            className="bg-background text-primary border border-border/50 px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-accent/50 transition-colors shadow-sm btn-press"
          >
            Lihat Semua Proyek
          </a>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {displayProjects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`group cursor-pointer ${i % 2 === 1 ? "md:mt-12" : ""}`}
            >
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden glass-panel mb-6 relative">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />

                {/* Image with scale effect */}
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Tags */}
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-accent text-accent-foreground px-2.5 py-1 rounded text-xs font-semibold">
                  {p.category}
                </span>
                <span className="bg-accent text-accent-foreground px-2.5 py-1 rounded text-xs font-semibold">
                  {p.secondaryTag}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
