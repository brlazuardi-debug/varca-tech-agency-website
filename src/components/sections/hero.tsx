"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const itemFast = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

// Geometric mesh SVG — technical, precise, NOT organic blob
function GeometricMesh() {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Primary grid lines — subtle */}
      <line x1="0" y1="150" x2="600" y2="150" stroke="oklch(0.70 0.12 265 / 0.15)" strokeWidth="1" />
      <line x1="0" y1="300" x2="600" y2="300" stroke="oklch(0.70 0.12 265 / 0.12)" strokeWidth="1" />
      <line x1="0" y1="450" x2="600" y2="450" stroke="oklch(0.70 0.12 265 / 0.10)" strokeWidth="1" />
      <line x1="150" y1="0" x2="150" y2="600" stroke="oklch(0.70 0.12 265 / 0.12)" strokeWidth="1" />
      <line x1="300" y1="0" x2="300" y2="600" stroke="oklch(0.70 0.12 265 / 0.10)" strokeWidth="1" />
      <line x1="450" y1="0" x2="450" y2="600" stroke="oklch(0.70 0.12 265 / 0.08)" strokeWidth="1" />

      {/* Diagonal accent lines */}
      <line x1="0" y1="600" x2="200" y2="0" stroke="oklch(0.55 0.18 265 / 0.08)" strokeWidth="1" />
      <line x1="100" y1="600" x2="600" y2="100" stroke="oklch(0.55 0.18 265 / 0.06)" strokeWidth="1" />
      <line x1="0" y1="400" x2="600" y2="200" stroke="oklch(0.55 0.18 265 / 0.05)" strokeWidth="1" />

      {/* Intersection dots — technical detail */}
      {([
        [150, 150], [300, 150], [450, 150],
        [150, 300], [300, 300], [450, 300],
        [150, 450], [300, 450], [450, 450],
      ] as [number, number][]).map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i === 4 ? 5 : 3}
          fill="oklch(0.55 0.18 265)"
          fillOpacity={i === 4 ? 0.6 : 0.2}
        />
      ))}

      {/* Abstract 3D prism shape — geometric, not organic */}
      <polygon
        points="420,120 520,200 480,380 360,320"
        fill="oklch(0.55 0.18 265 / 0.06)"
        stroke="oklch(0.55 0.18 265 / 0.20)"
        strokeWidth="1.5"
      />
      <polygon
        points="520,200 580,280 480,380"
        fill="oklch(0.42 0.19 265 / 0.08)"
        stroke="oklch(0.55 0.18 265 / 0.15)"
        strokeWidth="1"
      />
      <polygon
        points="360,320 480,380 420,480 300,420"
        fill="oklch(0.70 0.12 265 / 0.10)"
        stroke="oklch(0.55 0.18 265 / 0.12)"
        strokeWidth="1"
      />

      {/* Floating accent square */}
      <rect
        x="80"
        y="80"
        width="40"
        height="40"
        fill="none"
        stroke="oklch(0.55 0.18 265 / 0.25)"
        strokeWidth="1.5"
        transform="rotate(15 100 100)"
      />
      <rect
        x="500"
        y="420"
        width="28"
        height="28"
        fill="oklch(0.42 0.19 265 / 0.10)"
        stroke="oklch(0.55 0.18 265 / 0.20)"
        strokeWidth="1"
        transform="rotate(-10 514 434)"
      />

      {/* Central glow ring */}
      <circle
        cx="300"
        cy="300"
        r="100"
        fill="none"
        stroke="oklch(0.42 0.19 265 / 0.08)"
        strokeWidth="1"
        strokeDasharray="8 4"
      />
      <circle
        cx="300"
        cy="300"
        r="160"
        fill="none"
        stroke="oklch(0.55 0.18 265 / 0.05)"
        strokeWidth="1"
        strokeDasharray="4 8"
      />
    </svg>
  );
}

const TRUST_ITEMS = [
  "Next.js & React Specialists",
  "PostgreSQL & NeonDB",
  "UI/UX Engineering",
  "API & Backend Systems",
];

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-background">
      {/* Subtle radial gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 65% 50%, oklch(0.55 0.18 265 / 0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-6xl px-4 py-24 sm:px-6 lg:min-h-[85vh]">
        {/* Left: Content */}
        <motion.div
          className="flex w-full flex-col justify-center lg:w-3/5"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Badge */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Agency Teknologi Terpercaya
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[3.5rem]"
          >
            Solusi digital yang{" "}
            <span className="relative inline-block text-primary">
              bertahan lama
              {/* Accent underline — geometric SVG */}
              <svg
                viewBox="0 0 200 12"
                fill="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
                aria-hidden="true"
              >
                <path
                  d="M2 8 C50 2, 150 2, 198 6"
                  stroke="oklch(0.55 0.18 265)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemFast}
            className="mt-6 max-w-[520px] text-lg leading-relaxed text-muted-foreground"
          >
            Varca Tech membantu startup, UMKM, dan korporasi membangun web, aplikasi mobile, dan
            produk digital yang cepat, aman, dan mudah dikembangkan.
          </motion.p>

          {/* CTA */}
          <motion.div variants={itemFast} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" nativeButton={false} render={<a href="#contact" />}>
              Mulai Proyek <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" nativeButton={false} render={<a href="#portfolio" />}>
              Lihat Portfolio
            </Button>
          </motion.div>

          {/* Trust strip */}
          <motion.div variants={itemFast} className="mt-12">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Teknologi yang kami kuasai
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {TRUST_ITEMS.map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-sm text-foreground/70">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Geometric visual */}
        <div className="hidden lg:flex lg:w-2/5 items-center justify-center relative">
          <GeometricMesh />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
