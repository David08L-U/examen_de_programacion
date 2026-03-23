"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Property, PropertyType, ListingStatus } from "@/types/property";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.number().positive("Price must be positive"),
  location: z.string().min(1, "Location is required"),
  address: z.string().min(1, "Address is required"),
  type: z.enum(['Residential', 'Commercial', 'Land', 'Industrial', 'Villa', 'Penthouse', 'House'] as const),
  status: z.enum(['FOR SALE', 'FOR RENT', 'Exclusive', 'New Arrival', 'Featured'] as const),
  bedrooms: z.number().min(0),
  bathrooms: z.number().min(0),
  area: z.number().positive("Area must be positive"),
  yearBuilt: z.number().optional(),
  parking: z.number().min(0).optional(),
  description: z.string().optional(),
  amenities: z.array(z.string()).default([]),
  images: z.array(z.string()).default([]),
});

type FormValues = z.infer<typeof formSchema>;

interface PropertyFormProps {
  initialData?: Partial<Property>;
  onSubmit: (data: Partial<Property>) => void;
  onCancel?: () => void;
}

const propertyTypes: PropertyType[] = ['Residential', 'Commercial', 'Land', 'Industrial', 'Villa', 'Penthouse', 'House'];
const listingStatuses: ListingStatus[] = ['FOR SALE', 'FOR RENT', 'Exclusive', 'New Arrival', 'Featured'];
const availableAmenities = [
  "Swimming Pool",
  "Garden",
  "AC",
  "Smart Home",
  "Gym",
  "Security",
  "Parking",
];

export default function PropertyForm({
  initialData,
  onSubmit,
  onCancel,
}: PropertyFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      price: initialData?.price || 0,
      location: initialData?.location || "",
      address: initialData?.address || "",
      type: (initialData?.type as PropertyType) || "House",
      status: (initialData?.status as ListingStatus) || "FOR SALE",
      bedrooms: initialData?.bedrooms || 0,
      bathrooms: initialData?.bathrooms || 0,
      area: initialData?.area || 0,
      yearBuilt: initialData?.yearBuilt || new Date().getFullYear(),
      parking: initialData?.parking || 0,
      description: initialData?.description || "",
      amenities: initialData?.amenities || [],
      images: initialData?.images || [],
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = form;

  const currentAmenities = watch("amenities");

  const onFormSubmit = (data: FormValues) => {
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
      {/* Basic Information Section */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-[#19322F]">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <Field data-invalid={!!errors.title}>
            <FieldLabel htmlFor="title">Title *</FieldLabel>
            <Input
              id="title"
              {...register("title")}
              placeholder="e.g. Modern Villa in Malibu"
              className="border-gray-200"
            />
            <FieldError errors={[errors.title]} />
          </Field>

          <Field>
            <FieldLabel htmlFor="type">Property Type</FieldLabel>
            <Select
              defaultValue={form.getValues("type")}
              onValueChange={(val) => setValue("type", val as PropertyType)}
            >
              <SelectTrigger id="type" className="border-gray-200">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {propertyTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </CardContent>
      </Card>

      {/* Pricing Section */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-[#19322F]">Pricing & Status</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <Field data-invalid={!!errors.price}>
            <FieldLabel htmlFor="price">Price ($) *</FieldLabel>
            <Input
              id="price"
              type="number"
              {...register("price", { valueAsNumber: true })}
              placeholder="1500000"
              className="border-gray-200"
            />
            <FieldError errors={[errors.price]} />
          </Field>

          <Field>
            <FieldLabel htmlFor="status">Listing Status</FieldLabel>
            <Select
              defaultValue={form.getValues("status")}
              onValueChange={(val) => setValue("status", val as ListingStatus)}
            >
              <SelectTrigger id="status" className="border-gray-200">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {listingStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </CardContent>
      </Card>

      {/* Location Section */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-[#19322F]">Location</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          <Field data-invalid={!!errors.address}>
            <FieldLabel htmlFor="address">Address *</FieldLabel>
            <Input
              id="address"
              {...register("address")}
              placeholder="Full street address"
              className="border-gray-200"
            />
            <FieldError errors={[errors.address]} />
          </Field>

          <Field data-invalid={!!errors.location}>
            <FieldLabel htmlFor="location">City/State *</FieldLabel>
            <Input
              id="location"
              {...register("location")}
              placeholder="e.g. Los Angeles, CA"
              className="border-gray-200"
            />
            <FieldError errors={[errors.location]} />
          </Field>
        </CardContent>
      </Card>

      {/* Details Section */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-[#19322F]">Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <Field data-invalid={!!errors.area}>
            <FieldLabel htmlFor="area">Area (m²) *</FieldLabel>
            <Input
              id="area"
              type="number"
              {...register("area", { valueAsNumber: true })}
              placeholder="350"
              className="border-gray-200"
            />
            <FieldError errors={[errors.area]} />
          </Field>

          <Field>
            <FieldLabel htmlFor="yearBuilt">Year Built</FieldLabel>
            <Input
              id="yearBuilt"
              type="number"
              {...register("yearBuilt", { valueAsNumber: true })}
              placeholder="2024"
              className="border-gray-200"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="parking">Parking Spots</FieldLabel>
            <Input
              id="parking"
              type="number"
              {...register("parking", { valueAsNumber: true })}
              placeholder="2"
              className="border-gray-200"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="bedrooms">Bedrooms</FieldLabel>
            <Input
              id="bedrooms"
              type="number"
              {...register("bedrooms", { valueAsNumber: true })}
              className="border-gray-200"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="bathrooms">Bathrooms</FieldLabel>
            <Input
              id="bathrooms"
              type="number"
              step="0.5"
              {...register("bathrooms", { valueAsNumber: true })}
              className="border-gray-200"
            />
          </Field>
        </CardContent>
        <CardContent className="pt-0">
          <Field>
            <FieldLabel>Amenities</FieldLabel>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
              {availableAmenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-2">
                  <Checkbox
                    id={`amenity-${amenity}`}
                    aria-label={amenity}
                    checked={currentAmenities.includes(amenity)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setValue("amenities", [...currentAmenities, amenity]);
                      } else {
                        setValue(
                          "amenities",
                          currentAmenities.filter((a) => a !== amenity)
                        );
                      }
                    }}
                  />
                  <Label
                    htmlFor={`amenity-${amenity}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {amenity}
                  </Label>
                </div>
              ))}
            </div>
          </Field>
        </CardContent>
      </Card>

      {/* Photos Section */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-[#19322F]">Property Photos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 group-hover:text-[#006655] transition-colors mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
            </div>
            <p className="text-[#19322F] font-medium">Drag and drop images here</p>
            <p className="text-xs text-[#5C706D] mt-1">Supports JPG, PNG and WEBP. Max 5MB per file.</p>
          </div>

          {watch("images").length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {watch("images").map((image, index) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden group">
                  <img
                    src={image}
                    alt={`Property ${index + 1}`}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button type="button" size="sm" variant="secondary" className="h-7 text-xs">
                      Make Main
                    </Button>
                    <Button type="button" size="sm" variant="destructive" className="h-7 text-xs bg-red-500/80 hover:bg-red-500">
                      Remove
                    </Button>
                  </div>
                  {index === 0 && (
                    <div className="absolute top-2 left-2 bg-[#006655] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      Main
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Description Section */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-[#19322F]">Description</CardTitle>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel htmlFor="description">Property Description</FieldLabel>
            <Textarea
              id="description"
              {...register("description")}
              placeholder="Describe the unique features of this property..."
              className="min-h-[150px] border-gray-200"
            />
          </Field>
        </CardContent>
      </Card>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-6 border-t">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isSubmitting}
            className="border-gray-200 text-[#19322F]"
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-[#006655] hover:bg-[#005244] text-white px-8"
        >
          {isSubmitting ? "Saving..." : "Save Property"}
        </Button>
      </div>
    </form>
  );
}
