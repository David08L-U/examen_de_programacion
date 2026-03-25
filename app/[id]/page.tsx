import { Navbar } from "@/components/Navbar";
import Link from 'next/link';
import { mockProperties } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { PropertyGallery } from '@/components/PropertyGallery';
import { PropertyHeader } from '@/components/PropertyHeader';
import { PropertyDescription } from '@/components/PropertyDescription';

export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = mockProperties.find((p) => p.id === id);

  if (!property) {
    notFound();
    return null;
  }
  
  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      <Navbar />
      
      <main className="flex-1 container mx-auto py-28 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column - Main Content (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            <PropertyGallery images={property.images} title={property.title} />
            <PropertyHeader property={property} />
            <PropertyDescription description={property.description} />
          </div>

          {/* Right Column - Sidebar (4 cols) - Placeholder for now */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-28 space-y-6">
              {/* Agent Card Placeholder */}
              <div className="bg-background rounded-2xl p-6 shadow-sm space-y-6 border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted animate-pulse" />
                  <div>
                    <h3 className="font-bold text-lg">Sarah Jenkins</h3>
                    <p className="text-muted-foreground text-sm">Top Rated Agent</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <button className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl hover:bg-primary/90 transition-colors">
                    Schedule Visit
                  </button>
                  <button className="w-full bg-background border border-border font-bold py-4 rounded-xl hover:bg-muted transition-colors">
                    Contact Agent
                  </button>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-muted rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden border border-border">
                <span className="text-muted-foreground font-medium">Map View Coming Soon</span>
                <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold">
                  View on Map
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="bg-background mt-20 border-t py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-muted-foreground text-sm">
            © 2026 LUXU Inc. All rights reserved.
          </div>
          <div className="flex space-x-8">
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium" href="#">Privacy</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium" href="#">Terms</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium" href="#">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
