"use client";

import { useTransition } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const STATUSES = ["new", "contacted", "closed"] as const;

export function InquiryStatusSelect({ id, status }: { id: number; status: string }) {
  const [pending, startTransition] = useTransition();

  function update(next: string | null) {
    if (!next) return;
    startTransition(async () => {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        toast.error(json?.error ?? "Gagal update status.");
        return;
      }
      toast.success("Status diperbarui.");
      // revalidate table
      window.location.reload();
    });
  }

  return (
    <Select value={status} onValueChange={update} disabled={pending}>
      <SelectTrigger className="h-8 w-32">
        {pending ? <Loader2 className="h-3 w-3 animate-spin" /> : <SelectValue />}
      </SelectTrigger>
      <SelectContent>
        {STATUSES.map((s) => (
          <SelectItem key={s} value={s}>
            {s}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
