import Link from "next/link";
import { Globe, Mail, Code2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-16 border-t border-border/40 text-foreground gradient-mesh noise-grain">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-4 lg:col-span-5">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight text-primary block mb-4 hover:opacity-90 transition-opacity"
            >
              Varca<span className="text-foreground">Tech</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm mb-6 leading-relaxed">
              Kami membangun perangkat lunak enterprise yang tahan lama: fungsional, rapi, dan dirancang untuk dipakai bertahun-tahun.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Website"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                aria-label="Email"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/varca-tech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Code Repository"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
              >
                <Code2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-wider">
                Layanan
              </h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a href="#services" className="hover:text-primary transition-colors link-underline">
                    Arsitektur Sistem
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors link-underline">
                    Desain UI/UX
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors link-underline">
                    Pengolahan Data
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors link-underline">
                    Keamanan Siber
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-wider">
                Perusahaan
              </h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a href="#about" className="hover:text-primary transition-colors link-underline">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-primary transition-colors link-underline">
                    Karier
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-primary transition-colors link-underline">
                    Proyek & Studi Kasus
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-primary transition-colors link-underline">
                    Hubungi Kami
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-wider">
                Legal
              </h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors link-underline">
                    Kebijakan Privasi
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors link-underline">
                    Syarat & Ketentuan
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors link-underline">
                    Kebijakan Cookie
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Varca Tech. Dibuat untuk jangka panjang.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-foreground">Semua Sistem Normal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
