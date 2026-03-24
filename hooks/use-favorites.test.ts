import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useFavorites } from './use-favorites';
import * as mockData from '@/lib/mock-data';
import { Property } from '@/types/property';

// Mock the getFavorites function
vi.spyOn(mockData, 'getFavorites').mockReturnValue([
  { id: '1', title: 'Prop 1', price: 100 } as unknown as Property,
  { id: '2', title: 'Prop 2', price: 300 } as unknown as Property,
  { id: '3', title: 'Prop 3', price: 200 } as unknown as Property,
]);

describe('useFavorites', () => {
  it('initializes with mock favorites', () => {
    const { result } = renderHook(() => useFavorites());
    expect(result.current.favorites.length).toBe(3);
  });

  it('removes a favorite by id', () => {
    const { result } = renderHook(() => useFavorites());
    
    act(() => {
      result.current.removeFavorite('2');
    });

    expect(result.current.favorites.length).toBe(2);
    expect(result.current.favorites.find(f => f.id === '2')).toBeUndefined();
  });

  it('sorts favorites by price ascending', () => {
    const { result } = renderHook(() => useFavorites());
    
    act(() => {
      result.current.sortFavorites('price_asc');
    });

    expect(result.current.favorites[0].id).toBe('1');
    expect(result.current.favorites[1].id).toBe('3');
    expect(result.current.favorites[2].id).toBe('2');
  });
  
  it('sorts favorites by price descending', () => {
    const { result } = renderHook(() => useFavorites());
    
    act(() => {
      result.current.sortFavorites('price_desc');
    });

    expect(result.current.favorites[0].id).toBe('2');
    expect(result.current.favorites[1].id).toBe('3');
    expect(result.current.favorites[2].id).toBe('1');
  });
});
