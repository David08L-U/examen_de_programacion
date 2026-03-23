"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Filter } from "lucide-react";
import StatsOverview from "@/components/admin/StatsOverview";
import PropertyManagementTable from "@/components/admin/PropertyManagementTable";
import PropertyForm from "@/components/admin/PropertyForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { mockProperties } from "@/lib/mock-data";
import { Property } from "@/types/property";

export default function AdminDashboardPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddProperty = (data: Partial<Property>) => {
    console.log("Adding property:", data);
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-[#19322F]">My Properties</h1>
          <p className="text-[#5C706D]">Manage your portfolio and track performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex items-center gap-2 text-[#19322F] border-gray-200">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#006655] hover:bg-[#005244] text-white flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add New Property
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] border-none shadow-lg">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-[#19322F]">Add New Property</DialogTitle>
                <DialogDescription className="text-[#5C706D]">
                  Enter the details of the new property listing.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <PropertyForm 
                  onSubmit={handleAddProperty} 
                  onCancel={() => setIsAddModalOpen(false)} 
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsOverview />

      {/* Properties Table */}
      <PropertyManagementTable properties={mockProperties} />

      {/* Pagination Controls */}
      <div className="flex items-center justify-between border-t pt-6">
        <p className="text-sm text-[#5C706D]">
          Showing <span className="font-medium text-[#19322F]">1</span> to <span className="font-medium text-[#19322F]">5</span> of <span className="font-medium text-[#19322F]">24</span> results
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="text-[#19322F] border-gray-200">
            Previous
          </Button>
          <Button variant="outline" className="text-[#19322F] border-gray-200">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
