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
    <section id="contact" className="scroll-mt-20 py-24 border-t border-border/40 gradient-mesh noise-grain">
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="h-px w-6 bg-primary" />
              Mulai Proyek
              <span className="h-px w-6 bg-primary" />
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Konsultasi gratis. Tanpa komitmen.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Ceritakan apa yang ingin Anda bangun. Kami akan beri gambaran teknis dan anggarannya secara jujur.
            </p>
          </div>

          <div className="mt-12">
            <ContactForm services={list} />
          </div>
        </div>
      </div>
    </section>
  );
}
