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

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) e.name = "Nama minimal 2 karakter.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Format email tidak valid.";
    if (form.message.trim().length < 10) e.message = "Pesan minimal 10 karakter.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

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
    "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50";
  const errCls = (k: keyof FormState) =>
    errors[k] ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "";

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <Label htmlFor="name" className="text-white">
            Nama <span className="text-red-400">*</span>
          </Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={`${inputCls} ${errCls("name")}`}
            placeholder="Nama lengkap"
          />
          {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor="email" className="text-white">
            Email <span className="text-red-400">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={`${inputCls} ${errCls("email")}`}
            placeholder="nama@perusahaan.com"
          />
          {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="company" className="text-white">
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
            <Label htmlFor="budget" className="text-white">
              Budget Range
            </Label>
            <select
              id="budget"
              value={form.budgetRange}
              onChange={(e) => set("budgetRange", e.target.value)}
              className={`${inputCls} ${form.budgetRange ? "" : "text-slate-400"}`}
            >
              <option value="" disabled>
                Pilih budget...
              </option>
              {BUDGETS.map((b) => (
                <option key={b} value={b} className="text-slate-900">
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <Label htmlFor="service" className="text-white">
            Layanan
          </Label>
          <select
            id="service"
            value={form.serviceId}
            onChange={(e) => set("serviceId", e.target.value)}
            className={`${inputCls} ${form.serviceId ? "" : "text-slate-400"}`}
          >
            <option value="" disabled>
              Pilih layanan...
            </option>
            {services.map((s) => (
              <option key={s.id} value={s.id} className="text-slate-900">
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="message" className="text-white">
            Pesan <span className="text-red-400">*</span>
          </Label>
          <Textarea
            id="message"
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            className={`${inputCls} min-h-32 resize-y ${errCls("message")}`}
            placeholder="Ceritakan kebutuhan proyek Anda..."
          />
          {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
        </div>
        {status === "error" && (
          <p className="rounded-md border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMsg}
          </p>
        )}
        {status === "success" && (
          <p className="rounded-md border border-green-500/50 bg-green-500/10 px-4 py-3 text-sm text-green-300">
            Terima kasih! Pesan Anda sudah kami terima. Tim kami akan menghubungi Anda secepatnya.
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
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

      <div className="space-y-6 text-white">
        <h3 className="text-xl font-semibold">Hubungi Kami</h3>
        <p className="leading-relaxed text-slate-300">
          Punya ide atau butuh konsultasi? Ceritakan kebutuhan Anda — kami biasanya merespons dalam
          1x24 jam kerja.
        </p>
        <ul className="space-y-4">
          <li className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-sky-400" />
            <span className="text-slate-200">halo@varca.tech</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-sky-400" />
            <span className="text-slate-200">+62 812-3456-7890</span>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-sky-400" />
            <span className="text-slate-200">Jakarta, Indonesia</span>
          </li>
        </ul>
        <div className="flex gap-3 pt-2">
          <a
            href="https://linkedin.com/company/varca-tech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Varca Tech"
            className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href="https://github.com/varca-tech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Varca Tech"
            className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
