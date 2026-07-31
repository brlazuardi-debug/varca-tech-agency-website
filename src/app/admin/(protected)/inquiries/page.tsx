import { desc, eq } from "drizzle-orm";
import { Mail } from "lucide-react";

import { db } from "@/lib/db";
import { inquiries, services } from "@/db/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { InquiryStatusSelect } from "@/components/admin/inquiry-status-select";

export default async function InquiriesPage() {
  const list = await db()
    .select({ inquiry: inquiries, serviceName: services.name })
    .from(inquiries)
    .leftJoin(services, eq(inquiries.serviceId, services.id))
    .orderBy(desc(inquiries.createdAt));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Inquiries</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Kelola semua inquiry dari calon klien.
        </p>
      </div>
      <Card className="shadow-card">
        <CardHeader className="border-b border-border/50 pb-4">
          <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Mail className="h-4 w-4 text-primary" />
            </div>
            Daftar Inquiry
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nama</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Layanan</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Pesan</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tanggal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    Belum ada inquiry.
                  </TableCell>
                </TableRow>
              )}
              {list.map(({ inquiry: i, serviceName }) => (
                <TableRow key={i.id} className="group transition-colors hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">{i.name}</TableCell>
                  <TableCell className="text-muted-foreground">{i.email}</TableCell>
                  <TableCell className="text-muted-foreground">{serviceName || "—"}</TableCell>
                  <TableCell className="max-w-xs truncate text-muted-foreground">{i.message}</TableCell>
                  <TableCell>
                    <InquiryStatusSelect id={i.id} status={i.status} />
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
