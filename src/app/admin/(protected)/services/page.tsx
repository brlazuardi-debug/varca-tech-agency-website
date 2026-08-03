import { asc } from "drizzle-orm";
import { Rocket } from "lucide-react";

import { db } from "@/lib/db";
import { services } from "@/db/schema";
import { ServiceDialog } from "@/components/admin/service-dialog";

const statusStyles: Record<string, string> = {
  active: "admin-badge-success",
  inactive: "admin-badge-danger",
  archived: "admin-badge-default",
};

export default async function ServicesPage() {
  const list = await db().select().from(services).orderBy(asc(services.displayOrder));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--adm-t-base)]">Layanan</h1>
          <p className="mt-1 text-sm text-[var(--adm-t-muted)]">
            Kelola layanan yang ditawarkan.
          </p>
        </div>
        <ServiceDialog mode="create" />
      </div>

      <div className="grid gap-4">
        {list.length === 0 && (
          <div className="admin-glass rounded-xl p-8 text-center text-[var(--adm-t-muted)]">
            Belum ada layanan.
          </div>
        )}
        {list.map((s) => (
          <div
            key={s.id}
            className="admin-glass rounded-xl p-6 transition-all hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--adm-primary-soft)] text-[var(--adm-primary)]">
                  <Rocket className="h-6 w-6" />
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-[var(--adm-t-base)]">{s.name}</h3>
                    <span className={cn("admin-badge", statusStyles[s.status] ?? "admin-badge-default")}>
                      {s.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--adm-t-muted)] max-w-2xl">
                    {s.description}
                  </p>

                  {/* Features */}
                  {s.features && s.features.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {s.features.slice(0, 4).map((feature) => (
                        <span
                          key={feature}
                          className="admin-badge admin-badge-info text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                      {s.features.length > 4 && (
                        <span className="admin-badge admin-badge-default text-xs">
                          +{s.features.length - 4}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Meta */}
                  <div className="flex items-center gap-4 mt-3 text-xs text-[var(--adm-t-light)]">
                    <span>Urutan: {s.displayOrder}</span>
                    {s.priceStarting && (
                      <span>
                        Mulai: {s.priceCurrency} {s.priceStarting}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <ServiceDialog
                mode="edit"
                service={{ ...s, status: s.status as "active" | "inactive" | "archived" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Helper for cn
function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
