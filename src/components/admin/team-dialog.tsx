"use client";

import { useState, useTransition } from "react";
import { Loader2, Pencil, Plus, Trash2, Image as ImageIcon } from "lucide-react";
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

type TeamMember = {
  id: number;
  name: string;
  role: string;
  bio: string | null;
  photoUrl: string | null;
  skills: string[];
  linkedin: string | null;
  github: string | null;
  displayOrder: number;
  isActive: boolean;
};

const empty = {
  name: "",
  role: "",
  bio: "",
  photoUrl: "",
  skills: "",
  linkedin: "",
  github: "",
  displayOrder: 0,
  isActive: true,
};

export function TeamDialog({ mode, member }: { mode: "create" | "edit"; member?: TeamMember }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState(() =>
    mode === "edit" && member
      ? {
          name: member.name,
          role: member.role,
          bio: member.bio ?? "",
          photoUrl: member.photoUrl ?? "",
          skills: member.skills.join(", "),
          linkedin: member.linkedin ?? "",
          github: member.github ?? "",
          displayOrder: member.displayOrder,
          isActive: member.isActive,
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
        bio: form.bio || null,
        photoUrl: form.photoUrl || null,
        linkedin: form.linkedin || null,
        github: form.github || null,
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await fetch(
        mode === "create" ? "/api/team-members" : `/api/team-members/${member?.id}`,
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
      toast.success(mode === "create" ? "Anggota tim ditambahkan." : "Anggota tim diperbarui.");
      setOpen(false);
      window.location.reload();
    });
  }

  function remove() {
    if (!member) return;
    startTransition(async () => {
      const res = await fetch(`/api/team-members/${member.id}`, { method: "DELETE" });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        toast.error(json?.error ?? "Gagal menghapus.");
        return;
      }
      toast.success("Anggota tim dihapus.");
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
              <Plus className="mr-2 h-4 w-4" /> Tambah Anggota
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
          <DialogTitle>
            {mode === "create" ? "Tambah Anggota Tim" : "Edit Anggota Tim"}
          </DialogTitle>
          <DialogDescription>Kelola profil anggota tim.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          {/* Photo Preview */}
          {form.photoUrl && (
            <div className="relative mx-auto w-24 h-24 rounded-full overflow-hidden border-2 border-[var(--adm-border)]">
              <img
                src={form.photoUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="name">Nama Lengkap</Label>
            <Input
              id="name"
              required
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="John Doe"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Jabatan / Role</Label>
            <Input
              id="role"
              required
              value={form.role}
              onChange={(e) => set("role", e.target.value)}
              placeholder="Frontend Developer"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="photoUrl">URL Foto Profil</Label>
            <Input
              id="photoUrl"
              value={form.photoUrl}
              onChange={(e) => set("photoUrl", e.target.value)}
              placeholder="https://example.com/photo.jpg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio / Deskripsi</Label>
            <Textarea
              id="bio"
              value={form.bio}
              onChange={(e) => set("bio", e.target.value)}
              placeholder="Deskripsi singkat tentang anggota tim..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">
              Tech Stack / Skills (pisahkan dengan koma)
            </Label>
            <Input
              id="skills"
              value={form.skills}
              onChange={(e) => set("skills", e.target.value)}
              placeholder="React, TypeScript, Node.js"
            />
            {form.skills && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.skills
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((skill) => (
                    <span
                      key={skill}
                      className="admin-badge admin-badge-info"
                    >
                      {skill}
                    </span>
                  ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="linkedin">LinkedIn URL</Label>
              <Input
                id="linkedin"
                value={form.linkedin}
                onChange={(e) => set("linkedin", e.target.value)}
                placeholder="https://linkedin.com/in/..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="github">GitHub URL</Label>
              <Input
                id="github"
                value={form.github}
                onChange={(e) => set("github", e.target.value)}
                placeholder="https://github.com/..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="displayOrder">Urutan Tampil</Label>
              <Input
                id="displayOrder"
                type="number"
                min={0}
                value={form.displayOrder}
                onChange={(e) => set("displayOrder", parseInt(e.target.value) || 0)}
              />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2 text-sm text-[var(--adm-t-muted)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => set("isActive", e.target.checked)}
                  className="h-4 w-4 rounded border-[var(--adm-border)]"
                />
                Aktif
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
