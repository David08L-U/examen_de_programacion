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
    // Some components like Avatar or others might also use img, 
    // but in our current form only gallery should have them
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
    const poolCheckbox = screen.getByLabelText(/Swimming Pool/i);
    
    fireEvent.click(poolCheckbox);
    
    const submitButton = screen.getByRole("button", { name: /Save/i });
    
    fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Test" } });
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: "100" } });
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: "Addr" } });
    fireEvent.change(screen.getByLabelText(/City\/State/i), { target: { value: "Loc" } });
    fireEvent.change(screen.getByLabelText(/Area/i), { target: { value: "100" } });
    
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
});
