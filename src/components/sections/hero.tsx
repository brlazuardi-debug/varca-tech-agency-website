import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto flex min-h-[90vh] max-w-6xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-sky-700">
          Built to Last, Designed to Impress
        </p>
        <h1 className="max-w-[800px] text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Solusi digital yang dibangun untuk <span className="text-sky-700">bertahan lama</span>
        </h1>
        <p className="mt-6 max-w-[600px] text-lg leading-relaxed text-slate-600">
          Varca Tech membantu startup, UMKM, dan korporasi membangun web, aplikasi mobile, dan
          produk digital yang cepat, aman, dan mudah dikembangkan.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button size="lg" className="shadow-lg" render={<a href="#contact" />}>
            <ArrowRight className="ml-2 h-4 w-4" /> Mulai Proyek
          </Button>
          <Button size="lg" variant="outline" render={<a href="#portfolio" />}>
            Lihat Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
