import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { PropertyActions } from './PropertyActions';

// Mock next/navigation
const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

describe('PropertyActions', () => {
  it('renders the action buttons', () => {
    render(<PropertyActions propertyId="1" />);
    expect(screen.getByRole('button', { name: /Schedule Visit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Contact Agent/i })).toBeInTheDocument();
  });

  it('navigates to the schedule route when "Schedule Visit" is clicked', () => {
    render(<PropertyActions propertyId="1" />);
    const scheduleButton = screen.getByRole('button', { name: /Schedule Visit/i });
    fireEvent.click(scheduleButton);
    expect(pushMock).toHaveBeenCalledWith('/1/schedule');
  });

  it('alerts when "Contact Agent" is clicked', () => {
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<PropertyActions propertyId="1" />);
    const contactButton = screen.getByRole('button', { name: /Contact Agent/i });
    fireEvent.click(contactButton);
    expect(alertMock).toHaveBeenCalledWith('Contact feature coming soon');
    alertMock.mockRestore();
  });
});
