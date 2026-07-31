import { count, desc, eq } from "drizzle-orm";
import { FolderKanban, Mail, Rocket, Users } from "lucide-react";

import { db } from "@/lib/db";
import { inquiries, projects, services, teamMembers } from "@/db/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const statColors = [
  "bg-primary/10 text-primary border border-primary/20",
  "bg-green-500/10 text-green-600 border border-green-500/20",
  "bg-purple-500/10 text-purple-600 border border-purple-500/20",
  "bg-amber-500/10 text-amber-600 border border-amber-500/20",
];

export default async function DashboardPage() {
  const [[inqCount], [projCount], [servCount], [teamCount], recentInquiries] = await Promise.all([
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
  ]);

  const stats = [
    { label: "Total Inquiries", value: inqCount.value, icon: Mail },
    { label: "Proyek Published", value: projCount.value, icon: FolderKanban },
    { label: "Layanan Aktif", value: servCount.value, icon: Rocket },
    { label: "Anggota Tim", value: teamCount.value, icon: Users },
  ];

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Ringkasan aktivitas platform Varca Tech.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${statColors[i]}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent inquiries */}
      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-4">
          <CardTitle className="text-base font-semibold text-foreground">Inquiry Terbaru</CardTitle>
          <Link href="/admin/inquiries" className="text-sm font-medium text-primary hover:underline">
            Lihat semua →
          </Link>
        </CardHeader>
        <CardContent className="pt-5">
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
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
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
                    {new Date(i.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
