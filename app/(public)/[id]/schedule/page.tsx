'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { mockProperties } from '@/lib/mock-data';
import { notFound, useParams } from 'next/navigation';
import { PropertySummaryCard } from '@/components/PropertySummaryCard';
import { Calendar } from '@/components/Calendar';
import { TimeSlotPicker } from '@/components/TimeSlotPicker';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ScheduleViewingPage() {
  const params = useParams();
  const id = params.id as string;
  const property = mockProperties.find((p) => p.id === id);

  const [date, setDate] = useState<Date | undefined>(new Date(2023, 9, 8)); // Default to Oct 8, 2023
  const [time, setTime] = useState<string | undefined>("10:00 AM");
  const [message, setMessage] = useState("");

  if (!property) {
    notFound();
    return null;
  }

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:30 AM", "01:00 PM", "02:00 PM", "03:30 PM"
  ];

  const disabledSlots = ["01:00 PM"];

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-background rounded-2xl overflow-hidden shadow-2xl shadow-primary/5 border border-border">
          {/* Left Column - Summary */}
          <div className="lg:col-span-5 bg-slate-50/50 p-6 md:p-10 border-r border-border">
            <PropertySummaryCard property={property} />
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between">
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl font-black tracking-tight text-nordic mb-2">
                  Schedule a Viewing
                </h1>
                <p className="text-slate-500">
                  Choose a date and time to tour the property in person.
                </p>
              </div>

              {/* Date Selection */}
              <div className="space-y-4">
                <Calendar 
                  value={date} 
                  onChange={setDate}
                  className="p-0"
                />
              </div>

              {/* Time Selection */}
              <div className="space-y-4">
                <Label className="text-[10px] font-bold text-nordic uppercase tracking-widest">
                  Available Times
                </Label>
                <TimeSlotPicker 
                  slots={timeSlots} 
                  value={time} 
                  onChange={setTime}
                  disabledSlots={disabledSlots}
                />
              </div>

              {/* Message */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="message" className="text-[10px] font-bold text-nordic uppercase tracking-widest">
                    Message for the agent
                  </Label>
                  <span className="text-[10px] text-slate-400 font-medium">(Optional)</span>
                </div>
                <Textarea 
                  id="message"
                  placeholder="Any specific questions or requests?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[100px] bg-slate-50/50 border-slate-200 focus:bg-background transition-all resize-none rounded-xl"
                />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-8 mt-8 border-t border-slate-100 flex items-center justify-end gap-4">
              <Button variant="ghost" className="text-slate-500 font-bold hover:text-nordic" asChild>
                <Link href={`/${id}`}>Cancel</Link>
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-8 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
                Confirm Visit
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
