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
  it('renders the page title and back link', async () => {
    const params = Promise.resolve({ id: 'test-property-123' });
    const Page = await ScheduleViewingPage({ params });
    render(Page);
    
    expect(screen.getByText(/Schedule a Viewing/i)).toBeInTheDocument();
    const backLink = screen.getByRole('link', { name: /Back to property details/i });
    expect(backLink).toHaveAttribute('href', '/test-property-123');
  });
});
