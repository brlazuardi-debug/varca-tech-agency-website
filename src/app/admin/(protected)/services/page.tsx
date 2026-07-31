import { asc } from "drizzle-orm";
import { Rocket } from "lucide-react";

import { db } from "@/lib/db";
import { services } from "@/db/schema";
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
import { ServiceDialog } from "@/components/admin/service-dialog";

const statusStyles: Record<string, string> = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-slate-100 text-slate-800",
  archived: "bg-slate-100 text-slate-800",
};

export default async function ServicesPage() {
  const list = await db().select().from(services).orderBy(asc(services.displayOrder));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-900">Layanan</h1>
        <ServiceDialog mode="create" />
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Rocket className="h-5 w-5 text-slate-400" /> Daftar Layanan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Harga</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Urutan</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-slate-400">
                    Belum ada layanan.
                  </TableCell>
                </TableRow>
              )}
              {list.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium text-slate-900">{s.name}</TableCell>
                  <TableCell className="text-slate-500">{s.slug}</TableCell>
                  <TableCell className="text-slate-600">
                    {s.priceStarting ? `${s.priceCurrency} ${s.priceStarting}` : "-"}
                  </TableCell>
                  <TableCell>
                    <Badge className={statusStyles[s.status] ?? ""}>{s.status}</Badge>
                  </TableCell>
                  <TableCell className="text-slate-500">{s.displayOrder}</TableCell>
                  <TableCell>
                    <ServiceDialog
                      mode="edit"
                      service={{ ...s, status: s.status as "active" | "inactive" | "archived" }}
                    />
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
