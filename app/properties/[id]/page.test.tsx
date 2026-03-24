import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PropertyDetailsPage from './page';

describe('PropertyDetailsPage', () => {
  it('renders a placeholder for the property details page', async () => {
    // We mock the params for a dynamic route
    const params = Promise.resolve({ id: '1' });
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    expect(screen.getByText(/Property Details/i)).toBeInTheDocument();
  });
});
