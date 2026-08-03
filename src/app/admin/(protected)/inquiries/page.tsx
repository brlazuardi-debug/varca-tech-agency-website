import { desc, eq } from "drizzle-orm";
import { Mail } from "lucide-react";

import { db } from "@/lib/db";
import { inquiries, services } from "@/db/schema";
import { InquiryStatusSelect } from "@/components/admin/inquiry-status-select";

const statusStyles: Record<string, string> = {
  new: "admin-badge-info",
  contacted: "admin-badge-purple",
  closed: "admin-badge-default",
};

export default async function InquiriesPage() {
  const list = await db()
    .select({ inquiry: inquiries, serviceName: services.name })
    .from(inquiries)
    .leftJoin(services, eq(inquiries.serviceId, services.id))
    .orderBy(desc(inquiries.createdAt));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--adm-t-base)]">Inquiries</h1>
        <p className="mt-1 text-sm text-[var(--adm-t-muted)]">
          Kelola semua inquiry dari calon klien.
        </p>
      </div>

      <div className="grid gap-4">
        {list.length === 0 && (
          <div className="admin-glass rounded-xl p-8 text-center text-[var(--adm-t-muted)]">
            Belum ada inquiry.
          </div>
        )}
        {list.map(({ inquiry: i, serviceName }) => (
          <div
            key={i.id}
            className="admin-glass rounded-xl p-6 transition-all hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              {/* Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--adm-primary-soft)] text-[var(--adm-primary)]">
                <Mail className="h-6 w-6" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-bold text-[var(--adm-t-base)]">{i.name}</h3>
                  <span className="text-sm text-[var(--adm-t-muted)]">{i.email}</span>
                  {i.company && (
                    <span className="text-sm text-[var(--adm-t-light)]">• {i.company}</span>
                  )}
                </div>

                {/* Service & Budget */}
                <div className="flex items-center gap-4 mt-2 text-sm">
                  {serviceName && (
                    <span className="admin-badge admin-badge-info">
                      {serviceName}
                    </span>
                  )}
                  {i.budgetRange && (
                    <span className="text-[var(--adm-t-muted)]">
                      Budget: {i.budgetRange}
                    </span>
                  )}
                </div>

                {/* Message */}
                <p className="mt-3 text-sm text-[var(--adm-t-muted)] line-clamp-3">
                  {i.message}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 mt-3 text-xs text-[var(--adm-t-light)]">
                  <span>
                    {new Date(i.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  <span>Source: {i.source}</span>
                </div>
              </div>

              {/* Status */}
              <div className="shrink-0">
                <InquiryStatusSelect id={i.id} status={i.status} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
