"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FolderKanban, LayoutDashboard, LogOut, Mail, Rocket } from "lucide-react";

import { cn } from "@/lib/utils";
import { signOut } from "@/app/admin/actions";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
  { href: "/admin/projects", label: "Proyek", icon: FolderKanban },
  { href: "/admin/services", label: "Layanan", icon: Rocket },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-foreground md:flex dark:bg-[#141b2d] dark:border-r dark:border-white/8">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      {/* Logo */}
      <div className="flex h-16 items-center border-b border-white/8 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-soft">
            V
          </span>
          <span className="text-base font-bold text-white">
            Varca<span className="text-primary dark:text-primary">Tech</span>
          </span>
        </Link>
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
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                active
                  ? "bg-primary/15 text-primary"
                  : "text-white/50 hover:bg-white/5 hover:text-white/80"
              )}
            >
              {/* Active indicator bar */}
              {active && (
                <span className="absolute left-0 h-5 w-0.5 rounded-full bg-primary" />
              )}
              <item.icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  active ? "text-primary" : "text-white/30 group-hover:text-white/50"
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom — logout */}
      <div className="border-t border-white/8 p-3">
        <button
          onClick={() => signOut()}
          className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/40 transition-colors hover:bg-white/5 hover:text-white/70"
        >
          <LogOut className="h-4 w-4 shrink-0 text-white/30 group-hover:text-white/50" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
