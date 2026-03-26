# Specification: Schedule a Viewing Screen

## Overview
Implement a dedicated screen for users to schedule a physical tour of a property. This feature will include a summary of the selected property, agent information, a date picker, time slot selection, and an optional message field. The screen will follow the project's minimalist luxury aesthetic and use standard `shadcn/ui` components.

## User Stories
- As a potential buyer, I want to select a date and time to visit a property.
- As a user, I want to see a summary of the property I am interested in while scheduling.
- As a user, I want to provide a message to the agent with specific questions or requests.
- As a user, I want to receive a confirmation message once the visit is scheduled.

## Functional Requirements
- **Route:** Implement as a dynamic route at `/properties/[id]/schedule` or a similar structure (accessible from the property details page).
- **Property Summary:** Display a card with property image, title, location, price, beds, baths, and area.
- **Agent Info:** Display the hosted agent's name and avatar.
- **Date Selection:** Use the `shadcn/ui` Calendar component to pick a date.
- **Time Selection:** Provide a grid of pre-defined time slots (e.g., 09:00 AM, 10:00 AM, etc.).
- **Validation:**
    - Mandatory: Date and Time selection.
    - Optional: Message for the agent.
    - Integration: Use `React Hook Form` and `Zod` for form management.
- **Confirmation:** On submission, show a success toast or alert. No backend persistence is required for this track.

## Non-Functional Requirements
- **Design:** Consistent with the "Minimalist Luxury" design system (Nordic palette).
- **Responsive:** Fluid layout optimized for mobile and desktop viewports.
- **Accessibility:** Ensure all interactive elements are keyboard accessible and have proper labels.

## Acceptance Criteria
- [ ] Users can navigate to the "Schedule a Viewing" screen from a property details page.
- [ ] All property details (from `mock-data.ts`) are correctly displayed in the summary.
- [ ] Users cannot confirm a visit without selecting both a date and a time.
- [ ] A success message is displayed upon successful form submission.
- [ ] The "Cancel" button returns the user to the property details page.

## Out of Scope
- Backend API integration.
- Real-time calendar availability (use static mock time slots).
- Multi-agent selection (hardcoded to Sarah Jenkins or the assigned agent in mock data).
- Persistent visit history.
