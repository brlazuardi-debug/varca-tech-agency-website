import Link from "next/link";

import { GithubIcon, LinkedinIcon } from "@/components/layout/social-icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-700 text-sm font-bold text-white">
              V
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              Varca<span className="text-sky-400">Tech</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Built to Last, Designed to Impress. Agency teknologi yang membangun produk digital
            berkualitas untuk bisnis Anda.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Navigasi</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#about" className="transition-colors hover:text-white">
                Tentang
              </a>
            </li>
            <li>
              <a href="#services" className="transition-colors hover:text-white">
                Layanan
              </a>
            </li>
            <li>
              <a href="#portfolio" className="transition-colors hover:text-white">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#team" className="transition-colors hover:text-white">
                Tim
              </a>
            </li>
            <li>
              <a href="#contact" className="transition-colors hover:text-white">
                Kontak
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Ikuti Kami</h3>
          <div className="mt-4 flex gap-3">
            <a
              href="https://linkedin.com/company/varca-tech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-800 text-slate-300 transition-colors hover:bg-sky-700 hover:text-white"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/varca-tech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-800 text-slate-300 transition-colors hover:bg-sky-700 hover:text-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-slate-800 px-4 pt-6 text-center text-xs sm:px-6">
        © {new Date().getFullYear()} Varca Tech. All rights reserved.
      </div>
    </footer>
  );
}
