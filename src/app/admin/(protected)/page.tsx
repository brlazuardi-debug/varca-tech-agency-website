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
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import {
  AdminDoughnutChart,
  AdminLineChart,
} from "@/components/admin/admin-charts";

const statusStyles: Record<string, string> = {
  active: "bg-green-500/10 text-green-600 border border-green-500/20",
  published: "bg-green-500/10 text-green-600 border border-green-500/20",
  new: "bg-primary/10 text-primary border border-primary/20",
  draft: "bg-yellow-500/10 text-yellow-600 border border-yellow-500/20",
  inactive: "bg-muted text-muted-foreground",
  archived: "bg-muted text-muted-foreground",
  contacted: "bg-purple-500/10 text-purple-600 border border-purple-500/20",
  closed: "bg-muted text-muted-foreground",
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
      tone: "danger",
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
    <div className="admin-shell">
      {/* HERO — Adminator style */}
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
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground shadow-soft transition-colors hover:bg-muted"
          >
            <Mail className="h-4 w-4" />
            Inquiries
          </Link>
          <Link
            href="/admin/projects"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary-hover"
          >
            <FolderKanban className="h-4 w-4" />
            Kelola Proyek
          </Link>
        </div>
      </section>

      {/* KPI GRID — Adminator style */}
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

      {/* CHARTS — Adminator style */}
      <section className="admin-chart-grid">
        <div className="admin-card">
          <div className="admin-card-title">Inquiry Minggu Ini</div>
          <div className="admin-chart-wrap">
            {hasWeekly ? (
              <AdminLineChart labels={lineLabels} values={lineValues} />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                  <CalendarDays className="h-5 w-5 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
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
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  Belum ada data status
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* RECENT INQUIRIES */}
      <div className="admin-card admin-table-card">
        <div className="flex items-center justify-between px-5 pb-3 pt-4">
          <div className="admin-card-title !mb-0">Inquiry Terbaru</div>
          <Link
            href="/admin/inquiries"
            className="text-sm font-medium text-primary hover:underline"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="admin-table-scroll">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nama</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Layanan</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tanggal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentInquiries.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-8 text-center text-muted-foreground">
                    Belum ada inquiry.
                  </TableCell>
                </TableRow>
              )}
              {recentInquiries.map(({ inquiry: i, serviceName }) => (
                <TableRow key={i.id} className="group transition-colors hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">{i.name}</TableCell>
                  <TableCell className="text-muted-foreground">{serviceName || "—"}</TableCell>
                  <TableCell>
                    <Badge className={statusStyles[i.status] ?? "bg-muted text-muted-foreground"}>
                      {i.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {new Date(i.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
