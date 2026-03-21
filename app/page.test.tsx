import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Home from './page';

// Mock components to isolate page integration testing
vi.mock('@/components/Hero', () => ({
  Hero: ({ onOpenFilters }: any) => <div data-testid="hero-mock">Hero Mock</div>,
}));

vi.mock('@/components/PropertyGrid', () => ({
  PropertyGrid: ({ properties, title }: any) => (
    <div data-testid="property-grid-mock">
      <h2>{title}</h2>
      <span>Count: {properties.length}</span>
    </div>
  ),
}));

describe('Home Page', () => {
  it('renders Hero and PropertyGrid components', () => {
    render(<Home />);
    expect(screen.getByTestId('hero-mock')).toBeInTheDocument();
    expect(screen.getByTestId('property-grid-mock')).toBeInTheDocument();
  });

  it('renders the featured properties title', () => {
    render(<Home />);
    expect(screen.getByText(/Featured Properties/i)).toBeInTheDocument();
  });
});
