import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Toaster } from "@/components/ui/sonner";
import "@/components/admin/adminator-styles.css";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="admin-shell admin-gradient-bg min-h-screen bg-[var(--adm-bg-body)]">
      <AdminSidebar />
      <div className="pl-0 md:pl-64">
        {/* Header */}
        <header className="admin-glass sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[var(--adm-border)] px-6 backdrop-blur-xl md:left-64 md:w-auto">
          {/* Page title area */}
          <div className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-[var(--adm-primary)]" />
            <span className="text-xs font-medium uppercase tracking-widest text-[var(--adm-t-muted)]">
              Admin Panel
            </span>
          </div>

          {/* User info */}
          <div className="flex items-center gap-3">
            {/* User avatar indicator */}
            <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-[var(--adm-primary-soft)] text-xs font-medium text-[var(--adm-primary)] sm:flex">
              {(session.user.name ?? session.user.email ?? "U").charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-[var(--adm-t-base)]">
              {session.user.name ?? session.user.email}
            </span>
          </div>
        </header>

        <main className="relative z-10 mx-auto max-w-[1400px] p-6 pt-24">{children}</main>
      </div>
      <Toaster position="top-right" richColors />
    </div>
  );
}
