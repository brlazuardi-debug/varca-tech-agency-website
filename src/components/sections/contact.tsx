import { asc, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { services } from "@/db/schema";
import { ContactForm } from "@/components/sections/contact-form";

export async function Contact() {
  const list = await db()
    .select({ id: services.id, name: services.name })
    .from(services)
    .where(eq(services.status, "active"))
    .orderBy(asc(services.displayOrder));

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
            <span className="h-px w-6 bg-primary" />
            Mulai Proyek
            <span className="h-px w-6 bg-primary" />
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Konsultasi gratis. Tanpa komitmen.
          </h2>
          <p className="mt-4 text-lg text-white/50">
            Ceritakan apa yang ingin Anda bangun. Tim kami siap membantu.
          </p>
        </div>

        <div className="mt-12">
          <ContactForm services={list} />
        </div>
      </div>
    </section>
  );
}
