import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ScheduleViewingPage from './page';

// Mock next/navigation
vi.mock('next/navigation', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/navigation')>();
  return {
    ...actual,
    notFound: vi.fn(),
    usePathname: vi.fn(() => '/'),
  };
});

describe('ScheduleViewingPage', () => {
  it('renders the page title and displays the property ID', async () => {
    const params = Promise.resolve({ id: 'test-property-123' });
    const Page = await ScheduleViewingPage({ params });
    render(Page);
    
    expect(screen.getByText(/Schedule a Viewing/i)).toBeInTheDocument();
    expect(screen.getByText(/Property ID: test-property-123/i)).toBeInTheDocument();
  });
});
