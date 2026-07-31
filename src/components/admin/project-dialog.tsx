"use client";

import { useState, useTransition } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Project = {
  id: number;
  title: string;
  slug: string;
  description: string;
  thumbnail: string | null;
  techStack: string[];
  demoUrl: string | null;
  repoUrl: string | null;
  status: "draft" | "published" | "archived";
  featured: boolean;
  createdAt: Date;
};

const empty = {
  title: "",
  description: "",
  thumbnail: "",
  demoUrl: "",
  repoUrl: "",
  techStack: "",
  status: "draft",
  featured: false,
};

export function ProjectDialog({ mode, project }: { mode: "create" | "edit"; project?: Project }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState(() =>
    mode === "edit" && project
      ? {
          title: project.title,
          description: project.description,
          thumbnail: project.thumbnail ?? "",
          demoUrl: project.demoUrl ?? "",
          repoUrl: project.repoUrl ?? "",
          techStack: project.techStack.join(", "),
          status: project.status,
          featured: project.featured,
        }
      : empty
  );

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const payload = {
        ...form,
        techStack: form.techStack
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        featured: Boolean(form.featured),
      };
      const res = await fetch(
        mode === "create" ? "/api/projects" : `/api/projects/${project?.id}`,
        {
          method: mode === "create" ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        toast.error(json?.error ?? "Gagal menyimpan.");
        return;
      }
      toast.success(mode === "create" ? "Proyek dibuat." : "Proyek diperbarui.");
      setOpen(false);
      window.location.reload();
    });
  }

  function remove() {
    if (!project) return;
    startTransition(async () => {
      const res = await fetch(`/api/projects/${project.id}`, { method: "DELETE" });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        toast.error(json?.error ?? "Gagal menghapus.");
        return;
      }
      toast.success("Proyek diarsipkan.");
      setOpen(false);
      window.location.reload();
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          mode === "create" ? (
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Tambah Proyek
            </Button>
          ) : (
            <Button variant="ghost" size="sm">
              <Pencil className="mr-1 h-3 w-3" /> Edit
            </Button>
          )
        }
      />
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "Tambah Proyek" : "Edit Proyek"}</DialogTitle>
          <DialogDescription>Isi detail proyek di bawah.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Judul</Label>
            <Input
              id="title"
              required
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Deskripsi</Label>
            <Textarea
              id="description"
              required
              minLength={10}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="thumbnail">Thumbnail URL</Label>
            <Input
              id="thumbnail"
              value={form.thumbnail}
              onChange={(e) => set("thumbnail", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="demoUrl">Demo URL</Label>
              <Input
                id="demoUrl"
                value={form.demoUrl}
                onChange={(e) => set("demoUrl", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="repoUrl">Repo URL</Label>
              <Input
                id="repoUrl"
                value={form.repoUrl}
                onChange={(e) => set("repoUrl", e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="techStack">Tech Stack (pisahkan koma)</Label>
            <Input
              id="techStack"
              value={form.techStack}
              onChange={(e) => set("techStack", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) => set("status", v as typeof form.status)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => set("featured", e.target.checked)}
                  className="h-4 w-4"
                />
                Featured
              </label>
            </div>
          </div>
          <DialogFooter className="gap-2">
            {mode === "edit" && (
              <Button type="button" variant="destructive" onClick={remove} disabled={pending}>
                {pending ? (
                  <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="mr-1 h-4 w-4" />
                )}
                Hapus
              </Button>
            )}
            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="mr-1 h-4 w-4 animate-spin" />}
              {mode === "create" ? "Simpan" : "Update"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
