import { redirect } from "next/navigation";
import { AuthError } from "next-auth";

import { signIn } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

async function login(formData: FormData) {
  "use server";

  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin",
    });
  } catch (error) {
    if (error instanceof AuthError) return redirect("/admin/login?error=CredentialsSignin");
    throw error;
  }
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return searchParams.then(({ error }) => (
    <main className="flex min-h-screen items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login Admin Varca</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={login} className="space-y-4">
            <label className="block space-y-1">
              <span className="text-sm font-medium">Email</span>
              <Input name="email" type="email" required />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Password</span>
              <Input name="password" type="password" required />
            </label>
            {error ? <p className="text-sm text-destructive">Email atau password salah.</p> : null}
            <Button className="w-full" type="submit">
              Masuk
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  ));
}
