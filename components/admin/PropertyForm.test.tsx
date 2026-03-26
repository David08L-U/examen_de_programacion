import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import React from "react";
import PropertyForm from "./PropertyForm";

describe("PropertyForm", () => {
  const mockOnSubmit = vi.fn();
  const mockOnCancel = vi.fn();

  it("renders the form fields", () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    expect(screen.getByLabelText(/Title/i)).toBeDefined();
    expect(screen.getByLabelText(/Price/i)).toBeDefined();
    expect(screen.getByLabelText(/City\/State/i)).toBeDefined();
    expect(screen.getByLabelText(/Bedrooms/i)).toBeDefined();
    expect(screen.getByLabelText(/Bathrooms/i)).toBeDefined();
    expect(screen.getByLabelText(/Area/i)).toBeDefined();
  });

  it("renders Basic Information section", () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    expect(screen.getByText("Basic Information")).toBeDefined();
    expect(screen.getByText(/Listing Status/i)).toBeDefined();
    expect(screen.getByText(/Property Type/i)).toBeDefined();
  });

  it("renders Location section", () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    expect(screen.getByText("Location")).toBeDefined();
    expect(screen.getByLabelText(/Address/i)).toBeDefined();
  });

  it("renders Details section", () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    expect(screen.getByText("Details")).toBeDefined();
    expect(screen.getByLabelText(/Year Built/i)).toBeDefined();
    expect(screen.getByLabelText("Parking Spots")).toBeDefined();
  });

  it("renders Photos section with drag and drop area", () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    expect(screen.getByText("Property Photos")).toBeDefined();
    expect(screen.getByText(/Drag and drop images here/i)).toBeDefined();
  });

  it("renders gallery when images are provided", () => {
    const initialData: any = {
      title: "Test",
      images: ["https://example.com/image1.jpg", "https://example.com/image2.jpg"]
    };
    render(<PropertyForm onSubmit={mockOnSubmit} initialData={initialData} />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThanOrEqual(2);
  });

  it("shows validation error for mandatory fields when submitted empty", async () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    const submitButton = screen.getByRole("button", { name: /Save/i });
    fireEvent.click(submitButton);
    
    expect(await screen.findByText(/Title is required/i)).toBeDefined();
    expect(await screen.findByText(/Price must be positive/i)).toBeDefined();
  });

  it("calls onCancel when cancel button is clicked", () => {
    render(<PropertyForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    const cancelButton = screen.getByRole("button", { name: /Cancel/i });
    fireEvent.click(cancelButton);
    expect(mockOnCancel).toHaveBeenCalled();
  });

  it("updates amenities when checkboxes are clicked", async () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    // Use getByRole for checkboxes to avoid ambiguity with hidden inputs
    const poolCheckbox = screen.getByRole("checkbox", { name: /Swimming Pool/i });
    
    fireEvent.click(poolCheckbox);
    
    const submitButton = screen.getByRole("button", { name: /Save/i });
    
    fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Test" } });
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: "100" } });
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: "Addr" } });
    fireEvent.change(screen.getByLabelText(/City\/State/i), { target: { value: "Loc" } });
    fireEvent.change(screen.getByLabelText(/Area/i), { target: { value: "100" } });
    fireEvent.change(screen.getByLabelText(/Property Description/i), { target: { value: "Test description" } });
    
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(expect.objectContaining({
        amenities: expect.arrayContaining(["Swimming Pool"])
      }));
    });

    fireEvent.click(poolCheckbox);
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(expect.objectContaining({
        amenities: expect.not.arrayContaining(["Swimming Pool"])
      }));
    });
  });

  it("submits the form with all fields filled", async () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    
    // Fill Basic Info
    fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Full Test Property" } });
    
    // Fill Pricing
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: "5000000" } });
    
    // Fill Location
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: "123 Test St" } });
    fireEvent.change(screen.getByLabelText(/City\/State/i), { target: { value: "Test City, TS" } });
    
    // Fill Details
    fireEvent.change(screen.getByLabelText(/Area/i), { target: { value: "500" } });
    fireEvent.change(screen.getByLabelText(/Year Built/i), { target: { value: "2020" } });
    fireEvent.change(screen.getByLabelText("Parking Spots"), { target: { value: "3" } });
    fireEvent.change(screen.getByLabelText(/Bedrooms/i), { target: { value: "5" } });
    fireEvent.change(screen.getByLabelText(/Bathrooms/i), { target: { value: "4" } });
    
    // Fill Description
    fireEvent.change(screen.getByLabelText(/Property Description/i), { target: { value: "A wonderful property for testing." } });
    
    // Select Amenities
    fireEvent.click(screen.getByRole("checkbox", { name: /Gym/i }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Security/i }));
    
    const submitButton = screen.getByRole("button", { name: /Save/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(expect.objectContaining({
        title: "Full Test Property",
        price: 5000000,
        address: "123 Test St",
        location: "Test City, TS",
        area: 500,
        yearBuilt: 2020,
        parking: 3,
        bedrooms: 5,
        bathrooms: 4,
        description: "A wonderful property for testing.",
        amenities: expect.arrayContaining(["Gym", "Security"])
      }));
    });
  });
});
