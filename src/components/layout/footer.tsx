import Link from "next/link";

import { GithubIcon, LinkedinIcon } from "@/components/layout/social-icons";

const NAV_LINKS = [
  { href: "#about", label: "Tentang" },
  { href: "#services", label: "Layanan" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#team", label: "Tim" },
  { href: "#contact", label: "Kontak" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-white/50">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand column */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-soft">
                V
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Varca<span className="text-primary">Tech</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/40">
              Built to Last, Designed to Impress. Agency teknologi yang membangun produk digital
              berkualitas untuk bisnis Anda.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-3">
              <a
                href="https://linkedin.com/company/varca-tech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-white/50 backdrop-blur-sm transition-all duration-200 hover:bg-primary hover:text-white"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/varca-tech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-white/50 backdrop-blur-sm transition-all duration-200 hover:bg-primary hover:text-white"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors duration-150 hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Kontak
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>halo@varca.tech</li>
              <li>+62 812-3456-7890</li>
              <li>Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Varca Tech. All rights reserved.
          </p>
          <p className="text-xs text-white/20">Built to Last, Designed to Impress.</p>
        </div>
      </div>
    </footer>
  );
}
