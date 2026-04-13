# Specification: Connect Home Page to Supabase

## Overview
This track integrates the main landing page (`/`) of Luxu Real Estate with the Supabase backend. It replaces static mock data with dynamic data fetched directly from the database using Server-Side Rendering (SSR) and Loading Spinners. 

## Functional Requirements
1. **Featured Properties Integration:**
    - Fetch properties marked as `isFeatured = true` (or equivalent status) from Supabase.
    - Display the properties using existing UI components on the home page.
2. **Recent Listings Integration:**
    - Fetch the most recently added properties (ordered by `created_at` descending).
    - Display them in a dedicated section.
3. **Categories Integration:**
    - Fetch property categories from the database (e.g., from the `categories` table).
    - Display category links or cards on the home page to allow quick filtering.
4. **Testimonials Integration:**
    - Fetch user testimonials from the database.
    - *Note: If a `testimonials` table does not exist, a simple migration will be required to create and seed it.*
    - Display testimonials in a carousel or grid on the home page.

## Non-Functional Requirements
- **Data Fetching Strategy:** Utilize Server-Side Rendering (SSR) via Next.js App Router server components. Data fetching functions should be located in the `lib/` directory (e.g., `lib/home-server.ts`).
- **Loading States:** Implement loading spinners (e.g., using `Suspense` boundaries in React 19) while data is being fetched or streamed.
- **Error Handling:** Gracefully handle database connection errors or empty results (e.g., show a friendly message if no featured properties are available).

## Acceptance Criteria
- Home page successfully loads all sections (Featured, Recent, Categories, Testimonials) from Supabase.
- Featured properties match the database flags.
- Recent listings accurately reflect the newest properties.
- A loading spinner is visible during data fetching if utilizing React Suspense.
- The UI matches the existing minimalist luxury design principles.

## Out of Scope
- Detailed property page implementation (e.g., `/properties/[id]`).
- Advanced search and filtering logic on the home page.
- User profile updates or authentication flows.