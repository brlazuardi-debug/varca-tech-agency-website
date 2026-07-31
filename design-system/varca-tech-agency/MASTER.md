# Varca Tech Agency - Design System

## Overview
- **Product Type:** B2B Software Agency / Professional Services Website
- **Brand Slogan:** "Built to Last, Designed to Impress"
- **Target Audience:** B2B clients (startups, UMKM, corporations), potential employees
- **Stack:** Next.js 14+ (App Router), Tailwind CSS, shadcn/ui

---

## Design Pattern

### Page Structure (Landing Page)
```
1. Hero Section (Headline + CTA above fold)
2. About/Philosophy Section
3. Services Section (with icons/cards)
4. Portfolio/Projects Section (Grid showcase)
5. Team Section
6. Contact Section (CTA + Form)
7. Footer
```

### CTA Placement Strategy
- Primary CTA in hero (above fold)
- Secondary CTAs in services and contact sections
- Contact section primary CTA: "Hubungi Kami"

### Color Strategy (B2B Service)
Neutral background (let content shine). Text: Dark slate. Accent: Minimal usage for CTAs only.

---

## Style

### Visual Style: Flat Design (Professional)
- **Keywords:** 2D, minimalist, bold colors, no shadows, clean lines, simple shapes, typography-focused, modern, icon-heavy
- **Mode Support:** Light Primary (Full) + Dark (Full)
- **Best For:** Web apps, SaaS, dashboards, corporate sites, professional services

### Avoid
- ❌ Excessive animation (keep it subtle)
- ❌ Skeuomorphic shadows
- ❌ Gradient backgrounds on large areas
- ❌ Dark mode by default (light-first approach)

---

## Color Palette (B2B Service Professional)

| Role | Hex | Tailwind | Usage |
|------|-----|----------|-------|
| Primary | `#0F172A` | `slate-900` | Headings, primary text, navbar |
| On Primary | `#FFFFFF` | `white` | Text on dark backgrounds |
| Secondary | `#334155` | `slate-700` | Secondary text, subheadings |
| Accent/CTA | `#0369A1` | `sky-700` | Primary buttons, links, CTAs |
| On Accent | `#FFFFFF` | `white` | Text on accent backgrounds |
| Background | `#F8FAFC` | `slate-50` | Page background |
| Foreground | `#020617` | `slate-950` | Body text |
| Card | `#FFFFFF` | `white` | Card surfaces |
| Card Foreground | `#020617` | `slate-950` | Card text |
| Muted | `#E8ECF1` | `slate-200` | Disabled states, subtle backgrounds |
| Muted Foreground | `#64748B` | `slate-500` | Helper text, captions |
| Border | `#E2E8F0` | `slate-200` | Card borders, dividers |
| Destructive | `#DC2626` | `red-600` | Error states, destructive actions |
| Ring | `#0F172A` | `slate-900` | Focus rings |

### WCAG Compliance
- Body text on background: **12.6:1** ✅ (exceeds 4.5:1)
- CTA button text on accent: **7.2:1** ✅ (exceeds 4.5:1)
- Muted text on background: **4.6:1** ✅ (exceeds 3:1 for large text)

---

## Typography

### Font Family
**Plus Jakarta Sans** (Headings + Body)
- Modern, friendly, professional
- Perfect for SaaS, B2B, corporate sites
- Google Fonts: https://fonts.google.com/specimen/Plus+Jakarta+Sans

```css
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
```

### Type Scale
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 (Hero) | 48px / 3rem | 700 | 1.1 |
| H2 (Section) | 36px / 2.25rem | 600 | 1.2 |
| H3 (Card Title) | 24px / 1.5rem | 600 | 1.3 |
| H4 (Subtitle) | 18px / 1.125rem | 600 | 1.4 |
| Body Large | 18px / 1.125rem | 400 | 1.6 |
| Body | 16px / 1rem | 400 | 1.6 |
| Small | 14px / 0.875rem | 400 | 1.5 |
| Caption | 12px / 0.75rem | 400 | 1.4 |

### Responsive Scaling
- Mobile: Scale down by 0.875x
- Tablet: Base scale
- Desktop: Scale up by 1.125x (optional)

---

## Effects & Interactions

### Hover States
- Color shift: 150ms ease
- Opacity: 0.8 → 1.0 on hover
- No layout shifts

### Transitions
- Duration: 150-200ms
- Easing: ease-out for entering
- No decorative animations

### Shadows
- Minimal use of shadows
- If needed: `shadow-sm` or `shadow-md`
- Prefer border/background contrast over shadows

### Border Radius
- Cards: `rounded-lg` (8px)
- Buttons: `rounded-md` (6px)
- Inputs: `rounded-md` (6px)
- Images: `rounded-lg` (8px)

### Icons
- Library: Lucide React or Heroicons
- Size: 24px standard, 20px for inline, 32px for features
- Stroke: 1.5px or 2px consistent
- Color: inherit from parent or muted foreground

---

## Components (shadcn/ui)

### Button
- Variants: `default` (primary), `secondary`, `outline`, `ghost`, `destructive`
- Sizes: `sm`, `default`, `lg`, `icon`
- States: default, hover, active, disabled, loading

### Card
- Compound pattern: `<Card><CardHeader><CardTitle><CardDescription><CardContent><CardFooter>`
- Use for: Services, Projects, Team members

### Input / Textarea
- Labels above inputs (not placeholder-only)
- Error message below input
- Helper text for complex fields

### Navigation
- Navbar: Fixed/Sticky with blur backdrop
- Mobile: Hamburger menu with slide-in drawer

### Form
- Use React Hook Form + Zod validation
- Inline validation on blur
- Error messages near fields
- Loading state on submit

---

## Responsive Breakpoints

| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| sm | 640px | Large phones |
| md | 768px | Tablets |
| lg | 1024px | Small laptops |
| xl | 1280px | Desktops |
| 2xl | 1536px | Large desktops |

### Mobile-First Approach
- Design for mobile first
- Add tablet/desktop enhancements with `md:` and `lg:` prefixes
- Min touch target: 44x44px
- Min spacing between touch targets: 8px

---

## Accessibility Checklist

### CRITICAL
- [ ] Color contrast ≥4.5:1 for body text
- [ ] Focus rings visible on all interactive elements
- [ ] All images have alt text
- [ ] Icon-only buttons have aria-labels
- [ ] Form fields have visible labels

### HIGH
- [ ] Keyboard navigation works correctly
- [ ] Tab order matches visual order
- [ ] Reduced motion preference respected
- [ ] No horizontal scroll on mobile
- [ ] Touch targets ≥44x44px

### MEDIUM
- [ ] Error messages are clear and actionable
- [ ] Loading states provide feedback
- [ ] Headings follow h1→h6 hierarchy
- [ ] Skip to main content link

---

## Anti-Patterns (DO NOT DO)

1. ❌ Don't use emojis as icons - use Lucide/Heroicons SVG
2. ❌ Don't use gradients on large backgrounds
3. ❌ Don't use console.log in production
4. ❌ Don't hardcode colors in components - use Tailwind utilities
5. ❌ Don't create Client Components for static content
6. ❌ Don't use `any` type in TypeScript
7. ❌ Don't use console.log - use console.error for errors
8. ❌ Don't disable zoom on mobile viewport

---

## File Structure Conventions

```
src/
├── app/
│   ├── (public)/           # Landing page routes
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── admin/              # Admin routes
│   └── api/                # API routes
├── components/
│   ├── ui/                 # shadcn/ui (don't edit)
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Landing page sections
│   ├── forms/              # Form components
│   └── admin/              # Admin components
├── lib/
│   ├── db.ts
│   ├── auth.ts
│   └── utils.ts
└── types/
```

### Naming Conventions
- Components: PascalCase (`ProjectCard.tsx`)
- Hooks: camelCase with `use` prefix (`useProjects.ts`)
- Utils: camelCase (`formatDate.ts`)
- CSS classes: Tailwind utilities
- Database: snake_case (`team_members`)

---

## Google Fonts Import

```css
/* In your globals.css or layout.tsx */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
```

```tsx
// In your tailwind.config.ts
fontFamily: {
  sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
},
```

---

## CSS Variables (Optional - for theming)

```css
:root {
  --color-primary: #0F172A;
  --color-accent: #0369A1;
  --color-background: #F8FAFC;
  --color-foreground: #020617;
  --color-muted-foreground: #64748B;
  --color-border: #E2E8F0;
  --color-destructive: #DC2626;
}
```

---

## Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-07-31 | Initial design system based on PRD.md |
