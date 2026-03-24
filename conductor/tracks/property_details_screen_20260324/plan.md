# Implementation Plan: Property Details Screen

## Objective
Implement a dedicated property details page as a dynamic route (`/properties/[id]`) using existing mock data and following the approved specification.

## Key Files & Context
- `app/properties/[id]/page.tsx`: Main entry point for the property details page.
- `lib/mock-data.ts`: Source of truth for property listings.
- `components/PropertyCard.tsx`: Navigation source to this new page.
- `workflow.md`: Reference for TDD and phase completion protocols.

## Implementation Steps

### Phase 1: Setup & Routing [checkpoint: 45cf41d]
- [x] Task: Create the dynamic route directory `app/properties/[id]/` and a placeholder `page.tsx`. 318dddd
- [x] Task: Update `PropertyCard.tsx` (or its wrapper) to link to the new dynamic route. 6088726
- [x] Task: Write tests to verify the route is accessible and receives the correct `id` parameter. 8a3fc5f
- [x] Task: Implement basic layout (Navbar, Footer) on the new page to pass tests. 8f17aa6
- [x] Task: Conductor - User Manual Verification 'Phase 1: Setup & Routing' (Protocol in workflow.md) 45cf41d

### Phase 2: Data Fetching & State [checkpoint: 67fb842]
- [x] Task: Write tests for the data retrieval logic (fetching by ID from `mock-data.ts`). 7bf8833
- [x] Task: Implement the data fetching logic and handle "not found" states. 7bf8833
- [x] Task: Write tests to ensure the page displays a "not found" state for invalid IDs. 55c55c4
- [x] Task: Implement the error/404 handling UI to pass tests. 67fb842
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Data Fetching & State' (Protocol in workflow.md)

### Phase 3: UI Implementation (Core Details)
- [ ] Task: Ensure required shadcn/ui components are installed (`card`, `button`, `badge`, `avatar`, `separator`, `aspect-ratio`, `skeleton`).
- [ ] Task: Write tests for the Image Gallery component (initial render).
- [ ] Task: Implement the Image Gallery (Main image + horizontal scroll list).
- [ ] Task: Write tests for the Header and Features Grid (price, title, beds, baths, area).
- [ ] Task: Implement Header and Features Grid using project styling.
- [ ] Task: Write tests for the "About this home" section.
- [ ] Task: Implement the Description/About section.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: UI Implementation (Core Details)' (Protocol in workflow.md)

### Phase 4: Interactivity & Final Polish
- [ ] Task: Write tests for the action buttons ("Schedule Visit", "Contact Agent") click handlers.
- [ ] Task: Implement placeholder interactions (toasts/alerts) for action buttons.
- [ ] Task: Verify mobile responsiveness and accessibility (ARIA labels).
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Interactivity & Final Polish' (Protocol in workflow.md)

## Verification & Testing
- **Unit Tests:** Data retrieval, component rendering, error states.
- **Integration Tests:** Navigation from Home to Details page, dynamic route parameter handling.
- **Manual Verification:** (Follow the protocol defined in `workflow.md` for each phase).
