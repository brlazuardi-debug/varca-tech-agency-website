# Varca Tech Agency — Design & Development Log

## 2026-07-31 — Visual Redesign: Azure/Fluent 2 Aesthetic

### Overview

Redesign visual layer seluruh landing page dan admin panel dengan bahasa visual **Azure/Fluent 2** — enterprise, clean, dan trustworthy. Bukan rebuild, bukan ubah fungsionalitas — hanya presentation layer.

**Direction:** Microsoft Azure / Fluent 2 Design System
**Stack:** Next.js 16, React 19, Tailwind CSS 4, shadcn/ui, Framer Motion

---

### Design Principles Applied

- **1 aksen warna enterprise** — indigo solid, bukan gradient ungu-pink generik
- **Depth & elevation** — layered shadow halus (card "mengambang"), bukan flat/border tebal
- **Soft edges** — border-radius medium konsisten (`rounded-xl`)
- **Geometris presisi** — SVG mesh/grid/prism untuk elemen dekoratif, BUKAN gradient blob organik
- **Density** — grid feature card padat tapi rapi (3 kolom)
- **Trust signals** — tech stack strip di hero, stats card di about
- **Anti-AI-slop** — tidak ada center-aligned + blob, icon dengan background container, typography hierarchy

---

### Changes by Section

#### CSS Tokens (`src/app/globals.css`)
- Primary tuned: `oklch(0.42 0.19 265)` — enterprise indigo, vibrant tapi solid
- Shadow elevation scale:
  - `--shadow-soft`: 1px subtle untuk navbar/button
  - `--shadow-card`: default card elevation
  - `--shadow-card-hover`: hover state
  - `--shadow-floating`: untuk elemen yang "melayang"
- Dark mode tokens parity dengan light mode
- Status badge palette konsisten

#### Button (`src/components/ui/button.tsx`)
- Default variant: `shadow-soft` + `hover:shadow-card` + `active:scale-[0.98]`

#### Hero (`src/components/sections/hero.tsx`)
- **Layout**: Split 60/40 (content left, geometric visual right) — bukan center-aligned
- **Background**: Subtle radial gradient + geometric SVG mesh
- **Geometric**: Grid lines, intersection dots, 3D prism polygons, floating squares, dashed rings — technical, presisi, BUKAN blob
- **Animasi**: Staggered Framer Motion entrance (badge → h1 → p → CTA → trust strip)
- **Accent**: SVG underline pada "bertahan lama"
- **Trust strip**: Tech stack pills di bawah CTA

#### Navbar (`src/components/layout/navbar.tsx`)
- Solid background (bukan transparan)
- Top accent line muncul saat scroll
- Active section underline indicator (via IntersectionObserver)
- Morphing hamburger animation (Framer Motion AnimatePresence)
- Logo: indigo `V` mark dengan `shadow-soft`

#### About (`src/components/sections/about.tsx`)
- **Removed**: Generic icon list (Rocket/ShieldCheck/BadgeCheck) — AI template yang sama di semua landing page
- **Stats card**: Layered `shadow-card`, featured stat "15+" dengan `bg-primary/5 border-primary/15`
- **Geometric divider**: SVG rectangle di tengah garis
- **Pillars section**: Inline text dengan accent dot
- Framer Motion entrance animation

#### Team (`src/components/sections/team.tsx`)
- **Layout**: Asymmetric — first card `lg:col-span-2` (featured/lead treatment), sisanya `lg:col-span-1`
- **Avatar**: Ring on hover (`ring-primary/30`), glow dot indicator
- **Social icons**: Container `bg-muted/60` + hover `bg-primary/10 text-primary`
- Framer Motion staggered entrance per card

#### Services (`src/components/sections/services.tsx`)
- Persistent `shadow-card` (card "mengambang" terus, bukan flat)
- First card: `border-primary/30 shadow-card` + `ring-1 ring-primary/10` + top accent line
- Icon container: `rounded-xl` (matching card radius)
- **CTA**: Primary button (bukan outline)
- Framer Motion entrance

#### Portfolio (`src/components/sections/portfolio.tsx`)
- `shadow-card` + `hover:shadow-card-hover`
- Project number badge (`#1`, `#2`) di top-right corner
- Geometric SVG fallback image (technical rectangle/line drawing)
- Icon: `ArrowUpRight` (bukan `ExternalLink`)
- Tech tags: `border border-border/60` — subtle, bukan bold pill

#### Contact (`src/components/sections/contact-form.tsx`)
- **Visual only**: Validation/submit logic TIDAK disentuh
- Replaced all hardcoded `sky-*` → CSS vars (`text-primary`, `bg-primary/15`, dll.)
- Input: `rounded-lg` + `shadow-soft` + `focus:border-primary focus:ring-primary/20`
- Submit button: `shadow-card`
- Info panel: Icon containers `h-10 w-10 rounded-xl bg-primary/15`
- Social buttons: `rounded-xl bg-white/8 hover:bg-primary hover:text-white`
- Trust message box: subtle border + background

#### Contact Wrapper (`src/components/sections/contact.tsx`)
- Background: `bg-foreground` (deep slate, bukan `bg-slate-900`)
- Header dengan section label + centered text

#### Footer (`src/components/layout/footer.tsx`)
- Logo: indigo `V` mark
- Social buttons: `rounded-xl bg-white/8 hover:bg-primary hover:text-white`
- Gradient accent line di top (`via-primary/40`)
- Typography hierarchy: `text-white/40` untuk label, `text-white/30` untuk copyright

#### Admin Sidebar (`src/components/admin/sidebar.tsx`)
- Active state: `bg-primary/15 text-primary` (bukan `border-l-2 border-sky-400`)
- Hover: `bg-white/5 text-white/80` (smooth transition)
- Top gradient accent line
- Indigo logo treatment

#### Admin Layout (`src/app/admin/(protected)/layout.tsx`)
- `bg-muted/40` page background
- Sticky header dengan `shadow-soft` + `backdrop-blur`
- User avatar: `bg-primary/10` circle dengan initial letter

#### Admin Tables (Dashboard, Inquiries, Projects, Services)
- All cards: `shadow-card`
- Row hover: `hover:bg-muted/50`
- Table headers: `text-xs font-semibold uppercase tracking-wider`
- Status badges: Consistent `bg-*/text-*/border */20` pattern
- Card header: `border-b border-border/50`
- Icon containers: `h-8 w-8 rounded-lg bg-primary/10` per section

---

### Files Changed

```
src/app/globals.css                         — CSS tokens + shadow scale
src/app/admin/(protected)/layout.tsx       — Admin header polish
src/app/admin/(protected)/page.tsx          — Dashboard redesign
src/app/admin/(protected)/inquiries/page.tsx
src/app/admin/(protected)/projects/page.tsx
src/app/admin/(protected)/services/page.tsx
src/components/admin/sidebar.tsx           — Active state redesign
src/components/layout/footer.tsx
src/components/layout/navbar.tsx
src/components/sections/about.tsx
src/components/sections/contact-form.tsx
src/components/sections/contact.tsx
src/components/sections/hero.tsx
src/components/sections/portfolio.tsx
src/components/sections/services.tsx
src/components/sections/team.tsx
src/components/ui/button.tsx
```

**17 files changed, ~1409 insertions, ~577 deletions**

---

### Validation

| Check | Result |
|-------|--------|
| `npm run build` | ✅ Passing |
| `npm run lint` | ✅ 0 errors, 0 warnings |
| Auth logic (`src/lib/auth.ts`) | ✅ Untouched |
| DB schema / Drizzle queries | ✅ Untouched |
| Inquiry form validation/submit | ✅ Untouched (visual only) |
| Protected route logic (`/admin/*`) | ✅ Untouched |

---

### Git Info

- **Branch**: `redesign/azure-fluent-2-aesthetic`
- **PR**: https://github.com/Renaldi710/varca-tech-agency-website/pull/4
- **Commit**: `95fa9672` — "refactor: redesign visual layer — Azure/Fluent 2 enterprise aesthetic"
- **Date**: 2026-07-31

---

### What's Next

- Review & merge PR
- Responsive testing (320px, 768px, 1440px)
- Contact form manual testing (happy path + error path)
- Dark mode visual check
- Deploy to Vercel staging preview
