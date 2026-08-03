"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/db/schema";

export function ServicesAnimated({ services }: { services?: Service[] }) {
  return (
    <section id="services" className="py-24 px-6 md:px-10 border-t border-border/30 gradient-mesh noise-grain">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:w-2/3"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Core Capabilities</h2>
          <p className="text-lg text-muted-foreground">
            Engineering excellence meets design precision. We build scalable foundations for complex business operations.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Flagship Card: Enterprise Architecture (Spans 8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-8 glass-panel rounded-2xl p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden card-glow-hover"
          >
            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 dark:bg-primary/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-background text-primary rounded-xl flex items-center justify-center mb-6 shadow-sm border border-border/60">
                <span className="material-symbols-outlined text-3xl">architecture</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                Enterprise Architecture
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl leading-relaxed">
                Robust, scalable system design tailored for high-volume enterprise operations. We architect resilient foundations that support rapid scaling and complex data orchestration without compromising on security or speed.
              </p>
            </div>
            <div className="relative z-10 w-full h-48 md:h-56 mt-4 rounded-xl overflow-hidden bg-background border border-border/40">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAJqP34Y_E1_2uJ9mmOZShNufSQXhEtt-zHH_8mMiuHCvOdRncqaOrrDskvhhJKgiTmXZpxh4T8Y4N0IRNfjrEf-5hHpcahrzJB5sCQ03uJeNiVfQM7O03i5emV5W_CGVBn3hDv6CwDXtatdhMh1I4QpE1zM-H_2K_oS3F2TEHGvJfquaX555bO_I-2q5BrZvw92-qwNOD99a2GSX1gU8fZ121T_6bxm6Jgptf5LjMV-zmuRlqC5yjbQ"
                alt="Enterprise Architecture 3D Render"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Fluid Interfaces (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-4 glass-panel rounded-2xl p-8 md:p-10 flex flex-col group card-glow-hover"
          >
            <div className="w-14 h-14 bg-background text-primary rounded-xl flex items-center justify-center mb-6 shadow-sm border border-border/60">
              <span className="material-symbols-outlined text-3xl">touch_app</span>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
              Fluid Interfaces
            </h3>
            <p className="text-muted-foreground flex-grow leading-relaxed">
              Intuitive, high-density UI designs engineered for productivity. We prioritize clarity and responsive interactions to reduce cognitive load in complex workflows.
            </p>
            <a
              href="#portfolio"
              className="mt-8 text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all w-max text-sm link-underline"
            >
              View Case Studies <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Data Engineering (Spans 6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-6 glass-panel rounded-2xl p-8 flex items-start gap-6 group card-glow-hover"
          >
            <div className="w-14 h-14 bg-background text-primary rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-border/60">
              <span className="material-symbols-outlined text-3xl">database</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Data Engineering
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Streamlined pipelines and real-time processing architectures that turn massive datasets into actionable, low-latency insights.
              </p>
            </div>
          </motion.div>

          {/* Cyber Resilience (Spans 6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-6 glass-panel rounded-2xl p-8 flex items-start gap-6 group card-glow-hover"
          >
            <div className="w-14 h-14 bg-background text-primary rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-border/60">
              <span className="material-symbols-outlined text-3xl">security</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                Cyber Resilience
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Zero-trust security frameworks integrated at the core level, ensuring enterprise data remains impenetrable across all vectors.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
