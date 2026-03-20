export type PropertyType = 'House' | 'Apartment' | 'Villa' | 'Penthouse' | 'Condo' | 'Townhouse'

export type ListingStatus = 'FOR SALE' | 'FOR RENT' | 'Exclusive' | 'New Arrival'

export interface Property {
  id: string
  title: string
  price: number
  location: string
  address: string
  type: PropertyType
  status: ListingStatus
  beds: number
  baths: number
  sqft: number
  image: string
  description?: string
  amenities?: string[]
}

export interface SearchFilters {
  location?: string
  minPrice?: number
  maxPrice?: number
  propertyType?: PropertyType | 'All'
  beds?: number
  baths?: number
  amenities?: string[]
}
