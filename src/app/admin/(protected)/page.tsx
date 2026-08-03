import { count, desc, eq, sql } from "drizzle-orm";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  FolderKanban,
  Mail,
  Minus,
  Rocket,
  Users,
} from "lucide-react";

import { db } from "@/lib/db";
import { inquiries, projects, services, teamMembers } from "@/db/schema";
import {
  AdminDoughnutChart,
  AdminLineChart,
} from "@/components/admin/admin-charts";
import Link from "next/link";

const statusStyles: Record<string, string> = {
  active: "admin-badge-success",
  published: "admin-badge-success",
  new: "admin-badge-info",
  draft: "admin-badge-warning",
  inactive: "admin-badge-default",
  archived: "admin-badge-default",
  contacted: "admin-badge-purple",
  closed: "admin-badge-default",
};

export default async function DashboardPage() {
  const [inqCountRow, projCountRow, servCountRow, teamCountRow, recentInquiries, statusBreakdown, weekly] =
    await Promise.all([
      db().select({ value: count() }).from(inquiries),
      db().select({ value: count() }).from(projects).where(eq(projects.status, "published")),
      db().select({ value: count() }).from(services).where(eq(services.status, "active")),
      db().select({ value: count() }).from(teamMembers),
      db()
        .select({ inquiry: inquiries, serviceName: services.name })
        .from(inquiries)
        .leftJoin(services, eq(inquiries.serviceId, services.id))
        .orderBy(desc(inquiries.createdAt))
        .limit(5),
      db()
        .select({
          status: inquiries.status,
          value: count(),
        })
        .from(inquiries)
        .groupBy(inquiries.status),
      db()
        .select({
          day: sql<string>`to_char(date_trunc('day', ${inquiries.createdAt}), 'Dy')`,
          value: count(),
        })
        .from(inquiries)
        .where(
          sql`${inquiries.createdAt} >= date_trunc('week', now())`
        )
        .groupBy(sql`date_trunc('day', ${inquiries.createdAt})`),
    ]);

  const totalInquiries = inqCountRow[0]?.value ?? 0;
  const totalProjects = projCountRow[0]?.value ?? 0;
  const totalServices = servCountRow[0]?.value ?? 0;
  const totalTeam = teamCountRow[0]?.value ?? 0;

  const dateFmt = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const kpis = [
    {
      label: "Total Inquiries",
      value: totalInquiries.toLocaleString("id-ID"),
      icon: Mail,
      tone: "success",
      pill: { text: `${totalInquiries > 0 ? "+" : ""}${totalInquiries}`, dir: "up" },
      compare: "sepanjang waktu",
    },
    {
      label: "Proyek Published",
      value: totalProjects.toLocaleString("id-ID"),
      icon: FolderKanban,
      tone: "primary",
      pill: { text: "live", dir: "info" },
      compare: "di portfolio",
    },
    {
      label: "Layanan Aktif",
      value: totalServices.toLocaleString("id-ID"),
      icon: Rocket,
      tone: "purple",
      pill: { text: "active", dir: "flat" },
      compare: "di landing page",
    },
    {
      label: "Anggota Tim",
      value: totalTeam.toLocaleString("id-ID"),
      icon: Users,
      tone: "info",
      pill: { text: "aktif", dir: "flat" },
      compare: "di halaman team",
    },
  ];

  const statusLabels: Record<string, string> = {
    new: "Baru",
    contacted: "Dihubungi",
    closed: "Ditutup",
  };
  const donut = statusBreakdown.map((r) => ({
    label: statusLabels[r.status] ?? r.status,
    value: r.value,
  }));

  const dayOrder = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const weeklyMap = new Map(weekly.map((r) => [r.day, r.value]));
  const lineLabels = dayOrder;
  const lineValues = dayOrder.map((d) => weeklyMap.get(d) ?? 0);
  const hasWeekly = lineValues.some((v) => v > 0);
  const hasStatus = donut.some((d) => d.value > 0);

  return (
    <div>
      {/* HERO */}
      <section className="admin-hero">
        <div>
          <span className="admin-eyebrow">{dateFmt.format(new Date())}</span>
          <h1 className="admin-hero-title">
            Welcome back, <span className="accent">Admin</span>
          </h1>
          <p className="admin-hero-sub">
            {totalInquiries} inquiry total, {totalProjects} proyek published,{" "}
            {totalServices} layanan aktif. Pantau aktivitas platform Varca Tech di sini.
          </p>
        </div>
        <div className="admin-hero-actions">
          <Link
            href="/admin/inquiries"
            className="admin-btn admin-btn-secondary"
          >
            <Mail className="h-4 w-4" />
            Inquiries
          </Link>
          <Link
            href="/admin/projects"
            className="admin-btn admin-btn-primary"
          >
            <FolderKanban className="h-4 w-4" />
            Kelola Proyek
          </Link>
        </div>
      </section>

      {/* KPI GRID */}
      <section className="admin-kpi-grid" aria-label="Metrik utama">
        {kpis.map((k) => (
          <article key={k.label} className="admin-kpi-card">
            <div className="admin-kpi-top">
              <div className="admin-kpi-identity">
                <div className={`admin-kpi-icon ${k.tone}`}>
                  <k.icon />
                </div>
                <div className="admin-kpi-label">{k.label}</div>
              </div>
              <span className={`admin-kpi-pill ${k.pill.dir}`}>
                {k.pill.dir === "up" ? (
                  <ArrowUpRight />
                ) : k.pill.dir === "down" ? (
                  <ArrowDownRight />
                ) : (
                  <Minus />
                )}
                {k.pill.text}
              </span>
            </div>
            <div className="admin-kpi-value">{k.value}</div>
            <div className="admin-kpi-compare">
              <span>{k.compare}</span>
            </div>
          </article>
        ))}
      </section>

      {/* CHARTS */}
      <section className="admin-chart-grid">
        <div className="admin-card">
          <div className="admin-card-title">Inquiry Minggu Ini</div>
          <div className="admin-chart-wrap">
            {hasWeekly ? (
              <AdminLineChart labels={lineLabels} values={lineValues} />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--adm-bg-muted)]">
                  <CalendarDays className="h-5 w-5 text-[var(--adm-t-muted)]" />
                </div>
                <p className="text-sm font-medium text-[var(--adm-t-muted)]">
                  Belum ada inquiry minggu ini
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="admin-card">
          <div className="admin-card-title">Status Inquiry</div>
          <div className="admin-chart-wrap">
            {hasStatus ? (
              <AdminDoughnutChart
                labels={donut.map((d) => d.label)}
                values={donut.map((d) => d.value)}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--adm-bg-muted)]">
                  <Mail className="h-5 w-5 text-[var(--adm-t-muted)]" />
                </div>
                <p className="text-sm font-medium text-[var(--adm-t-muted)]">
                  Belum ada data status
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* RECENT INQUIRIES */}
      <div className="admin-card">
        <div className="flex items-center justify-between mb-4">
          <div className="admin-card-title !mb-0">Inquiry Terbaru</div>
          <Link
            href="/admin/inquiries"
            className="text-sm font-medium text-[var(--adm-primary)] hover:underline"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="space-y-3">
          {recentInquiries.length === 0 && (
            <div className="py-8 text-center text-[var(--adm-t-muted)]">
              Belum ada inquiry.
            </div>
          )}
          {recentInquiries.map(({ inquiry: i, serviceName }) => (
            <div
              key={i.id}
              className="flex items-center justify-between p-4 rounded-xl bg-[var(--adm-bg-muted)]/50 hover:bg-[var(--adm-bg-muted)] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--adm-primary-soft)] text-[var(--adm-primary)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium text-[var(--adm-t-base)]">{i.name}</div>
                  <div className="text-sm text-[var(--adm-t-muted)]">
                    {serviceName || "Tanpa layanan"} • {i.email}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={cn("admin-badge", statusStyles[i.status] ?? "admin-badge-default")}>
                  {i.status}
                </span>
                <span className="text-xs text-[var(--adm-t-light)]">
                  {new Date(i.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
