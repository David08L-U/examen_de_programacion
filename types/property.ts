export type PropertyType = 'Residential' | 'Commercial' | 'Land' | 'Industrial' | 'Villa' | 'Penthouse' | 'House';

export type ListingStatus = 'FOR SALE' | 'FOR RENT' | 'Exclusive' | 'New Arrival' | 'Featured';

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  address: string;
  type: PropertyType;
  status: ListingStatus;
  bedrooms: number;
  bathrooms: number;
  area: number;
  yearBuilt?: number;
  parking?: number;
  images: string[];
  description: string;
  amenities: string[];
  isFeatured?: boolean;
}

export interface PropertyFilter {
  location?: string;
  type?: PropertyType;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  amenities?: string[];
}
