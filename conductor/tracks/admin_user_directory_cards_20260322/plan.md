# Implementation Plan: Admin User Directory Cards

## Phase 1: Foundation (Data & Basic Card)
- [ ] Task: Define mock user data structure and constants.
- [ ] Task: Write failing tests for the `UserCard` component.
- [ ] Task: Implement the `UserCard` component with "Minimalist Luxury" styling.
    - [ ] Display name, avatar, role, and status.
    - [ ] Show performance metrics (Properties, Sales YTD).
    - [ ] Apply brand colors: Mosque, Nordic, and Clear Day.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Foundation' (Protocol in workflow.md)

## Phase 2: Layout & Directory Container
- [ ] Task: Write failing tests for the responsive `UserDirectoryGrid`.
- [ ] Task: Implement the `UserDirectoryGrid` component.
    - [ ] Responsive grid (1 col mobile, 3+ col desktop).
    - [ ] Integrate `UserCard` components.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Layout' (Protocol in workflow.md)

## Phase 3: Role Management & Filtering
- [ ] Task: Write failing tests for Role Tabs filtering.
- [ ] Task: Implement `RoleTabs` component and filtering logic.
- [ ] Task: Write failing tests for the "Change Role" dropdown.
- [ ] Task: Implement `RoleDropdown` with "Suspend User" action.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Interactivity' (Protocol in workflow.md)

## Phase 4: Pagination & Mobile Polish
- [ ] Task: Write failing tests for the `DirectoryPagination` component.
- [ ] Task: Implement `DirectoryPagination` component.
- [ ] Task: Final responsive behavior check and dark mode support.
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Final Polish' (Protocol in workflow.md)
