import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PropertyDetailsPage from './page';
import { mockProperties } from '@/lib/mock-data';

// Mock next/navigation
vi.mock('next/navigation', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/navigation')>();
  return {
    ...actual,
    notFound: vi.fn(),
    usePathname: vi.fn(() => '/'),
  };
});

import { notFound } from 'next/navigation';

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

  it('calls notFound() for an invalid ID', async () => {
    const params = Promise.resolve({ id: 'non-existent-id' });
    await PropertyDetailsPage({ params });
    
    expect(notFound).toHaveBeenCalled();
  });

  it('renders the Navbar and Footer', async () => {
    const params = Promise.resolve({ id: '1' });
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('triggers an alert when clicking "Schedule Visit"', async () => {
    const property = mockProperties[0];
    const params = Promise.resolve({ id: property.id });
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
    
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    const scheduleButton = screen.getByRole('button', { name: /Schedule Visit/i });
    scheduleButton.click();
    
    expect(alertMock).toHaveBeenCalledWith('Booking feature coming soon');
    alertMock.mockRestore();
  });

  it('triggers an alert when clicking "Contact Agent"', async () => {
    const property = mockProperties[0];
    const params = Promise.resolve({ id: property.id });
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
    
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    const contactButton = screen.getByRole('button', { name: /Contact Agent/i });
    contactButton.click();
    
    expect(alertMock).toHaveBeenCalledWith('Contact feature coming soon');
    alertMock.mockRestore();
  });
});
