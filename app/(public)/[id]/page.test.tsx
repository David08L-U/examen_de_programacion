import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PropertyDetailsPage from './page';
import { mockProperties } from '@/lib/mock-data';

// Mock next/navigation
const pushMock = vi.fn();
vi.mock('next/navigation', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/navigation')>();
  return {
    ...actual,
    notFound: vi.fn(),
    usePathname: vi.fn(() => '/'),
    useRouter: () => ({
      push: pushMock,
    }),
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

  it('triggers navigation when clicking "Schedule Visit"', async () => {
    const property = mockProperties[0];
    const params = Promise.resolve({ id: property.id });
    
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    const scheduleButton = screen.getByRole('button', { name: /Schedule Visit/i });
    scheduleButton.click();
    
    expect(pushMock).toHaveBeenCalledWith(`/${property.id}/schedule`);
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
