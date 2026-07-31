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

type Service = {
  id: number;
  name: string;
  slug: string;
  description: string;
  features: string[];
  priceStarting: string | null;
  priceCurrency: string;
  status: "active" | "inactive" | "archived";
  displayOrder: number;
};

export function ServiceDialog({ mode, service }: { mode: "create" | "edit"; service?: Service }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState(() =>
    mode === "edit" && service
      ? {
          name: service.name,
          description: service.description,
          features: service.features.join(", "),
          priceStarting: service.priceStarting ?? "",
          priceCurrency: service.priceCurrency,
          status: service.status,
          displayOrder: String(service.displayOrder),
        }
      : {
          name: "",
          description: "",
          features: "",
          priceStarting: "",
          priceCurrency: "IDR",
          status: "active",
          displayOrder: "0",
        }
  );

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const payload = {
        ...form,
        features: form.features
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        priceStarting: form.priceStarting || null,
      };
      const res = await fetch(
        mode === "create" ? "/api/services" : `/api/services/${service?.id}`,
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
      toast.success(mode === "create" ? "Layanan dibuat." : "Layanan diperbarui.");
      setOpen(false);
      window.location.reload();
    });
  }

  function remove() {
    if (!service) return;
    startTransition(async () => {
      const res = await fetch(`/api/services/${service.id}`, { method: "DELETE" });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        toast.error(json?.error ?? "Gagal menghapus.");
        return;
      }
      toast.success("Layanan diarsipkan.");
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
              <Plus className="mr-2 h-4 w-4" /> Tambah Layanan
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
          <DialogTitle>{mode === "create" ? "Tambah Layanan" : "Edit Layanan"}</DialogTitle>
          <DialogDescription>Isi detail layanan di bawah.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama</Label>
            <Input
              id="name"
              required
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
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
            <Label htmlFor="features">Fitur (pisahkan koma)</Label>
            <Input
              id="features"
              value={form.features}
              onChange={(e) => set("features", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="priceStarting">Harga Mulai</Label>
              <Input
                id="priceStarting"
                value={form.priceStarting}
                onChange={(e) => set("priceStarting", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priceCurrency">Mata Uang</Label>
              <Input
                id="priceCurrency"
                maxLength={10}
                value={form.priceCurrency}
                onChange={(e) => set("priceCurrency", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="displayOrder">Urutan</Label>
              <Input
                id="displayOrder"
                inputMode="numeric"
                value={form.displayOrder}
                onChange={(e) => set("displayOrder", e.target.value)}
              />
            </div>
          </div>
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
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
