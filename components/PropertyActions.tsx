'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

interface PropertyActionsProps {
  propertySlug: string;
}

export function PropertyActions({ propertySlug }: PropertyActionsProps) {
  const router = useRouter();

  const handleScheduleVisit = () => {
    router.push(`/${propertySlug}/schedule`);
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
