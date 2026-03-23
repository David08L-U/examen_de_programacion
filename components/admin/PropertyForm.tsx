import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Property, PropertyType, ListingStatus } from "@/types/property";
import { useState } from "react";

interface PropertyFormProps {
  initialData?: Partial<Property>;
  onSubmit: (data: Partial<Property>) => void;
  onCancel?: () => void;
}

export default function PropertyForm({ initialData, onSubmit, onCancel }: PropertyFormProps) {
  const [formData, setFormData] = useState<Partial<Property>>({
    title: initialData?.title || "",
    price: initialData?.price || 0,
    location: initialData?.location || "",
    address: initialData?.address || "",
    type: initialData?.type || "House",
    status: initialData?.status || "FOR SALE",
    bedrooms: initialData?.bedrooms || 0,
    bathrooms: initialData?.bathrooms || 0,
    area: initialData?.area || 0,
    images: initialData?.images || [],
    description: initialData?.description || "",
    amenities: initialData?.amenities || [],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? parseFloat(value) : value,
    }));
  };

  const handleStatusChange = (status: ListingStatus) => {
    setFormData((prev) => ({ ...prev, status }));
  };

  const handleTypeChange = (type: PropertyType) => {
    setFormData((prev) => ({ ...prev, type }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Property Title"
            required
            className="border-gray-200"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Price ($)</Label>
          <Input
            id="price"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            placeholder="1500000"
            required
            className="border-gray-200"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="City, State"
          required
          className="border-gray-200"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="bedrooms">Bedrooms</Label>
          <Input
            id="bedrooms"
            name="bedrooms"
            type="number"
            value={formData.bedrooms}
            onChange={handleChange}
            required
            className="border-gray-200"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bathrooms">Bathrooms</Label>
          <Input
            id="bathrooms"
            name="bathrooms"
            type="number"
            step="0.5"
            value={formData.bathrooms}
            onChange={handleChange}
            required
            className="border-gray-200"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="area">Area (sqft)</Label>
          <Input
            id="area"
            name="area"
            type="number"
            value={formData.area}
            onChange={handleChange}
            required
            className="border-gray-200"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" className="bg-[#006655] hover:bg-[#005244] text-white">
          Save Property
        </Button>
      </div>
    </form>
  );
}
