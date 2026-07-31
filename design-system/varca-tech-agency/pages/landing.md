# Landing Page - Design Overrides

This document defines specific design rules for the Varca Tech Agency landing page.

## Hero Section

### Layout
- Full viewport height on desktop (`min-h-screen` or `min-h-[90vh]`)
- Centered content with gradient background overlay
- Background: subtle gradient from slate-50 to white OR dark section with navy

### Typography
- H1: 48px/3rem on desktop, 36px/2.25rem on mobile
- Weight: 700 (bold)
- Max width: 800px for readability
- Line height: 1.1 for impact

### CTA Button
- Primary: `sky-700` background, white text
- Size: `lg` (large) - 44px+ height
- Hover: `sky-800`
- Shadow: `shadow-lg` for elevation

### Sub-elements
- Tagline/overline: `text-sky-700`, uppercase, tracking-wide
- Subtitle: `text-slate-600`, max-width 600px

---

## About Section

### Layout
- Two-column on desktop (text + image)
- Single column on mobile
- Image with rounded corners (`rounded-xl`)
- Adequate padding: `py-20` or `py-24`

### Typography
- H2: 36px/2.25rem, weight 600
- Body: 18px, `text-slate-600`, line-height 1.7

---

## Services Section

### Layout
- Section title centered
- 3-column grid on desktop (3 cards)
- 2-column on tablet
- Single column on mobile
- Gap: `gap-6` or `gap-8`

### Card Design
- White background
- Border: `border-slate-200`
- Padding: `p-6`
- Border radius: `rounded-lg`
- Icon: 48px, `text-sky-700`
- Title: `text-xl`, weight 600
- Hover: subtle lift with `hover:-translate-y-1` + `shadow-md`

### Service Icons (Lucide)
- Web Design: `Monitor` or `Layout`
- Mobile Apps: `Smartphone`
- Branding: `Palette` or `Sparkles`
- UI/UX: `Layers` or `Figma`
- Backend/API: `Server` or `Database`
- Maintenance: `Wrench` or `Settings`

---

## Projects/Portfolio Section

### Layout
- Section title left-aligned
- Grid: 3 columns desktop, 2 tablet, 1 mobile
- Masonry-style or uniform card grid

### Card Design
- Image: aspect-video or 16:9 ratio
- Overlay on hover with project name
- Category badge: `bg-sky-100`, `text-sky-800`
- Title below image: weight 600

### Hover Effect
- Scale image: `scale-105`
- Overlay: dark with opacity
- Smooth transition: 300ms

---

## Team Section

### Layout
- Section title centered
- Grid: 4 columns desktop, 2 tablet, 1 mobile
- Circular or rounded-square avatars

### Card Design
- Avatar: 120px or 150px, `rounded-full`
- Name: weight 600
- Role: muted foreground color
- Optional: social links with icon buttons

---

## Contact Section

### Layout
- Two-column: form + contact info
- Single column on mobile
- Background: dark (`bg-slate-900`) for contrast

### Form Design
- Labels above inputs (white text on dark bg)
- Input: white background, dark text
- Border: subtle on focus
- Button: full width on mobile

### Contact Info
- Icon + text pattern
- Phone, Email, Address
- Social media links

---

## Footer

### Layout
- Multi-column on desktop
- Logo + tagline
- Navigation links
- Social links
- Copyright

### Typography
- Small text, muted foreground
- Links: hover underline or color change

---

## Animation Specifications

### Page Load
- Fade in: 400ms ease-out
- Stagger: 100ms between elements

### Scroll Animations
- Use Intersection Observer
- Fade up on enter: `opacity-0` → `opacity-100`, `translateY-20` → `translateY-0`
- Duration: 600ms
- Easing: ease-out

### Hover States
- Buttons: 150ms color/scale
- Cards: 200ms shadow/transform
- Links: 150ms color

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Tailwind Classes Reference

### Colors
- Primary: `slate-900` (#0F172A)
- Accent: `sky-700` (#0369A1)
- Background: `slate-50` (#F8FAFC)
- Text: `slate-950` / `slate-600` / `slate-500`

### Spacing
- Section padding: `py-20` (80px) desktop, `py-12` mobile
- Card padding: `p-6`
- Gap: `gap-6` or `gap-8`

### Typography
- Heading: `font-bold`, `tracking-tight`
- Body: `text-slate-600`, `leading-relaxed`
