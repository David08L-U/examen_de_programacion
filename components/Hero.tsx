'use client';

import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export function Hero() {
  const propertyTypes = ['Residential', 'Commercial', 'Land', 'Industrial'];

  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-32">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -z-10 h-full w-full opacity-10 blur-3xl overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 h-[500px] w-[500px] rounded-full bg-primary/20" />
      </div>

      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Discover <span className="text-primary italic">Extraordinary</span> Spaces
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Curated luxury properties for those who appreciate the finer things in life. 
              Find your next masterpiece today.
            </p>
          </div>

          <div className="w-full max-w-2xl bg-card border rounded-2xl p-2 shadow-sm">
            <div className="flex flex-col md:flex-row gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search for location, neighborhood, or city..." 
                  className="pl-10 h-12 border-none focus-visible:ring-0"
                />
              </div>
              <Button className="h-12 px-8 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {propertyTypes.map((type) => (
              <Badge 
                key={type} 
                variant="outline" 
                className="px-4 py-1.5 text-sm cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {type}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
