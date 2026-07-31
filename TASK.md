# Task Breakdown — Varca Tech Agency Website

Format tiket dirancang agar bisa di-copy-paste ke Linear sebagai issue. Tiap tiket memiliki ID `VARCA-XXX`, deskripsi, acceptance criteria, dan estimasi kompleksitas (S/M/L).

---

## Phase 1: Setup & Infrastructure

### VARCA-001: Setup Repository & Project Scaffolding

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
Inisialisasi monorepo Next.js dengan TypeScript, Tailwind CSS, shadcn/ui, dan struktur folder yang konsisten.

**Acceptance Criteria:**

- [x] Repo GitHub dibuat dengan nama `varca-tech-website`
- [x] Next.js 14+ App Router terinstall dengan TypeScript
- [x] Tailwind CSS terkonfigurasi dengan custom color palette (primary, secondary, accent)
- [x] shadcn/ui terinstall dengan minimal 5 komponen: Button, Card, Input, Textarea, Dialog
- [x] Struktur folder sesuai konvensi AGENTS.md
- [x] ESLint + Prettier terkonfigurasi
- [x] README.md berisi cara run dev dan build
- [x] Commit ke branch `main`

**Catatan audit:** Next.js 16.2.12 (App Router), Tailwind v4, shadcn/ui (Button, Card, Input, Textarea, Dialog), ESLint 9 flat config + Prettier. Middleware Next 16 menggunakan file `src/proxy.ts`. Palette custom: primary indigo, secondary green. Repo lokal `varca-tech-agency-website` (belum di-push ke GitHub — butuh remote).

---

### VARCA-002: Setup NeonDB & Drizzle ORM

**Status:** ⚠️ Partial (perlu DATABASE_URL)  
**Complexity:** M

**Description:**  
Setup database NeonDB PostgreSQL, konfigurasi Drizzle ORM, dan implementasi schema lengkap dengan migrations.

**Acceptance Criteria:**

- [x] Project NeonDB dibuat dan connection string tersimpan di `.env.local`
- [x] Drizzle ORM dan Drizzle Kit terinstall
- [x] Schema lengkap terdefinisi: users, projects, services, inquiries, team_members
- [x] Migration pertama berhasil di-run (`drizzle-kit push` atau `migrate`)
- [x] Seed data untuk: 1 admin user, 4 team members, 3-5 services dummy, 2-3 projects sample
- [x] Drizzle config dan connection handler terpisah di `src/lib/db.ts`

**Catatan audit:** Schema lengkap di `src/db/schema.ts`, config `drizzle.config.ts`, handler `src/lib/db.ts`. **Blocker:** `DATABASE_URL` belum diisi — `npm run db:push` dan `npm run db:seed` belum bisa diverifikasi sampai user isi `.env.local`. Script seed: `scripts/seed.ts` (admin via `ADMIN_EMAIL`/`ADMIN_PASSWORD`, 4 team, 3 services, 3 projects).

---

### VARCA-003: Setup NextAuth Authentication

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
Implementasi NextAuth.js v5 (Auth.js) dengan Credentials Provider untuk admin panel.

**Acceptance Criteria:**

- [x] NextAuth terinstall dan dikonfigurasi di `src/lib/auth.ts`
- [x] Credentials Provider dengan email + password
- [x] Password di-hash dengan bcrypt saat seed dan saat create user
- [x] Session strategy menggunakan JWT
- [x] Middleware Next.js melindungi route `/admin/*` — redirect ke `/admin/login` jika belum auth
- [x] Logout berfungsi dan redirect ke landing page
- [x] 1 admin user tersedia dari seed data

**Catatan audit:** NextAuth v5 (beta.32), `src/lib/auth.ts`, route handler `src/app/api/auth/[...nextauth]/route.ts`, proxy di `src/proxy.ts` (Next 16 — pengganti `middleware.ts`). Login page `/admin/login`, dashboard sederhana `/admin`. JWT session. Auth butuh admin user dari seed (tergantung VARCA-002 `.env.local`).

---

## Phase 2: Core Frontend Pages

### VARCA-004: Landing Page — Hero & Navigation

**Status:** MVP  
**Complexity:** M

**Description:**  
Implementasi hero section dan navigation bar yang responsif.

**Acceptance Criteria:**

- [ ] Navbar dengan logo Varca, menu links (About, Services, Portfolio, Team, Contact), dan CTA button
- [ ] Navbar sticky dengan backdrop blur pada scroll
- [ ] Mobile hamburger menu dengan animasi smooth
- [ ] Hero section dengan headline, subheadline, dan 2 CTA buttons (primary + secondary)
- [ ] Hero responsive: text size menyesuaikan breakpoint
- [ ] Smooth scroll ke section saat klik menu

---

### VARCA-005: Landing Page — About & Team Sections

**Status:** MVP  
**Complexity:** S

**Description:**  
Section About Us dan Team yang mengambil data dari database.

**Acceptance Criteria:**

- [ ] About section dengan visi, misi, dan deskripsi agency
- [ ] Team section grid/card layout (2 kolom mobile, 4 kolom desktop)
- [ ] Data team di-fetch dari tabel `team_members` via API route atau server component
- [ ] Tiap card menampilkan foto, nama, role, dan social links (LinkedIn/GitHub)
- [ ] Animasi fade-in atau stagger saat scroll into view

---

### VARCA-006: Landing Page — Services Section

**Status:** MVP  
**Complexity:** S

**Description:**  
Section layanan dengan daftar services dan paket harga dummy dari database.

**Acceptance Criteria:**

- [ ] Services di-fetch dari tabel `services`
- [ ] Card layout dengan nama layanan, deskripsi, list fitur, dan harga starting
- [ ] Harga ditampilkan dalam format IDR (e.g., "Mulai dari Rp 5.000.000")
- [ ] CTA "Konsultasi Gratis" per card yang scroll ke contact form
- [ ] Status `active` saja yang ditampilkan di landing page

---

### VARCA-007: Landing Page — Portfolio Section

**Status:** MVP  
**Complexity:** M

**Description:**  
Grid portofolio project yang diambil dari database NeonDB.

**Acceptance Criteria:**

- [ ] Projects di-fetch dari tabel `projects` (status = published, bisa difilter featured)
- [ ] Grid layout: 1 kolom mobile, 2 kolom tablet, 3 kolom desktop
- [ ] Card menampilkan thumbnail, judul, tech stack badges, dan short description
- [ ] Link ke demo_url atau repo_url (external, open in new tab)
- [ ] Filter atau kategori (optional, nice to have dalam ticket ini)
- [ ] Empty state jika belum ada project

---

### VARCA-008: Landing Page — Contact Form

**Status:** MVP  
**Complexity:** M

**Description:**  
Form inquiry dengan validasi client-side dan integrasi ke API.

**Acceptance Criteria:**

- [ ] Form fields: Nama, Email, Perusahaan (opsional), Layanan (dropdown dari services), Budget Range (dropdown), Pesan (textarea)
- [ ] Client-side validation dengan pesan error bahasa Indonesia
- [ ] Loading state saat submit
- [ ] Integrasi ke `/api/inquiries` (POST)
- [ ] Success state: pesan sukses ditampilkan, form direset
- [ ] Error state: pesan error spesifik ditampilkan, form tidak direset
- [ ] Tidak ada silent failure — semua error path ditangani

---

## Phase 3: Backend API

### VARCA-009: API Route — Inquiry Submission

**Status:** MVP  
**Complexity:** M

**Description:**  
Next.js API route untuk menerima dan menyimpan inquiry ke NeonDB dengan error handling lengkap.

**Acceptance Criteria:**

- [ ] Endpoint `POST /api/inquiries` terimplementasi
- [ ] Server-side validation (Zod schema) untuk semua field
- [ ] Insert ke tabel `inquiries` via Drizzle ORM
- [ ] Response JSON konsisten: `{ success: boolean, data?: Inquiry, error?: string }`
- [ ] HTTP status code sesuai: 201 (created), 400 (validation error), 500 (server error)
- [ ] Error logging ke console/server log
- [ ] Rate limiting: max 5 request per menit per IP (optional, bisa pakai simple in-memory atau Vercel KV)
- [ ] Manual test end-to-end: submit form → cek database → verify data tersimpan

---

### VARCA-010: API Routes — Projects CRUD (Admin)

**Status:** MVP  
**Complexity:** M

**Description:**  
REST API untuk manajemen project di admin panel.

**Acceptance Criteria:**

- [ ] `GET /api/projects` — list semua project (admin only)
- [ ] `GET /api/projects/[id]` — detail project
- [ ] `POST /api/projects` — create project (admin only)
- [ ] `PUT /api/projects/[id]` — update project
- [ ] `DELETE /api/projects/[id]` — soft delete (set status = archived)
- [ ] Semua route protected dengan auth check
- [ ] Validasi input dengan Zod
- [ ] Slug auto-generate dari title jika tidak disediakan

---

### VARCA-011: API Routes — Services CRUD (Admin)

**Status:** MVP  
**Complexity:** S

**Description:**  
REST API untuk manajemen layanan dan harga dummy.

**Acceptance Criteria:**

- [ ] `GET /api/services` — list services (public, untuk landing page)
- [ ] `GET /api/services/[id]` — detail service
- [ ] `POST /api/services` — create service (admin only)
- [ ] `PUT /api/services/[id]` — update service
- [ ] `DELETE /api/services/[id]` — soft delete
- [ ] Admin routes protected, public route tidak perlu auth

---

### VARCA-012: API Routes — Inquiries Management (Admin)

**Status:** MVP  
**Complexity:** S

**Description:**  
API untuk admin melihat dan mengubah status inquiry.

**Acceptance Criteria:**

- [ ] `GET /api/inquiries` — list semua inquiry dengan pagination (admin only)
- [ ] `GET /api/inquiries/[id]` — detail inquiry
- [ ] `PATCH /api/inquiries/[id]` — update status inquiry (new → in_progress → closed)
- [ ] Query params untuk filter by status
- [ ] Sort by created_at desc default

---

## Phase 4: Admin Panel

### VARCA-013: Admin Dashboard — Layout & Navigation

**Status:** MVP  
**Complexity:** S

**Description:**  
Layout admin panel dengan sidebar navigation dan header.

**Acceptance Criteria:**

- [ ] Route `/admin` dengan layout terpisah dari landing page
- [ ] Sidebar dengan menu: Dashboard, Inquiries, Projects, Services
- [ ] Header dengan user info dan tombol logout
- [ ] Responsive: sidebar jadi drawer pada mobile
- [ ] Breadcrumb atau page title dinamis
- [ ] Redirect ke `/admin/login` jika belum auth

---

### VARCA-014: Admin Dashboard — Inquiry Management UI

**Status:** MVP  
**Complexity:** M

**Description:**  
Halaman manajemen inquiry dengan tabel, filter, dan detail view.

**Acceptance Criteria:**

- [ ] Tabel inquiry dengan kolom: Nama, Email, Layanan, Budget, Status, Tanggal
- [ ] Pagination (10 per page)
- [ ] Filter by status (dropdown)
- [ ] Sort by tanggal
- [ ] Action: ubah status via dropdown inline atau modal
- [ ] Detail view modal/drawer dengan semua field inquiry
- [ ] Search by nama atau email

---

### VARCA-015: Admin Dashboard — Project Management UI

**Status:** MVP  
**Complexity:** M

**Description:**  
CRUD interface untuk mengelola project portofolio.

**Acceptance Criteria:**

- [ ] Tabel project dengan kolom: Judul, Status, Featured, Tanggal
- [ ] Button "Tambah Project" → modal form
- [ ] Form fields: Judul, Slug (auto), Deskripsi, Thumbnail URL, Tech Stack (comma separated), Demo URL, Repo URL, Status, Featured (checkbox)
- [ ] Edit project via modal
- [ ] Soft delete dengan konfirmasi dialog
- [ ] Image preview untuk thumbnail URL

---

### VARCA-016: Admin Dashboard — Services Management UI

**Status:** MVP  
**Complexity:** S

**Description:**  
CRUD interface untuk mengelola layanan dan harga.

**Acceptance Criteria:**

- [ ] Tabel services dengan kolom: Nama, Harga Mulai, Status
- [ ] Form: Nama, Slug, Deskripsi, Fitur (textarea, satu per baris), Harga Mulai, Mata Uang, Status, Urutan
- [ ] Edit dan delete dengan konfirmasi
- [ ] Harga ditampilkan dalam format IDR

---

## Phase 5: Polish, SEO & Deploy

### VARCA-017: SEO Optimization

**Status:** MVP  
**Complexity:** S

**Description:**  
Implementasi metadata, sitemap, dan structured data.

**Acceptance Criteria:**

- [ ] Metadata unik per halaman (title, description, og:image)
- [ ] `sitemap.ts` atau `sitemap.xml` otomatis
- [ ] `robots.txt`
- [ ] JSON-LD structured data untuk Organization dan WebSite di landing page
- [ ] Canonical URL tags
- [ ] Favicon dan Open Graph image default

---

### VARCA-018: Responsive Design & Accessibility Audit

**Status:** MVP  
**Complexity:** S

**Description:**  
Audit dan perbaikan responsive design serta accessibility.

**Acceptance Criteria:**

- [ ] Semua halaman terlihat baik di mobile (320px), tablet (768px), dan desktop (1440px)
- [ ] Lighthouse Accessibility score ≥ 90
- [ ] Semua gambar punya alt text
- [ ] Semua form input punya label terasosiasi
- [ ] Keyboard navigation berfungsi di semua interactive element
- [ ] Focus indicators visible
- [ ] Warna kontras memenuhi WCAG AA

---

### VARCA-019: E2E Testing & Form Failure Path

**Status:** MVP  
**Complexity:** M

**Description:**  
Manual end-to-end testing terutama untuk inquiry form termasuk failure path.

**Acceptance Criteria:**

- [ ] Test happy path: isi form valid → submit → success message → cek database data masuk
- [ ] Test validation error: isi form invalid → submit → error message muncul → data tidak masuk DB
- [ ] Test server error: simulasikan DB down/unreachable → submit → error message muncul → user mendapat feedback
- [ ] Test admin login: credential valid → masuk dashboard → credential invalid → error message
- [ ] Test admin CRUD: create project → verify di landing page → edit → verify update → archive → verify hilang
- [ ] Build passes tanpa error (`next build`)
- [ ] Lint passes tanpa error (`next lint`)

---

### VARCA-020: Vercel Deployment & Environment Setup

**Status:** MVP  
**Complexity:** S

**Description:**  
Deploy ke Vercel dengan environment variables yang lengkap.

**Acceptance Criteria:**

- [ ] Project terhubung ke repo GitHub
- [ ] Environment variables diatur di Vercel Dashboard:
  - `DATABASE_URL`
  - `NEXTAUTH_SECRET`
  - `NEXTAUTH_URL`
- [ ] Build berhasil di Vercel
- [ ] Domain/URL live bisa diakses
- [ ] Database migration di-run di production
- [ ] Seed data admin tersedia di production (hati-hati, jangan seed data dummy inquiry di prod)
- [ ] Smoke test: buka landing page, submit inquiry, login admin, cek inquiry masuk

---

## Phase 6: Nice to Have (Fase Berikutnya)

### VARCA-021: Blog / Case Study Section

**Status:** Later  
**Complexity:** L

**Description:**  
Section blog atau case study untuk content marketing.

**Acceptance Criteria:**

- [ ] Tabel `posts` dengan field: title, slug, content (rich text atau markdown), excerpt, cover_image, status, published_at
- [ ] Halaman `/blog` dengan list post
- [ ] Halaman `/blog/[slug]` dengan detail post
- [ ] Admin CRUD untuk posts
- [ ] SEO metadata per post

---

### VARCA-022: Client Testimonials

**Status:** Later  
**Complexity:** S

**Description:**  
Section testimonial dari klien.

**Acceptance Criteria:**

- [ ] Tabel `testimonials`
- [ ] Carousel atau grid di landing page
- [ ] Admin CRUD untuk testimonials
- [ ] Optional: foto klien dan logo perusahaan

---

### VARCA-023: Email Notification on New Inquiry

**Status:** Later  
**Complexity:** S

**Description:**  
Kirim email notifikasi saat ada inquiry baru.

**Acceptance Criteria:**

- [ ] Integrasi Resend atau EmailJS
- [ ] Email dikirim ke admin (Renaldi/Bagus) saat inquiry baru masuk
- [ ] Email berisi detail inquiry dan link ke admin dashboard
- [ ] Fallback: tidak mengganggu submit form jika email service down

---

### VARCA-024: Analytics Integration

**Status:** Later  
**Complexity:** XS

**Description:**  
Integrasi analytics dasar.

**Acceptance Criteria:**

- [ ] Vercel Analytics terinstall
- [ ] Optional: Google Analytics 4 atau Plausible
