# Admin Panel & Database Sync Plan

## Current State
- Admin panel exists with projects, services, inquiries management
- Schema has projects, services, inquiries, teamMembers tables
- Team members MISSING: skills field
- Admin panel DOESN'T have: team management page
- Admin panel DOESN'T have: theme toggle
- Admin CSS: uses custom adminator-styles.css (separate from landing page)

## Requirements
1. Sync: landing page → admin panel → database
2. Team management: CRUD with photo, role, skills, bio, social links
3. Theme: admin panel should match landing page Fluent Edge theme
4. All changes auto-reflect on landing page

---

## Implementation

### Phase 1: Database Schema Enhancement
- [x] Add `skills` field to `team_members` table (text array)
- [x] Run migration (manual SQL due to network timeout)

### Phase 2: Admin Theme (Fluent Edge Sync)
- [x] Update `adminator-styles.css` to use same CSS variables as landing page
- [x] Add theme toggle button to admin sidebar
- [x] Update admin layout to use `glass-panel` styling
- [x] Sync dark mode CSS tokens between admin and landing page

### Phase 3: Team Management
- [x] Create `/api/team-members/route.ts` (GET, POST)
- [x] Create `/api/team-members/[id]/route.ts` (GET, PUT, DELETE)
- [x] Create `team-dialog.tsx` component (create/edit/delete)
- [x] Create `/admin/team` page listing all team members
- [x] Add "Team" link to admin sidebar

### Phase 4: Landing Page Updates
- [x] Update team section to show skills/bio
- [x] Ensure revalidate tags work for real-time updates
- [x] Add photo display for team members

### Phase 5: Polish
- [x] Test CRUD operations
- [x] Verify theme toggle works in admin
- [x] Verify changes sync to landing page
