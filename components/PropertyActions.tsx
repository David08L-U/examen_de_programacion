'use client';

import { Button } from '@/components/ui/button';

export function PropertyActions() {
  const handleScheduleVisit = () => {
    alert('Booking feature coming soon');
  };

  const handleContactAgent = () => {
    alert('Contact feature coming soon');
  };

  return (
    <div className="space-y-3">
      <Button 
        onClick={handleScheduleVisit}
        className="w-full bg-primary text-primary-foreground font-bold py-6 rounded-xl hover:bg-primary/90 transition-colors"
      >
        Schedule Visit
      </Button>
      <Button 
        onClick={handleContactAgent}
        variant="outline"
        className="w-full border-border font-bold py-6 rounded-xl hover:bg-muted transition-colors"
      >
        Contact Agent
      </Button>
    </div>
  );
}
