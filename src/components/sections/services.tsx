import { asc, eq } from "drizzle-orm";
import { Check, Layers, Layout, Monitor, Palette, Server, Smartphone, Wrench } from "lucide-react";

import { db } from "@/lib/db";
import { services } from "@/db/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  web: Monitor,
  mobile: Smartphone,
  uiux: Layers,
  backend: Server,
  branding: Palette,
  maintenance: Wrench,
};

function formatIDR(n: string | null): string | null {
  if (!n) return null;
  const num = Number(n);
  if (Number.isNaN(num)) return null;
  return "Rp " + num.toLocaleString("id-ID");
}

export async function Services() {
  const list = await db()
    .select()
    .from(services)
    .where(eq(services.status, "active"))
    .orderBy(asc(services.displayOrder));

  return (
    <section id="services" className="scroll-mt-20 bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Layanan Kami
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Dari web hingga aplikasi mobile — satu tim untuk seluruh kebutuhan digital Anda.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => {
            const Icon = ICONS[s.slug.split("-")[0]] ?? Layout;
            return (
              <Card
                key={s.id}
                className="transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky-50">
                    <Icon className="h-6 w-6 text-sky-700" />
                  </div>
                  <CardTitle className="mt-4 text-xl font-semibold text-slate-900">
                    {s.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{s.description}</p>
                  <ul className="mt-4 space-y-2">
                    {s.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  {formatIDR(s.priceStarting) && (
                    <p className="mt-4 text-sm font-medium text-slate-500">
                      Mulai dari{" "}
                      <span className="font-semibold text-slate-900">
                        {formatIDR(s.priceStarting)}
                      </span>
                    </p>
                  )}
                  <Button variant="outline" className="mt-6 w-full" render={<a href="#contact" />}>
                    Konsultasi Gratis
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
