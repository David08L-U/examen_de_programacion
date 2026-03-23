# Track property_form_20260322 Implementation Plan

## Phase 1: Foundation (Routing & Navigation)
- [ ] Task: Set up property form routing and standalone page structure
    - [ ] Create `app/admin/properties/add/page.tsx` and `[id]/edit/page.tsx`.
    - [ ] Implement layout with the multi-step navigation sidebar/tabs.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Foundation' (Protocol in workflow.md)

## Phase 2: Form Structure (General Information)
- [ ] Task: Write failing tests for General Information fields (Title, Description, etc.)
- [ ] Task: Implement General Information form using `React Hook Form` and `Zod`.
- [ ] Task: Integrate `shadcn/ui` components (`input`, `select`, `textarea`, `label`).
- [ ] Task: Verify form state and validation triggers for required fields.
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
