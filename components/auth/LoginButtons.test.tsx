import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { LoginButtons } from "./LoginButtons";

// Mock next-auth/react
vi.mock("next-auth/react", () => ({
  signIn: vi.fn(),
}));

describe("LoginButtons", () => {
  it("renders both social login buttons", () => {
    render(<LoginButtons />);
    expect(screen.getByText(/Continue with Google/i)).toBeDefined();
    expect(screen.getByText(/Continue with GitHub/i)).toBeDefined();
  });
});
