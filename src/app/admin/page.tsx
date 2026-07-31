import { redirect } from "next/navigation";

import { auth, signOut } from "@/lib/auth";
import { Button } from "@/components/ui/button";

async function logout() {
  "use server";
  await signOut({ redirectTo: "/" });
}

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 p-6">
      <header className="flex items-center justify-between border-b pb-4">
        <div>
          <p className="text-sm text-muted-foreground">Admin</p>
          <h1 className="text-2xl font-semibold">Dashboard Varca</h1>
        </div>
        <form action={logout}>
          <Button variant="outline" type="submit">Keluar</Button>
        </form>
      </header>
      <section className="rounded-xl border p-6">
        <p>Selamat datang, {session.user.name ?? session.user.email}.</p>
      </section>
    </main>
  );
}
