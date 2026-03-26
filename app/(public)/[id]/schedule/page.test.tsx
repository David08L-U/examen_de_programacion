import { render, screen, fireEvent, waitFor } from '@testing-library/react';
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
    useParams: vi.fn(() => ({ id: '1' })),
  };
});

import { notFound, useParams } from 'next/navigation';

describe('ScheduleViewingPage', () => {
  it('renders correctly and allows interaction', async () => {
    const property = mockProperties[0];
    (useParams as any).mockReturnValue({ id: property.id });
    
    render(<ScheduleViewingPage />);
    
    expect(screen.getByText(/Schedule a Viewing/i)).toBeInTheDocument();
    expect(screen.getByText(property.title)).toBeInTheDocument();
    
    // Check Calendar is rendered (at least one day)
    expect(screen.getByText('8')).toBeInTheDocument();
    
    // Check Time slots
    expect(screen.getByText('09:00 AM')).toBeInTheDocument();
    
    // Check Textarea
    const textarea = screen.getByPlaceholderText(/Any specific questions or requests?/i);
    fireEvent.change(textarea, { target: { value: 'Looking forward to it!' } });
    expect((textarea as HTMLTextAreaElement).value).toBe('Looking forward to it!');
  });

  it('submits the form successfully', async () => {
    const property = mockProperties[0];
    (useParams as any).mockReturnValue({ id: property.id });
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
    
    render(<ScheduleViewingPage />);
    
    const submitButton = screen.getByRole('button', { name: /Confirm Visit/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(alertMock).toHaveBeenCalledWith(expect.stringContaining('Visit scheduled successfully'));
    });
    
    alertMock.mockRestore();
  });

  it('calls notFound() for invalid ID', async () => {
    (useParams as any).mockReturnValue({ id: 'non-existent' });
    render(<ScheduleViewingPage />);
    expect(notFound).toHaveBeenCalled();
  });
});
