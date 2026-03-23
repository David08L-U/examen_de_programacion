# Track property_form_20260322 Implementation Plan

## Phase 1: Foundation (Routing & Navigation) [checkpoint: 3c8119e]
- [x] Task: Install identified shadcn/ui components (4833d3c)
    - [ ] Run `npx shadcn@latest add card input textarea select button label checkbox avatar breadcrumb separator form`.
- [x] Task: Set up property form routing and standalone page structure (bc886bf)
    - [ ] Create `app/admin/properties/add/page.tsx` and `[id]/edit/page.tsx`.
    - [ ] Implement layout with the breadcrumb navigation and Header.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Foundation' (Protocol in workflow.md)

## Phase 2: Form Structure (Basic & Details)
- [ ] Task: Write failing tests for Basic Information and Details sections.
- [ ] Task: Implement "Basic Information" card (Title, Price, Status, Type).
- [ ] Task: Implement "Location" card (Address input and Preview placeholder).
- [ ] Task: Implement "Details" card (Area, Year Built, Bedrooms, Bathrooms, Parking, Amenities).
- [ ] Task: Setup `React Hook Form` with `Zod` schema for all fields.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Form Structure' (Protocol in workflow.md)

## Phase 3: Visual Components (Photos & Layout)
- [ ] Task: Write failing tests for Photos section and Drag-and-Drop UI.
- [ ] Task: Implement "Drag and Drop" mock UI for image management.
- [ ] Task: Add Pricing and Amenities form sections.
- [ ] Task: Apply "Minimalist Luxury" styling (white space, typography, brand colors).
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Visual Components' (Protocol in workflow.md)

## Phase 4: Integration & Mobile Polish
- [ ] Task: Connect all form sections to the main form state.
- [ ] Task: Write end-to-end tests for a complete property submission flow.
- [ ] Task: Verify responsive behavior on tablet and desktop.
- [ ] Task: Final dark mode support check.
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Integration & Mobile Polish' (Protocol in workflow.md)
