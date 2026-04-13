import { PropertyGrid } from '@/components/PropertyGrid';
import { createClient } from '@/lib/supabase/server';
import { Property } from '@/types/property';

export default async function DiscoverPage() {
  const supabase = await createClient();
  const { data: properties } = await supabase.from('properties').select('*');
  
  const initialProperties: Property[] = (properties || []) as unknown as Property[];

  return (
    <main className="container mx-auto py-20 px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div className="flex flex-col space-y-4 mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Discover <span className="text-primary italic">Extraordinary</span> Spaces
        </h1>
        <p className="text-muted-foreground text-lg max-w-[700px]">
          Explore our full collection of premium properties across the globe.
        </p>
      </div>
      
      <PropertyGrid 
        properties={initialProperties} 
        title="All Listings" 
        subtitle="Browse through our verified luxury real estate portfolio."
      />
    </main>
  );
}
