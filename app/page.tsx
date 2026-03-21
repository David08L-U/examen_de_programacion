'use client';

import { useState, useMemo } from 'react';
import { Hero } from '@/components/Hero';
import { PropertyGrid } from '@/components/PropertyGrid';
import { mockProperties } from '@/lib/mock-data';
import { PropertyFilter } from '@/types/property';

export default function Home() {
  const [filters, setFilters] = useState<Partial<PropertyFilter>>({});

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Location filter
      if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
      // Type filter
      if (filters.type && property.type !== filters.type) {
        return false;
      }
      // Price range
      if (filters.minPrice && property.price < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice && property.price > filters.maxPrice) {
        return false;
      }
      // Bedrooms
      if (filters.bedrooms && property.bedrooms < filters.bedrooms) {
        return false;
      }
      // Bathrooms
      if (filters.bathrooms && property.bathrooms < filters.bathrooms) {
        return false;
      }
      // Amenities
      if (filters.amenities && filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity => 
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }
      
      return true;
    });
  }, [filters]);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero onFiltersChange={setFilters} />
      <div id="results">
        <PropertyGrid 
          properties={filteredProperties} 
          title="Featured Properties" 
          subtitle="Discover our curated selection of exclusive luxury homes and commercial spaces."
        />
      </div>
      
      {/* Additional sections can be added here (e.g., About Us, Testimonials) */}
      <section className="bg-muted/30 py-20 border-t">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to find your dream space?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our expert advisors are ready to help you navigate the world's most exclusive real estate markets.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold">
              Contact an Advisor
            </button>
            <button className="bg-background border px-8 py-3 rounded-full font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
