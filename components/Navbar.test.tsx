import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Navbar } from './Navbar';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Navbar', () => {
  it('renders the luxury brand logo', () => {
    render(<Navbar />);
    expect(screen.getByText(/LUXU/i)).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Navbar />);
    expect(screen.getByText(/Discover/i)).toBeInTheDocument();
    expect(screen.getByText(/Collections/i)).toBeInTheDocument();
    expect(screen.getByText(/Saved Homes/i)).toBeInTheDocument();
    expect(screen.getByText(/About/i)).toBeInTheDocument();
  });

  it('renders the user profile/login section', () => {
    render(<Navbar />);
    // Check for a profile icon or text
    expect(screen.getByRole('button', { name: /profile|user/i })).toBeInTheDocument();
  });
});
