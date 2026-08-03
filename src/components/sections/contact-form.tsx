"use client";

import { useState } from "react";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { GithubIcon, LinkedinIcon } from "@/components/layout/social-icons";

const BUDGETS = ["< Rp 25 jt", "Rp 25 - 50 jt", "Rp 50 - 100 jt", "> Rp 100 jt"];

type FormState = {
  name: string;
  email: string;
  company: string;
  serviceId: string;
  budgetRange: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  company: "",
  serviceId: "",
  budgetRange: "",
  message: "",
};

export function ContactForm({ services }: { services: { id: number; name: string }[] }) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function set<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  }

  // ✅ VALIDATION LOGIC — DO NOT MODIFY
  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) e.name = "Nama minimal 2 karakter.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Format email tidak valid.";
    if (form.message.trim().length < 10) e.message = "Pesan minimal 10 karakter.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  // ✅ SUBMIT LOGIC — DO NOT MODIFY
  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          serviceId: form.serviceId ? Number(form.serviceId) : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Terjadi kesalahan. Silakan coba lagi.");
        return;
      }
      setStatus("success");
      setForm(INITIAL);
    } catch {
      setStatus("error");
      setErrorMsg("Gagal terhubung ke server. Periksa koneksi Anda lalu coba lagi.");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground shadow-sm transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50";
  const errCls = (k: keyof FormState) =>
    errors[k] ? "border-destructive focus:border-destructive focus:ring-destructive/20" : "";

  return (
    <div className="grid gap-12 lg:grid-cols-2 items-start">
      {/* Left: Form */}
      <form onSubmit={onSubmit} noValidate className="space-y-5 glass-panel p-8 md:p-10 rounded-2xl">
        <div>
          <Label htmlFor="name" className="mb-2 block text-sm font-semibold text-foreground">
            Nama <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={`${inputCls} ${errCls("name")}`}
            placeholder="Nama lengkap Anda"
          />
          {errors.name && <p className="mt-1.5 text-sm text-destructive">{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor="email" className="mb-2 block text-sm font-semibold text-foreground">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={`${inputCls} ${errCls("email")}`}
            placeholder="nama@perusahaan.com"
          />
          {errors.email && <p className="mt-1.5 text-sm text-destructive">{errors.email}</p>}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="company" className="mb-2 block text-sm font-semibold text-foreground">
              Perusahaan
            </Label>
            <Input
              id="company"
              value={form.company}
              onChange={(e) => set("company", e.target.value)}
              className={inputCls}
              placeholder="Opsional"
            />
          </div>
          <div>
            <Label htmlFor="budget" className="mb-2 block text-sm font-semibold text-foreground">
              Kisaran Budget
            </Label>
            <select
              id="budget"
              value={form.budgetRange}
              onChange={(e) => set("budgetRange", e.target.value)}
              className={`${inputCls} ${form.budgetRange ? "" : "text-muted-foreground"}`}
            >
              <option value="" disabled>
                Pilih budget...
              </option>
              {BUDGETS.map((b) => (
                <option key={b} value={b} className="text-foreground bg-card">
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <Label htmlFor="service" className="mb-2 block text-sm font-semibold text-foreground">
            Layanan
          </Label>
          <select
            id="service"
            value={form.serviceId}
            onChange={(e) => set("serviceId", e.target.value)}
            className={`${inputCls} ${form.serviceId ? "" : "text-muted-foreground"}`}
          >
            <option value="" disabled>
              Pilih layanan...
            </option>
            {services.map((s) => (
              <option key={s.id} value={s.id} className="text-foreground bg-card">
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="message" className="mb-2 block text-sm font-semibold text-foreground">
            Pesan <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="message"
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            className={`${inputCls} min-h-32 resize-y ${errCls("message")}`}
            placeholder="Ceritakan kebutuhan proyek Anda..."
          />
          {errors.message && <p className="mt-1.5 text-sm text-destructive">{errors.message}</p>}
        </div>

        {status === "error" && (
          <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive font-medium">
            {errorMsg}
          </div>
        )}
        {status === "success" && (
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
            Terima kasih! Pesan Anda sudah kami terima. Tim kami akan menghubungi Anda secepatnya.
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto px-8 py-3 rounded-xl font-semibold shadow-soft"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Mengirim...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" /> Kirim Pesan
            </>
          )}
        </Button>
      </form>

      {/* Right: Info panel */}
      <div className="space-y-8 glass-panel p-8 md:p-10 rounded-2xl">
        <div>
          <h3 className="text-2xl font-bold text-foreground">Hubungi Kami</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Punya ide atau butuh konsultasi teknis? Ceritakan kebutuhan Anda. Kami merespons dalam 1x24 jam kerja.
          </p>
        </div>

        <ul className="space-y-4">
          {[
            { icon: Mail, label: "halo@varca.tech" },
            { icon: Phone, label: "+62 812-3456-7890" },
            { icon: MapPin, label: "Jakarta, Indonesia" },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-foreground font-medium">{label}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="flex gap-3">
          <a
            href="https://linkedin.com/company/varca-tech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Varca Tech"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href="https://github.com/varca-tech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Varca Tech"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
        </div>

        <div className="rounded-xl border border-border bg-muted/50 p-4">
          <p className="text-sm text-muted-foreground font-medium">
            Konsultasi gratis • Tanpa komitmen • Respons 1x24 jam
          </p>
        </div>
      </div>
    </div>
  );
}
