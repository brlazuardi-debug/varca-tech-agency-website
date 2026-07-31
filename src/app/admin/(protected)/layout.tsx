import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Toaster } from "@/components/ui/sonner";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminSidebar />
      <div className="pl-0 md:pl-64">
        <header className="fixed right-0 top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white px-6 md:left-64 md:w-auto">
          <div />
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700">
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
