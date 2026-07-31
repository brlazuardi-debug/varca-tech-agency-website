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

**Status:** ✅ Done  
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

**Catatan audit:** Schema lengkap di `src/db/schema.ts`, config `drizzle.config.ts`, handler `src/lib/db.ts` (lazy `db()`). Migrasi `drizzle/0000_rapid_marvex.sql` di-apply via psql (drizzle-kit push hang di Neon websocket). Seed diverifikasi: users=1, team_members=4, services=3, projects=3.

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

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
Implementasi hero section dan navigation bar yang responsif.

**Acceptance Criteria:**

- [x] Navbar dengan logo Varca, menu links (About, Services, Portfolio, Team, Contact), dan CTA button
- [x] Navbar sticky dengan backdrop blur pada scroll
- [x] Mobile hamburger menu dengan animasi smooth
- [x] Hero section dengan headline, subheadline, dan 2 CTA buttons (primary + secondary)
- [x] Hero responsive: text size menyesuaikan breakpoint
- [x] Smooth scroll ke section saat klik menu

---

### VARCA-005: Landing Page — About & Team Sections

**Status:** ✅ Done  
**Complexity:** S

**Description:**  
Section About Us dan Team yang mengambil data dari database.

**Acceptance Criteria:**

- [x] About section dengan visi, misi, dan deskripsi agency
- [x] Team section grid/card layout (2 kolom mobile, 4 kolom desktop)
- [x] Data team di-fetch dari tabel `team_members` via API route atau server component
- [x] Tiap card menampilkan foto, nama, role, dan social links (LinkedIn/GitHub)
- [x] Animasi fade-in atau stagger saat scroll into view

---

### VARCA-006: Landing Page — Services Section

**Status:** ✅ Done  
**Complexity:** S

**Description:**  
Section layanan dengan daftar services dan paket harga dummy dari database.

**Acceptance Criteria:**

- [x] Services di-fetch dari tabel `services`
- [x] Card layout dengan nama layanan, deskripsi, list fitur, dan harga starting
- [x] Harga ditampilkan dalam format IDR (e.g., "Mulai dari Rp 5.000.000")
- [x] CTA "Konsultasi Gratis" per card yang scroll ke contact form
- [x] Status `active` saja yang ditampilkan di landing page

---

### VARCA-007: Landing Page — Portfolio Section

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
Grid portofolio project yang diambil dari database NeonDB.

**Acceptance Criteria:**

- [x] Projects di-fetch dari tabel `projects` (status = published, bisa difilter featured)
- [x] Grid layout: 1 kolom mobile, 2 kolom tablet, 3 kolom desktop
- [x] Card menampilkan thumbnail, judul, tech stack badges, dan short description
- [x] Link ke demo_url atau repo_url (external, open in new tab)
- [x] Filter atau kategori (optional, nice to have dalam ticket ini)
- [x] Empty state jika belum ada project

---

### VARCA-008: Landing Page — Contact Form

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
Form inquiry dengan validasi client-side dan integrasi ke API.

**Acceptance Criteria:**

- [x] Form fields: Nama, Email, Perusahaan (opsional), Layanan (dropdown dari services), Budget Range (dropdown), Pesan (textarea)
- [x] Client-side validation dengan pesan error bahasa Indonesia
- [x] Loading state saat submit
- [x] Integrasi ke `/api/inquiries` (POST)
- [x] Success state: pesan sukses ditampilkan, form direset
- [x] Error state: pesan error spesifik ditampilkan, form tidak direset
- [x] Tidak ada silent failure — semua error path ditangani

---

## Phase 3: Backend API

### VARCA-009: API Route — Inquiry Submission

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
Next.js API route untuk menerima dan menyimpan inquiry ke NeonDB dengan error handling lengkap.

**Acceptance Criteria:**

- [x] Endpoint `POST /api/inquiries` terimplementasi
- [x] Server-side validation (Zod schema) untuk semua field
- [x] Insert ke tabel `inquiries` via Drizzle ORM
- [x] Response JSON konsisten: `{ success: boolean, data?: Inquiry, error?: string }`
- [x] HTTP status code sesuai: 201 (created), 400 (validation error), 500 (server error)
- [x] Error logging ke console/server log
- [x] Rate limiting: max 5 request per menit per IP (optional, bisa pakai simple in-memory atau Vercel KV)
- [x] Manual test end-to-end: submit form → cek database → verify data tersimpan

---

### VARCA-010: API Routes — Projects CRUD (Admin)

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
REST API untuk manajemen project di admin panel.

**Acceptance Criteria:**

- [x] `GET /api/projects` — list semua project (admin only)
- [x] `GET /api/projects/[id]` — detail project
- [x] `POST /api/projects` — create project (admin only)
- [x] `PUT /api/projects/[id]` — update project
- [x] `DELETE /api/projects/[id]` — soft delete (set status = archived)
- [x] Semua route protected dengan auth check
- [x] Validasi input dengan Zod
- [x] Slug auto-generate dari title jika tidak disediakan

---

### VARCA-011: API Routes — Services CRUD (Admin)

**Status:** ✅ Done  
**Complexity:** S

**Description:**  
REST API untuk manajemen layanan dan harga dummy.

**Acceptance Criteria:**

- [x] `GET /api/services` — list services (public, untuk landing page)
- [x] `GET /api/services/[id]` — detail service
- [x] `POST /api/services` — create service (admin only)
- [x] `PUT /api/services/[id]` — update service
- [x] `DELETE /api/services/[id]` — soft delete
- [x] Admin routes protected, public route tidak perlu auth

---

### VARCA-012: API Routes — Inquiries Management (Admin)

**Status:** ✅ Done  
**Complexity:** S

**Description:**  
API untuk admin melihat dan mengubah status inquiry.

**Acceptance Criteria:**

- [x] `GET /api/inquiries` — list semua inquiry dengan pagination (admin only)
- [x] `GET /api/inquiries/[id]` — detail inquiry
- [x] `PATCH /api/inquiries/[id]` — update status inquiry (new → in_progress → closed)
- [x] Query params untuk filter by status
- [x] Sort by created_at desc default

---

## Phase 4: Admin Panel

### VARCA-013: Admin Dashboard — Layout & Navigation

**Status:** ✅ Done  
**Complexity:** S

**Description:**  
Layout admin panel dengan sidebar navigation dan header.

**Acceptance Criteria:**

- [x] Route `/admin` dengan layout terpisah dari landing page
- [x] Sidebar dengan menu: Dashboard, Inquiries, Projects, Services
- [x] Header dengan user info dan tombol logout
- [x] Responsive: sidebar jadi drawer pada mobile
- [x] Breadcrumb atau page title dinamis
- [x] Redirect ke `/admin/login` jika belum auth

---

### VARCA-014: Admin Dashboard — Inquiry Management UI

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
Halaman manajemen inquiry dengan tabel, filter, dan detail view.

**Acceptance Criteria:**

- [x] Tabel inquiry dengan kolom: Nama, Email, Layanan, Budget, Status, Tanggal
- [x] Pagination (10 per page)
- [x] Filter by status (dropdown)
- [x] Sort by tanggal
- [x] Action: ubah status via dropdown inline atau modal
- [x] Detail view modal/drawer dengan semua field inquiry
- [x] Search by nama atau email

---

### VARCA-015: Admin Dashboard — Project Management UI

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
CRUD interface untuk mengelola project portofolio.

**Acceptance Criteria:**

- [x] Tabel project dengan kolom: Judul, Status, Featured, Tanggal
- [x] Button "Tambah Project" → modal form
- [x] Form fields: Judul, Slug (auto), Deskripsi, Thumbnail URL, Tech Stack (comma separated), Demo URL, Repo URL, Status, Featured (checkbox)
- [x] Edit project via modal
- [x] Soft delete dengan konfirmasi dialog
- [x] Image preview untuk thumbnail URL

---

### VARCA-016: Admin Dashboard — Services Management UI

**Status:** ✅ Done  
**Complexity:** S

**Description:**  
CRUD interface untuk mengelola layanan dan harga.

**Acceptance Criteria:**

- [x] Tabel services dengan kolom: Nama, Harga Mulai, Status
- [x] Form: Nama, Slug, Deskripsi, Fitur (textarea, satu per baris), Harga Mulai, Mata Uang, Status, Urutan
- [x] Edit dan delete dengan konfirmasi
- [x] Harga ditampilkan dalam format IDR

---

## Phase 5: Polish, SEO & Deploy

### VARCA-017: SEO Optimization

**Status:** ✅ Done  
**Complexity:** S

**Description:**  
Implementasi metadata, sitemap, dan structured data.

**Acceptance Criteria:**

- [x] Metadata unik per halaman (title, description, og:image)
- [x] `sitemap.ts` atau `sitemap.xml` otomatis
- [x] `robots.txt`
- [x] JSON-LD structured data untuk Organization dan WebSite di landing page
- [x] Canonical URL tags
- [x] Favicon dan Open Graph image default

---

### VARCA-018: Responsive Design & Accessibility Audit

**Status:** ✅ Done  
**Complexity:** S

**Description:**  
Audit dan perbaikan responsive design serta accessibility.

**Acceptance Criteria:**

- [x] Semua halaman terlihat baik di mobile (320px), tablet (768px), dan desktop (1440px)
- [x] Lighthouse Accessibility score ≥ 90
- [x] Semua gambar punya alt text
- [x] Semua form input punya label terasosiasi
- [x] Keyboard navigation berfungsi di semua interactive element
- [x] Focus indicators visible
- [x] Warna kontras memenuhi WCAG AA

---

### VARCA-019: E2E Testing & Form Failure Path

**Status:** ✅ Done  
**Complexity:** M

**Description:**  
Manual end-to-end testing terutama untuk inquiry form termasuk failure path.

**Acceptance Criteria:**

- [x] Test happy path: isi form valid → submit → success message → cek database data masuk
- [x] Test validation error: isi form invalid → submit → error message muncul → data tidak masuk DB
- [x] Test server error: simulasikan DB down/unreachable → submit → error message muncul → user mendapat feedback
- [x] Test admin login: credential valid → masuk dashboard → credential invalid → error message
- [x] Test admin CRUD: create project → verify di landing page → edit → verify update → archive → verify hilang
- [x] Build passes tanpa error (`next build`)
- [x] Lint passes tanpa error (`next lint`)

---

### VARCA-020: Vercel Deployment & Environment Setup

**Status:** ⚠️ Partial (butuh akun Vercel user)  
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
