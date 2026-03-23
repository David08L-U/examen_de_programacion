# Track property_form_20260322 Specification

## Overview
Implement a high-end property creation and editing interface for Luxu Real Estate admins. This standalone page will feature a multi-step form structure (General, Photos, Pricing, etc.) following the project's minimalist luxury aesthetic.

## Functional Requirements
1. **Property Navigation:** A sidebar or tabbed navigation providing access to different form sections: General, Photos, Pricing, and Amenities.
2. **General Information Section:**
   - Input for Title, Description, and Address.
   - Dropdown for Property Type (House, Villa, etc.) and Status (Available, Sold).
   - Inputs for Beds, Baths, and Area (sqft).
3. **Photo Management:**
   - A mock drag-and-drop area for image uploads with high-quality styling.
   - Placeholder support for multiple images.
4. **Form Validation & Management:**
   - Use `React Hook Form` and `Zod` for schema-based validation and state management.
   - Ensure clear error messaging for required fields.
5. **Standalone Admin Page:**
   - Route to `/admin/properties/add` or `/admin/properties/[id]/edit`.

## Non-Functional Requirements
- **Minimalist Luxury:** Consistent typography, generous white space, and brand colors (Mosque, Clear Day).
- **Responsive:** Fluid layout for desktop and tablet viewports.
- **Component Reusability:** Utilize and extend existing `shadcn/ui` components (`input`, `select`, `label`, `card`).

## Acceptance Criteria
- [ ] Users can navigate between form sections.
- [ ] Validations trigger for incorrect or missing inputs.
- [ ] The "Drag and Drop" UI visually accepts mock uploads.
- [ ] Form submission logs valid JSON output to the console.

## Out of Scope
- Backend implementation (this track focuses on UI and client-side logic).
- Real image processing or cloud storage integration.
