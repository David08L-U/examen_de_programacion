# Track Specification: Implement Admin User Directory Cards

## Overview
Implement a high-end, responsive user directory for the Luxu Real Estate admin dashboard. This feature will provide system administrators with a visual overview of all platform users, their roles, status, and key performance metrics, following the project's minimalist luxury aesthetic.

## Functional Requirements
1. **User Directory Layout:**
   - Implement a responsive grid of user cards.
   - The layout must adapt seamlessly from mobile (single column) to desktop (multi-column/grid).
2. **User Card Details:**
   - Display core identity: Full Name, Profile Avatar, and Email.
   - Show professional identifiers: User Role (e.g., Senior Broker, Agent) and unique User ID (e.g., #USR-2941).
   - Indicate availability: Status indicators (Active, Away, Inactive).
   - Performance Metrics: Display 'Properties' count and 'Sales (YTD)' value.
3. **Role Management:**
   - Implement a "Change Role" dropdown on each card.
   - Allow admins to select a new role from a predefined list (Administrator, Broker, Agent, Viewer).
   - Include a "Suspend User" action within the role management interface.
4. **Filtering and Navigation:**
   - **Role Tabs:** Implement top-level tabs to filter the directory by user role (All Users, Agents, Brokers, Admins).
   - **Pagination:** Implement functional pagination at the bottom of the directory to manage large lists of users.

## Non-Functional Requirements
- **Design Aesthetic:** Adhere strictly to the "Minimalist Luxury" principles (generous white space, elegant typography).
- **Brand Colors:** Use the project's palette:
  - Primary (Mosque): `#006655`
  - Background (Clear Day): `#EEF6F6`
  - Text (Nordic): `#19322F`
- **Component Reusability:** Build using the existing Tech Stack (React, Tailwind CSS v4, Next.js). Utilize `shadcn/ui` components where applicable.

## Acceptance Criteria
- [ ] The user directory renders a grid of cards as per the design in `code.html`.
- [ ] Each card correctly displays name, avatar, role, status, and performance metrics.
- [ ] Clicking "Change Role" opens a dropdown with the specified role options.
- [ ] Selecting a role from the tabs correctly filters the displayed user list.
- [ ] Pagination controls allow navigating through different pages of users.
- [ ] The directory is fully responsive across mobile and desktop viewports.

## Out of Scope
- Backend API integration (use mock data for users and role updates).
- "Add User" and "Search" functionality (reserved for a future track).
- Real-time notifications or chat features from the directory.
