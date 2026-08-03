"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Gauge } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Mouse-following gradient orb
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const orb = section.querySelector<HTMLDivElement>(".gradient-orb-1");
    const orb2 = section.querySelector<HTMLDivElement>(".gradient-orb-2");
    if (!orb || !orb2) return;

    const handleMouse = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      orb.style.left = `${x - 20}%`;
      orb.style.top = `${y - 10}%`;
      orb2.style.right = `${100 - x - 15}%`;
      orb2.style.bottom = `${100 - y - 10}%`;
    };

    section.addEventListener("mousemove", handleMouse);
    return () => section.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[870px] flex items-center overflow-hidden pt-24 md:pt-32 pb-20 gradient-mesh noise-grain"
    >
      {/* Animated Gradient Orbs */}
      <div className="gradient-orb gradient-orb-1" />
      <div className="gradient-orb gradient-orb-2" />

      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-center px-6 md:px-10">
        {/* Left weighted content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="lg:col-span-6 flex flex-col justify-center text-left pt-6 lg:pt-0"
        >
          {/* Live Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 w-max border border-primary/10"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Enterprise Solutions Available
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 leading-tight tracking-tight"
          >
            Built to Last,
            <br />
            <span className="text-gradient">Designed to Impress</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed"
          >
            Varca Tech delivers high-performance enterprise architecture and fluid interfaces that drive measurable growth and operational efficiency for modern organizations.
          </motion.p>

          {/* CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="#contact"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-hover transition-all hover:shadow-lg active:scale-[0.98] duration-200 flex items-center justify-center gap-2 btn-press"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="#portfolio"
              className="glass-panel text-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:bg-muted/50 transition-all active:scale-[0.98] duration-200 flex items-center justify-center gap-2 btn-press"
            >
              Explore Portfolio
            </Link>
          </motion.div>
        </motion.div>

        {/* Overlapping Bleed-off Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="lg:col-span-6 relative mt-12 lg:mt-0 lg:-mr-[5vw]"
        >
          <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[600px] rounded-2xl lg:rounded-l-3xl overflow-hidden shadow-2xl border border-border/40 transform transition-transform hover:-translate-x-1 duration-500 glass-panel">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUJG8iTd5cNWx4qg6h--LH-COC2cR4ldzovyv92n7oqFsppn6Sb9Xt6e3aliDMAEHObITTsAORshM8aLA_kSmQhuaW0hH95wXher1sRFIbWl2Bs77Kp3ETdTP0bGI64tZAY5IiaYO6RjyYwlEshWY8CEUFxp7yCCjXDTMQZZSDaJ19UAwqG4gCip0iQlm39pbIYl8Nc7CGiW_AAMCeKQJ9wLqojVFiDdnTeIHEGvW_2uby4fiqsdJUfQ"
              alt="Varca Tech Dashboard Interface"
              className="w-full h-full object-cover object-left-top"
            />

            {/* Floating Glass Metric Card */}
            <div className="absolute bottom-6 left-6 lg:left-[-1.5rem] glass-panel p-4 rounded-xl flex items-center gap-4 hidden sm:flex animate-bounce-subtle">
              <div className="bg-primary/15 p-3 rounded-full text-primary">
                <Gauge className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">System Response</p>
                <p className="text-xl font-bold text-foreground">&lt; 50ms</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
