"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Moon,
  Rocket,
  Sun,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { signOut } from "@/app/admin/actions";
import { useTheme } from "@/hooks/use-theme";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
  { href: "/admin/projects", label: "Proyek", icon: FolderKanban },
  { href: "/admin/services", label: "Layanan", icon: Rocket },
  { href: "/admin/team", label: "Tim", icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const darkMode = useTheme();

  const toggleDarkMode = () => {
    const next = !darkMode;
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("varca-theme", next ? "dark" : "light");
  };

  return (
    <aside className="admin-sidebar fixed inset-y-0 left-0 z-40 hidden w-64 flex-col md:flex">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--adm-primary)] to-transparent" />

      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-[var(--adm-border)] px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--adm-primary)] text-sm font-bold text-white shadow-md">
            V
          </span>
          <span className="text-base font-bold text-[var(--adm-t-base)]">
            Varca<span className="text-[var(--adm-primary)]">Tech</span>
          </span>
        </Link>
      </div>

      {/* Theme Toggle */}
      <div className="border-b border-[var(--adm-border)] px-4 py-3">
        <button
          onClick={toggleDarkMode}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--adm-t-muted)] transition-all hover:bg-[var(--adm-bg-hover)] hover:text-[var(--adm-t-base)]"
        >
          {darkMode ? (
            <>
              <Sun className="h-4 w-4 text-amber-400" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="h-4 w-4 text-[var(--adm-primary)]" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 p-3">
        {nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                active
                  ? "bg-[var(--adm-primary-soft)] text-[var(--adm-primary)]"
                  : "text-[var(--adm-t-muted)] hover:bg-[var(--adm-bg-hover)] hover:text-[var(--adm-t-base)]"
              )}
            >
              {/* Active indicator bar */}
              {active && (
                <span className="absolute left-0 h-5 w-0.5 rounded-full bg-[var(--adm-primary)]" />
              )}
              <item.icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  active ? "text-[var(--adm-primary)]" : "text-[var(--adm-t-light)] group-hover:text-[var(--adm-t-muted)]"
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom — logout */}
      <div className="border-t border-[var(--adm-border)] p-3">
        <button
          onClick={() => signOut()}
          className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--adm-t-light)] transition-colors hover:bg-[var(--adm-bg-hover)] hover:text-[var(--adm-t-base)]"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
