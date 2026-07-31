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
    <section id="contact" className="scroll-mt-20 bg-slate-900 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Mulai Proyek Anda
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Konsultasi gratis. Tanpa komitmen. Ceritakan apa yang ingin Anda bangun.
          </p>
        </div>
        <div className="mt-12">
          <ContactForm services={list} />
        </div>
      </div>
    </section>
  );
}
