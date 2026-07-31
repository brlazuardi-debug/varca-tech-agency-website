import { config } from "dotenv";
import { hash } from "bcryptjs";

config({ path: ".env.local" });
config();

async function main() {
  const { db } = await import("../src/lib/db");
  const { projects, services, teamMembers, users } = await import("../src/db/schema");

  await db().insert(users).values({
    email: process.env.ADMIN_EMAIL ?? "admin@varca.tech",
    name: "Admin Varca",
    password: await hash(process.env.ADMIN_PASSWORD ?? "admin12345", 12),
    role: "admin",
  }).onConflictDoNothing();

  await db().insert(teamMembers).values([
    { name: "Renaldi", role: "Founder / Engineer", displayOrder: 1, isActive: true },
    { name: "Bagus", role: "Product / Operations", displayOrder: 2, isActive: true },
    { name: "Virza", role: "Frontend Engineer", displayOrder: 3, isActive: true },
    { name: "Fadli", role: "Backend Engineer", displayOrder: 4, isActive: true },
  ]).onConflictDoNothing();

  await db().insert(services).values([
    {
      name: "Web App Development",
      slug: "web-app-development",
      description: "Aplikasi web modern untuk bisnis B2B, internal tools, dan portal pelanggan.",
      features: ["Discovery", "UI implementation", "API integration", "Deployment"],
      priceStarting: "5000000.00",
      displayOrder: 1,
    },
    {
      name: "Backend System",
      slug: "backend-system",
      description: "API, database, dan sistem operasional yang aman dan scalable.",
      features: ["REST API", "Database design", "Auth", "Observability"],
      priceStarting: "8000000.00",
      displayOrder: 2,
    },
    {
      name: "Automation",
      slug: "automation",
      description: "Otomasi workflow manual agar operasional lebih cepat dan minim error.",
      features: ["Workflow mapping", "Integration", "Dashboard", "Training"],
      priceStarting: "3000000.00",
      displayOrder: 3,
    },
  ]).onConflictDoNothing();

  await db().insert(projects).values([
    {
      title: "B2B Client Portal",
      slug: "b2b-client-portal",
      description: "Portal pelanggan untuk tracking project dan dokumen.",
      techStack: ["Next.js", "PostgreSQL", "Tailwind CSS"],
      featured: true,
    },
    {
      title: "Inventory Automation",
      slug: "inventory-automation",
      description: "Sistem otomasi stok dan notifikasi reorder.",
      techStack: ["Node.js", "PostgreSQL", "Cron"],
      featured: true,
    },
    {
      title: "Company Profile Revamp",
      slug: "company-profile-revamp",
      description: "Landing page cepat dan SEO-ready untuk layanan B2B.",
      techStack: ["Next.js", "Tailwind CSS"],
    },
  ]).onConflictDoNothing();

  console.log("Seed complete");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
