"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";

const NAV_LINKS = [
  { href: "#services", label: "Layanan" },
  { href: "#portfolio", label: "Karya" },
  { href: "#stats", label: "Proses" },
  { href: "#about", label: "Tentang" },
  { href: "#team", label: "Tim" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const darkMode = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;

    // Update DOM
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Persist preference
    localStorage.setItem("varca-theme", next ? "dark" : "light");
  };

  return (
    <nav
      id="main-nav"
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        scrolled || open
          ? "bg-background/95 backdrop-blur-xl border-border shadow-md"
          : "bg-background/80 backdrop-blur-xl border-border/40 shadow-sm"
      )}
    >
      <div className="flex justify-between items-center px-6 md:px-10 py-4 max-w-7xl mx-auto">
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-primary hover:opacity-90 transition-opacity"
        >
          Varca<span className="text-foreground">Tech</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => {
            const sectionId = l.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm font-semibold transition-colors duration-200 py-1 border-b-2",
                  isActive
                    ? "text-primary border-primary"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:border-border"
                )}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle Theme"
            onClick={toggleDarkMode}
            className="flex items-center justify-center hover:bg-muted p-2.5 rounded-xl border border-border/60 transition-all duration-200 hover:border-primary/30 group"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400 transition-transform group-hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600 transition-transform group-hover:-rotate-12" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden md:inline-flex bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-hover transition-all shadow-sm active:scale-95 duration-200"
          >
            Mulai Proyek
          </a>

          <button
            type="button"
            className="md:hidden text-foreground p-2 rounded-lg hover:bg-muted"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="px-6 py-4 space-y-3">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-semibold text-muted-foreground hover:text-foreground transition-colors py-2"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block text-center bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-colors mt-4"
              >
                Mulai Proyek
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
