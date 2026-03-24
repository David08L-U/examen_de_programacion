import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PropertyDetailsPage from './page';
import { mockProperties } from '@/lib/mock-data';

describe('PropertyDetailsPage', () => {
  it('renders property details for a valid ID from mock data', async () => {
    const property = mockProperties[0];
    const params = Promise.resolve({ id: property.id });
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    expect(screen.getByText(property.title)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(property.location, 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(property.price.toLocaleString(), 'i'))).toBeInTheDocument();
  });

  it('renders the Navbar and Footer', async () => {
    const params = Promise.resolve({ id: '1' });
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument(); // Typical for <footer>
  });
});
