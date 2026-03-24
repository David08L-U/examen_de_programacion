import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PropertyDetailsPage from './page';

describe('PropertyDetailsPage', () => {
  it('renders a placeholder for the property details page with ID 1', async () => {
    // We mock the params for a dynamic route
    const params = Promise.resolve({ id: '1' });
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    expect(screen.getByText(/Property Details - 1/i)).toBeInTheDocument();
  });

  it('renders a placeholder for the property details page with ID 99', async () => {
    // We mock the params for a dynamic route
    const params = Promise.resolve({ id: '99' });
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    expect(screen.getByText(/Property Details - 99/i)).toBeInTheDocument();
  });

  it('renders the Navbar and Footer', async () => {
    const params = Promise.resolve({ id: '1' });
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument(); // Typical for <footer>
  });
});
