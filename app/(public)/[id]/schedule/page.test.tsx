import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ScheduleViewingPage from './page';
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

describe('ScheduleViewingPage', () => {
  it('renders the page title, back link, and property details', async () => {
    const property = mockProperties[0];
    const params = Promise.resolve({ id: property.id });
    const Page = await ScheduleViewingPage({ params });
    render(Page);
    
    expect(screen.getByText(/Schedule a Viewing/i)).toBeInTheDocument();
    const backLink = screen.getByRole('link', { name: /Back to property details/i });
    expect(backLink).toHaveAttribute('href', `/${property.id}`);
    
    // Check for property details (summary card placeholder content for now)
    expect(screen.getByText(property.title)).toBeInTheDocument();
  });

  it('calls notFound() for invalid ID', async () => {
    const params = Promise.resolve({ id: 'non-existent' });
    await ScheduleViewingPage({ params });
    expect(notFound).toHaveBeenCalled();
  });
});
