# Implementation Plan: Connect Home Page to Supabase

## Phase 1: Database and Schema Updates
- [ ] Task: Create Supabase migration for `testimonials` table and seed data
- [ ] Task: Conductor - User Manual Verification 'Database and Schema Updates' (Protocol in workflow.md)

## Phase 2: Data Fetching Functions
- [ ] Task: Create `lib/home-server.ts` with SSR functions (`getFeaturedProperties`, `getRecentProperties`, `getCategories`, `getTestimonials`)
- [ ] Task: Write unit tests for `lib/home-server.ts`
- [ ] Task: Conductor - User Manual Verification 'Data Fetching Functions' (Protocol in workflow.md)

## Phase 3: UI Integration (Home Page)
- [ ] Task: Create a generic loading spinner component (`components/ui/spinner.tsx`)
- [ ] Task: Update `app/(public)/page.tsx` to use SSR data fetching with React Suspense
- [ ] Task: Integrate `Featured Properties`, `Recent Properties`, `Categories`, and `Testimonials` into the home page UI
- [ ] Task: Conductor - User Manual Verification 'UI Integration' (Protocol in workflow.md)