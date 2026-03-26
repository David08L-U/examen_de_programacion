import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { mockProperties } from '@/lib/mock-data';
import { notFound } from 'next/navigation';

export default async function ScheduleViewingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = mockProperties.find((p) => p.id === id);

  if (!property) {
    notFound();
    return null;
  }
  
  return (
    <div className="flex-1 flex flex-col items-center py-8 px-4 md:px-8 bg-muted/10 min-h-full">
      <div className="w-full max-w-7xl mb-6">
        <Link 
          href={`/${id}`}
          className="flex items-center gap-2 group text-nordic/60 hover:text-primary transition-colors w-fit"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to property details</span>
        </Link>
      </div>
      
      <div className="w-full max-w-6xl">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-nordic mb-2">
          Schedule a Viewing
        </h1>
        <p className="text-muted-foreground mb-8">
          Choose a date and time to tour the property in person.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-background rounded-2xl p-6 md:p-10 shadow-sm border border-border">
          <div className="lg:col-span-5">
            <div className="h-64 bg-muted rounded-xl flex items-center justify-center text-muted-foreground border-2 border-dashed border-border p-6 text-center">
              <div>
                <p className="font-bold text-foreground mb-2">{property.title}</p>
                <p className="text-sm">Property Summary Card Component will go here</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="h-96 bg-muted rounded-xl flex items-center justify-center text-muted-foreground border-2 border-dashed border-border">
              Scheduling Form Placeholder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
