import { useState, useCallback } from 'react';
import { Property } from '@/types/property';
import { getFavorites } from '@/lib/mock-data';

export type SortOption = 'date_desc' | 'price_asc' | 'price_desc';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Property[]>(getFavorites());

  const removeFavorite = useCallback((id: string) => {
    setFavorites((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const sortFavorites = useCallback((option: SortOption) => {
    setFavorites((prev) => {
      const sorted = [...prev];
      switch (option) {
        case 'price_asc':
          return sorted.sort((a, b) => a.price - b.price);
        case 'price_desc':
          return sorted.sort((a, b) => b.price - a.price);
        case 'date_desc':
        default:
          return sorted; // Assume default mock order is latest
      }
    });
  }, []);

  return {
    favorites,
    removeFavorite,
    sortFavorites,
  };
}
