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
  active: "bg-green-500/10 text-green-600 border border-green-500/20",
  inactive: "bg-muted text-muted-foreground",
  archived: "bg-muted text-muted-foreground",
};

export default async function ServicesPage() {
  const list = await db().select().from(services).orderBy(asc(services.displayOrder));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Layanan</h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola layanan yang ditawarkan.</p>
        </div>
        <ServiceDialog mode="create" />
      </div>
      <Card className="shadow-card">
        <CardHeader className="border-b border-border/50 pb-4">
          <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Rocket className="h-4 w-4 text-primary" />
            </div>
            Daftar Layanan
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nama</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Slug</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Harga</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Urutan</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    Belum ada layanan.
                  </TableCell>
                </TableRow>
              )}
              {list.map((s) => (
                <TableRow key={s.id} className="group transition-colors hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">{s.name}</TableCell>
                  <TableCell className="text-muted-foreground">{s.slug}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {s.priceStarting ? `${s.priceCurrency} ${s.priceStarting}` : "—"}
                  </TableCell>
                  <TableCell>
                    <Badge className={statusStyles[s.status] ?? "bg-muted text-muted-foreground"}>
                      {s.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{s.displayOrder}</TableCell>
                  <TableCell className="text-right">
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
