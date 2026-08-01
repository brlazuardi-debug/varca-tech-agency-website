import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Toaster } from "@/components/ui/sonner";
import "@/components/admin/adminator-styles.css";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-muted/40">
      <AdminSidebar />
      <div className="pl-0 md:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur-sm shadow-soft md:left-64 md:w-auto">
          {/* Page title area */}
          <div className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-primary/60" />
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Admin Panel
            </span>
          </div>

          {/* User info */}
          <div className="flex items-center gap-3">
            {/* User avatar indicator */}
            <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary sm:flex">
              {(session.user.name ?? session.user.email ?? "U").charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-foreground">
              {session.user.name ?? session.user.email}
            </span>
          </div>
        </header>

        <main className="mx-auto max-w-[1400px] p-6 pt-24">{children}</main>
      </div>
      <Toaster position="top-right" richColors />
    </div>
  );
}
