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
              Architecting the future of enterprise software. We blend high-density utility with modern aesthetics for systems built to last.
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
                Solutions
              </h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a href="#services" className="hover:text-primary transition-colors link-underline">
                    Enterprise Arch
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors link-underline">
                    Fluid UI/UX
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors link-underline">
                    Data Pipelines
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors link-underline">
                    Cybersecurity
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a href="#about" className="hover:text-primary transition-colors link-underline">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-primary transition-colors link-underline">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-primary transition-colors link-underline">
                    Work & Case Studies
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-primary transition-colors link-underline">
                    Contact Us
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
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors link-underline">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors link-underline">
                    Cookies Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Varca Tech. Built for the future.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-foreground">All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
