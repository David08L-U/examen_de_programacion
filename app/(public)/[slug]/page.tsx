import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PropertyGallery } from '@/components/PropertyGallery';
import { PropertyHeader } from '@/components/PropertyHeader';
import { PropertyDescription } from '@/components/PropertyDescription';
import { PropertyActions } from '@/components/PropertyActions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Property } from '@/types/property';

export default async function PropertyDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  
  // Try fetching by slug first, then by id if it's a UUID
  let query = supabase.from('properties').select('*');
  
  const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);
  
  if (isUUID) {
    query = query.or(`slug.eq.${slug},id.eq.${slug}`);
  } else {
    query = query.eq('slug', slug);
  }

  const { data: propertyData, error } = await query.single();

  if (error || !propertyData) {
    notFound();
    return null;
  }

  // Map database data to Property type
  const property = propertyData as unknown as Property;
  
  // Mapbox static image fallback with property coordinates
  const mapUrl = property.latitude && property.longitude 
    ? `https://api.mapbox.com/styles/v1/mapbox/light-v10/static/pin-s+ff4444(${property.longitude},${property.latitude})/${property.longitude},${property.latitude},12,0/400x400?access_token=pk.eyJ1IjoibW9ja3VzZXIiLCJhIjoiY2t4YmZ4YmZ4MGJ4ZzJybzJ4ZzJybzJ4eiJ9`
    : `https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-122.143,37.441,12,0/400x400?access_token=mock`;

  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      <main className="flex-1 container mx-auto py-28 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column - Main Content (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            <PropertyGallery images={property.images} title={property.title} />
            <PropertyHeader property={property} />
            <PropertyDescription description={property.description} />
          </div>

          {/* Right Column - Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-28 space-y-6">
              {/* Agent Card */}
              <div className="bg-background rounded-2xl p-6 shadow-sm space-y-6 border border-border">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-2 border-primary/10">
                    <AvatarImage src="https://i.pravatar.cc/150?u=sarah" alt="Sarah Jenkins" />
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-lg">Sarah Jenkins</h3>
                    <p className="text-muted-foreground text-sm">Top Rated Agent</p>
                  </div>
                </div>
                
                <PropertyActions propertySlug={property.slug} />
              </div>

              {/* Map Placeholder */}
              <div className="bg-muted rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden border border-border group cursor-pointer">
                <img 
                  src={mapUrl} 
                  alt="Property Location Map"
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="relative z-10 bg-background/90 backdrop-blur-sm px-6 py-3 rounded-xl border border-border shadow-sm">
                  <span className="text-foreground font-bold">Location Details</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-lg text-xs font-bold shadow-md">
                  View on Map
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
