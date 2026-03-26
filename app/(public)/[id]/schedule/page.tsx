import React from 'react';

export default async function ScheduleViewingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-4">Schedule a Viewing</h1>
      <p className="text-muted-foreground">Property ID: {id}</p>
    </div>
  );
}
