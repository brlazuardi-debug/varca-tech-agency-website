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
  active: "bg-green-100 text-green-800",
  published: "bg-green-100 text-green-800",
  new: "bg-sky-100 text-sky-800",
  draft: "bg-yellow-100 text-yellow-800",
  inactive: "bg-slate-100 text-slate-800",
  archived: "bg-slate-100 text-slate-800",
  contacted: "bg-purple-100 text-purple-800",
  closed: "bg-slate-100 text-slate-800",
};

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
    {
      label: "Total Inquiries",
      value: inqCount.value,
      icon: Mail,
      color: "bg-sky-100 text-sky-700",
    },
    {
      label: "Proyek Published",
      value: projCount.value,
      icon: FolderKanban,
      color: "bg-green-100 text-green-700",
    },
    {
      label: "Layanan Aktif",
      value: servCount.value,
      icon: Rocket,
      color: "bg-purple-100 text-purple-700",
    },
    {
      label: "Anggota Tim",
      value: teamCount.value,
      icon: Users,
      color: "bg-amber-100 text-amber-700",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`flex h-11 w-11 items-center justify-center rounded-full ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-900">{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Inquiry Terbaru</CardTitle>
          <Link
            href="/admin/inquiries"
            className="text-sm font-medium text-sky-700 hover:underline"
          >
            Lihat semua
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Layanan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentInquiries.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-slate-400">
                    Belum ada inquiry.
                  </TableCell>
                </TableRow>
              )}
              {recentInquiries.map(({ inquiry: i, serviceName }) => (
                <TableRow key={i.id}>
                  <TableCell className="font-medium text-slate-900">{i.name}</TableCell>
                  <TableCell>{serviceName || "-"}</TableCell>
                  <TableCell>
                    <Badge className={statusStyles[i.status] ?? ""}>{i.status}</Badge>
                  </TableCell>
                  <TableCell className="text-slate-500">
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
