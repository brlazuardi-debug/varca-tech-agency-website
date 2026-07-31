# Product Requirements Document — Varca Tech Agency Website

## 1. Overview & Tujuan Bisnis

**Varca Tech Agency** adalah agency pengembangan perangkat lunak dengan slogan _"Built to Last, Designed to Impress"_. Website ini adalah aset marketing utama untuk:

- Membangun kredibilitas profesional di mata calon klien
- Menampilkan portofolio project sebagai bukti kompetensi teknis
- Menangkap lead/inquiry secara andal dan terverifikasi
- Menjadi single source of truth untuk informasi layanan, tim, dan kontak

**Tujuan bisnis:**

1. Meningkatkan conversion rate inquiry dari pengunjung website
2. Mengurangi friction dalam proses kontak klien
3. Menyediakan admin panel untuk manajemen konten mandiri (portofolio, layanan, inquiry)
4. Tampil credible meskipun status legal masih informal — tidak ada mention status legal entity di mana pun di website

## 2. Target Audience

- **Primary:** Calon klien B2B (startup, UMKM, korporasi) yang mencari agency untuk web app, backend system, internal tools, atau automation
- **Secondary:** Calon karyawan/freelancer yang ingin bergabung dengan agency
- **Tertiary:** Rekan bisnis atau investor potensial yang mengevaluasi kredibilitas

**Karakteristik pengunjung:**

- Mengakses via mobile dan desktop
- Ekspektasi load time < 3 detik
- Menilai profesionalisme dari desain dan kelengkapan informasi

## 3. Fitur — MVP (Must-Ship)

### 3.1 Landing Page

- Hero section dengan CTA utama ke inquiry form
- Section "About Us" — visi, misi, dan nilai agency
- Section "Services" — daftar layanan dengan deskripsi dan paket harga dummy
- Section "Portfolio/Projects" — grid project yang diambil dari database NeonDB
- Section "Team" — foto, nama, dan role anggota tim (Renaldi, Bagus, Virza, Fadli)
- Section "Contact" — form inquiry + informasi kontak alternatif
- Footer dengan link navigasi, sosial media, dan copyright

### 3.2 Inquiry Form (Business-Critical)

- Field: Nama, Email, Perusahaan (opsional), Layanan yang diminati (dropdown), Budget range (dropdown), Pesan (textarea)
- Validasi client-side dan server-side
- Submit ke NeonDB via Next.js API route
- Feedback eksplisit ke user: success state atau error state dengan pesan yang jelas
- Tidak boleh ada silent failure — setiap error harus ditangkap dan ditampilkan

### 3.3 Admin Panel (Full Login)

- Halaman login dengan NextAuth.js (Credentials Provider)
- Dashboard overview: jumlah inquiry baru, total project, dll
- Manajemen Inquiry: tabel inquiry dengan filter, sort, dan status (New, In Progress, Closed)
- Manajemen Project: CRUD project portofolio (judul, deskripsi, tech stack, thumbnail URL, link demo/repo, status)
- Manajemen Services: CRUD layanan dan paket harga dummy
- Protected routes — hanya user terautentikasi yang bisa akses

### 3.4 SEO & Performance

- Metadata dinamis per halaman (title, description, Open Graph)
- Sitemap.xml dan robots.txt
- Semantic HTML dan heading hierarchy
- Lazy loading untuk gambar

## 4. Fitur — Nice to Have (Fase Berikutnya)

- Blog / Case Study section
- Client testimonials dengan foto dan perusahaan
- Dark mode toggle
- Multi-language (EN/ID)
- Analytics dashboard (beyond basic Vercel Analytics)
- Email notification saat ada inquiry baru (bisa via Resend/EmailJS)
- Real-time chat widget

## 5. Tech Stack

| Layer       | Teknologi                                                            |
| ----------- | -------------------------------------------------------------------- |
| Frontend    | Next.js 14+ (App Router), React, TypeScript, Tailwind CSS, shadcn/ui |
| Backend/API | Next.js API Routes (monorepo)                                        |
| Database    | NeonDB PostgreSQL                                                    |
| ORM         | Drizzle ORM                                                          |
| Auth        | NextAuth.js v5 (Auth.js) dengan Credentials Provider                 |
| Hosting     | Vercel                                                               |
| Font        | Inter (Google Fonts)                                                 |

## 6. Non-Functional Requirements

### 6.1 Performance

- First Contentful Paint (FCP) < 1.8s
- Time to Interactive (TTI) < 3.5s
- Lighthouse Performance score ≥ 90
- Gambar di-optimize dengan Next.js Image component

### 6.2 SEO

- Setiap halaman punya metadata unik
- Structured data (JSON-LD) untuk Organization dan WebSite
- Canonical URLs
- Sitemap otomatis ter-generate

### 6.3 Mobile Responsiveness

- Mobile-first design (Tailwind breakpoints: sm, md, lg, xl)
- Touch target minimum 44x44px
- Hamburger menu pada mobile

### 6.4 Accessibility

- Warna kontras memenuhi WCAG AA
- Semua form input punya label yang terasosiasi
- Keyboard navigation berfungsi penuh
- Alt text untuk semua gambar

### 6.5 Security

- Input sanitization pada semua form
- SQL injection prevention via Drizzle ORM (parameterized queries)
- XSS prevention via React escaping
- Environment variables untuk secrets (tidak ada hardcoded API key)
- Rate limiting pada API route inquiry (optional, nice to have)

## 7. Data Model

### 7.1 Schema Database (NeonDB PostgreSQL)

```sql
-- Users (untuk admin auth)
users (
  id          serial primary key,
  email       varchar(255) unique not null,
  name        varchar(255) not null,
  password    varchar(255) not null, -- hashed dengan bcrypt
  role        varchar(50) default 'admin',
  created_at  timestamp default now()
);

-- Projects (portofolio)
projects (
  id          serial primary key,
  title       varchar(255) not null,
  slug        varchar(255) unique not null,
  description text not null,
  thumbnail   varchar(500),
  tech_stack  text[], -- array of strings
  demo_url    varchar(500),
  repo_url    varchar(500),
  status      varchar(50) default 'published', -- published, draft, archived
  featured    boolean default false,
  created_at  timestamp default now(),
  updated_at  timestamp default now()
);

-- Services (layanan + harga dummy)
services (
  id              serial primary key,
  name            varchar(255) not null,
  slug            varchar(255) unique not null,
  description     text not null,
  features        text[], -- array of strings
  price_starting  decimal(10,2), -- harga dummy, bisa null
  price_currency  varchar(10) default 'IDR',
  status          varchar(50) default 'active',
  display_order   integer default 0,
  created_at      timestamp default now()
);

-- Inquiries (leads — business critical)
inquiries (
  id              serial primary key,
  name            varchar(255) not null,
  email           varchar(255) not null,
  company         varchar(255),
  service_id      integer references services(id),
  budget_range    varchar(100), -- e.g., "< 10jt", "10-50jt", "50-100jt", "> 100jt"
  message         text not null,
  status          varchar(50) default 'new', -- new, in_progress, closed, spam
  source          varchar(100) default 'website',
  ip_address      varchar(45),
  created_at      timestamp default now(),
  updated_at      timestamp default now()
);

-- Team Members
team_members (
  id          serial primary key,
  name        varchar(255) not null,
  role        varchar(255) not null,
  bio         text,
  photo_url   varchar(500),
  linkedin    varchar(500),
  github      varchar(500),
  display_order integer default 0,
  is_active   boolean default true
);
```

### 7.2 Validasi Inquiry Form

| Field      | Rule                             | Pesan Error                                              |
| ---------- | -------------------------------- | -------------------------------------------------------- |
| Nama       | Required, min 2 chars, max 100   | "Nama wajib diisi (minimal 2 karakter)"                  |
| Email      | Required, valid email format     | "Email tidak valid"                                      |
| Perusahaan | Optional, max 100 chars          | —                                                        |
| Layanan    | Optional (dropdown)              | —                                                        |
| Budget     | Optional (dropdown)              | —                                                        |
| Pesan      | Required, min 10 chars, max 2000 | "Pesan wajib diisi (minimal 10 karakter, maksimal 2000)" |

## 8. Alur Submit Inquiry & Notifikasi

```
[User mengisi form]
    → [Client-side validation]
    → [Submit ke /api/inquiries (POST)]
    → [Server-side validation]
    → [Insert ke NeonDB via Drizzle]
    → [Response JSON: { success: true, inquiryId: 123 }]
    → [UI menampilkan success message]

[Jika error di mana pun:]
    → [Catch error]
    → [Log error (console/server log)]
    → [Response JSON: { success: false, error: "Pesan error spesifik" }]
    → [UI menampilkan error message — TIDAK BOLEH SILENT]
```

**Pernyataan eksplisit:** Tidak ada single point of failure untuk data lead. Setiap write ke database harus terverifikasi — aplikasi harus mengembalikan response yang jelas (success atau error) ke client. Tidak boleh ada fire-and-forget write tanpa error handling. Jika database unreachable, user harus mendapatkan feedback error dan disarankan untuk kontak via email/WhatsApp sebagai fallback.

## 9. Out of Scope

- Payment gateway / e-commerce transaction
- Client portal (login untuk klien)
- Real-time collaboration features
- CMS headless external (Contentful, Sanity) — konten dikelola via admin panel internal
- Multi-tenant architecture
- Mobile app (iOS/Android)
- Email notification otomatis (bisa ditambahkan di fase berikutnya)
- Blog/Case study (nice to have, tidak termasuk MVP)
- Testimonials (nice to have, tidak termasuk MVP)

## 10. Risiko & Mitigasi

| Risiko                                | Mitigasi                                                                            |
| ------------------------------------- | ----------------------------------------------------------------------------------- |
| NeonDB downtime saat inquiry submit   | Error handling eksplisit + fallback message ke user untuk kontak via email/WhatsApp |
| Admin panel diakses oleh unauthorized | NextAuth dengan session management, protected middleware pada route /admin/*        |
| Data inquiry hilang karena bug        | Drizzle ORM transactions, validasi server-side, logging                             |
| Performance buruk di mobile           | Image optimization, code splitting, lazy loading                                    |
