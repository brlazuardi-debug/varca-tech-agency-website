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
      <h1 className="text-2xl font-semibold text-slate-900">Inquiries</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Mail className="h-5 w-5 text-slate-400" /> Daftar Inquiry
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Layanan</TableHead>
                <TableHead>Pesan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-slate-400">
                    Belum ada inquiry.
                  </TableCell>
                </TableRow>
              )}
              {list.map(({ inquiry: i, serviceName }) => (
                <TableRow key={i.id}>
                  <TableCell className="font-medium text-slate-900">{i.name}</TableCell>
                  <TableCell className="text-slate-600">{i.email}</TableCell>
                  <TableCell>{serviceName || "-"}</TableCell>
                  <TableCell className="max-w-xs truncate text-slate-600">{i.message}</TableCell>
                  <TableCell>
                    <InquiryStatusSelect id={i.id} status={i.status} />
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
