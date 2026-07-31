# Admin Panel - Design Overrides

This document defines specific design rules for the Varca Tech Agency admin panel.

## Layout Structure

### Sidebar (Navigation)
- Fixed left sidebar, 256px width (desktop)
- Collapsible on tablet/mobile
- Dark background: `bg-slate-900`
- Nav items: white text, hover `bg-slate-800`
- Active state: `bg-slate-800` + left border accent

### Header
- Fixed top, height: 64px
- White background with bottom border
- Contains: Page title, user menu, notifications

### Main Content Area
- Padding: `p-6`
- Max width: 1400px for data tables
- Background: `bg-slate-50`

---

## Typography

### Page Title (H1)
- Size: 24px/1.5rem
- Weight: 600
- Color: `text-slate-900`

### Section Title (H2)
- Size: 18px/1.125rem
- Weight: 600
- Color: `text-slate-700`

### Table Headers
- Weight: 600
- Color: `text-slate-600`
- Uppercase, tracking-wide, text-xs

---

## Data Table

### Structure
```
┌─────────────────────────────────────────────────────────┐
│ Header: Search + Filters + Actions                      │
├─────────────────────────────────────────────────────────┤
│ Column 1    │ Column 2    │ Column 3    │ Actions     │
├─────────────────────────────────────────────────────────┤
│ Data        │ Data        │ Data        │ Edit | Del  │
├─────────────────────────────────────────────────────────┤
│ Data        │ Data        │ Data        │ Edit | Del  │
├─────────────────────────────────────────────────────────┤
│ Pagination: < 1 2 3 ... 10 >                           │
└─────────────────────────────────────────────────────────┘
```

### Design
- Background: white
- Border: `border-slate-200`
- Border radius: `rounded-lg`
- Row hover: `bg-slate-50`
- Cell padding: `px-4 py-3`

### Actions
- Edit: icon button (pencil) or text link
- Delete: icon button (trash) with confirmation dialog
- View: optional eye icon

### Status Badges
- Active/Published: `bg-green-100 text-green-800`
- Draft: `bg-yellow-100 text-yellow-800`
- Inactive: `bg-slate-100 text-slate-800`

---

## Forms

### Layout
- Single column or two-column on desktop
- Field groups with visual separation
- Max width: 600px for form width

### Fields
- Label: above input, weight 500, `text-slate-700`
- Input: `border-slate-300`, focus `border-sky-500 ring-sky-500`
- Height: 40px minimum
- Error: red border + error message below

### Textarea
- Min height: 120px
- Resizable vertically only

### Select
- Native select or custom dropdown
- Placeholder: "Select option..."

### Submit Button
- Primary: `bg-sky-700`, hover `bg-sky-800`
- Loading state with spinner

---

## Cards (Dashboard)

### Stats Cards
- Grid: 4 columns desktop, 2 tablet, 1 mobile
- Icon: left side, colored background circle
- Value: large number, weight 600
- Label: muted color
- Trend: optional, green up / red down arrow

### Example
```
┌──────────────────────────┐
│ 📊  Total Inquiries      │
│                          │
│     156                  │
│     +12% from last month │
└──────────────────────────┘
```

---

## Modals / Dialogs

### Overlay
- Background: `bg-black/50`
- Backdrop blur: `backdrop-blur-sm`

### Dialog
- Centered
- Max width: `max-w-md`
- Background: white
- Border radius: `rounded-xl`
- Padding: `p-6`

### Confirmation Dialog
- Title: weight 600
- Description: muted text
- Actions: Cancel (secondary) + Confirm (destructive for delete)

---

## Navigation Items

### Sidebar Menu
- Dashboard: `LayoutDashboard` (Lucide)
- Inquiries: `MessageSquare`
- Projects: `FolderKanban`
- Services: `Briefcase`
- Team: `Users`
- Settings: `Settings`

### Active State
- Background: `bg-slate-800`
- Left border: 3px `border-sky-500`
- Text: white

---

## Responsive Behavior

### Tablet (768px-1023px)
- Sidebar: collapsible with hamburger
- Tables: horizontal scroll enabled
- Cards: 2 columns

### Mobile (<768px)
- Sidebar: drawer/menu overlay
- Tables: card view or horizontal scroll
- Forms: single column
- Stats: 1 column

---

## Empty States

### Design
- Centered content
- Icon: large, muted color
- Title: weight 500
- Description: muted text
- CTA button if applicable

### Example
```
┌────────────────────────────────┐
│                                │
│     📁                         │
│                                │
│   No projects yet              │
│   Create your first project   │
│   to get started              │
│                                │
│   [Create Project]             │
│                                │
└────────────────────────────────┘
```

---

## Loading States

### Table Loading
- Skeleton rows with shimmer animation
- 5-10 skeleton rows

### Page Loading
- Full page spinner OR
- Top progress bar

---

## Error States

### Form Error
- Red border on field
- Error message below: `text-red-600`, text-sm
- Icon: exclamation circle

### API Error
- Toast notification OR
- Inline error banner
- Retry action available

---

## Tailwind Classes Reference

### Sidebar
- `w-64` width
- `bg-slate-900` background
- `text-white` text
- `hover:bg-slate-800` hover state
- `bg-slate-800` active state

### Header
- `h-16` height
- `bg-white` background
- `border-b border-slate-200` border

### Table
- `bg-white` background
- `border border-slate-200` border
- `rounded-lg` radius

### Form Input
- `h-10` height
- `border border-slate-300` border
- `focus:ring-2 focus:ring-sky-500` focus
- `rounded-md` radius
