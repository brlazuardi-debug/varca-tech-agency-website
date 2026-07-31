import { desc } from "drizzle-orm";
import { FolderKanban } from "lucide-react";

import { db } from "@/lib/db";
import { projects } from "@/db/schema";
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
import { ProjectDialog } from "@/components/admin/project-dialog";

const statusStyles: Record<string, string> = {
  published: "bg-green-500/10 text-green-600 border border-green-500/20",
  draft: "bg-yellow-500/10 text-yellow-600 border border-yellow-500/20",
  archived: "bg-muted text-muted-foreground",
};

export default async function ProjectsPage() {
  const list = await db().select().from(projects).orderBy(desc(projects.createdAt));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Proyek</h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola proyek portfolio.</p>
        </div>
        <ProjectDialog mode="create" />
      </div>
      <Card className="shadow-card">
        <CardHeader className="border-b border-border/50 pb-4">
          <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <FolderKanban className="h-4 w-4 text-primary" />
            </div>
            Daftar Proyek
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Judul</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Slug</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Featured</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tanggal</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    Belum ada proyek.
                  </TableCell>
                </TableRow>
              )}
              {list.map((p) => (
                <TableRow key={p.id} className="group transition-colors hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">{p.title}</TableCell>
                  <TableCell className="text-muted-foreground">{p.slug}</TableCell>
                  <TableCell>
                    <Badge className={statusStyles[p.status] ?? "bg-muted text-muted-foreground"}>
                      {p.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{p.featured ? "✓" : "–"}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(p.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <ProjectDialog
                      mode="edit"
                      project={{ ...p, status: p.status as "draft" | "published" | "archived" }}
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
