"use client";

import { motion } from "framer-motion";
import { asc, eq } from "drizzle-orm";
import { Check, Layers, Layout, Monitor, Palette, Server, Smartphone, Wrench } from "lucide-react";

import { db } from "@/lib/db";
import { services } from "@/db/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  web: Monitor,
  mobile: Smartphone,
  uiux: Layers,
  backend: Server,
  branding: Palette,
  maintenance: Wrench,
};

function formatIDR(n: string | null): string | null {
  if (!n) return null;
  const num = Number(n);
  if (Number.isNaN(num)) return null;
  return "Rp " + num.toLocaleString("id-ID");
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

async function getServices() {
  return db()
    .select()
    .from(services)
    .where(eq(services.status, "active"))
    .orderBy(asc(services.displayOrder));
}

function ServiceCard({
  service,
  featured,
  index,
}: {
  service: Awaited<ReturnType<typeof getServices>>[0];
  featured: boolean;
  index: number;
}) {
  const Icon = ICONS[service.slug.split("-")[0]] ?? Layout;

  return (
    <motion.div variants={cardItem} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} transition={{ delay: index * 0.05 }}>
      <Card
        className={`group relative h-full transition-all duration-300 hover:-translate-y-1 ${
          featured
            ? "border-primary/30 shadow-card hover:shadow-card-hover ring-1 ring-primary/10"
            : "shadow-card hover:shadow-card-hover"
        }`}
      >
        {/* Top accent line — more prominent on featured */}
        {featured && (
          <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-xl bg-primary/60" />
        )}

        <CardHeader>
          {/* Icon container — rounded-xl matching card radius */}
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="mt-4 text-xl font-semibold text-foreground">
            {service.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col flex-1">
          <p className="text-muted-foreground">{service.description}</p>
          <ul className="mt-4 space-y-2 flex-1">
            {service.features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {f}
              </li>
            ))}
          </ul>
          {formatIDR(service.priceStarting) && (
            <p className="mt-4 text-sm font-medium text-muted-foreground">
              Mulai dari{" "}
              <span className="font-semibold text-foreground">
                {formatIDR(service.priceStarting)}
              </span>
            </p>
          )}
          {/* Primary CTA — not outline */}
          <Button className="mt-6 w-full" render={<a href="#contact" />}>
            Konsultasi Gratis
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export async function Services() {
  const list = await getServices();

  return (
    <section id="services" className="scroll-mt-20 bg-muted/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header — left-aligned for enterprise density */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <motion.div variants={cardItem}>
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
              <span className="h-px w-6 bg-primary" />
              Layanan Kami
            </span>
          </motion.div>
          <motion.h2
            variants={cardItem}
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Satu tim untuk seluruh kebutuhan digital Anda
          </motion.h2>
          <motion.p variants={cardItem} className="mt-4 text-lg text-muted-foreground">
            Dari web hingga aplikasi mobile — setiap layanan didukung oleh standar engineering yang ketat.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((s, i) => (
            <ServiceCard key={s.id} service={s} featured={i === 0} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
