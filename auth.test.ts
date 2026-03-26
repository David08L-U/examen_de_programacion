import { describe, it, expect, vi } from "vitest";
import { auth } from "./auth";

// Mock NextAuth to avoid actual provider initialization
vi.mock("next-auth", () => ({
  default: vi.fn(() => ({
    handlers: { GET: vi.fn(), POST: vi.fn() },
    auth: vi.fn(),
    signIn: vi.fn(),
    signOut: vi.fn(),
  })),
  NextAuth: vi.fn(() => ({
    handlers: { GET: vi.fn(), POST: vi.fn() },
    auth: vi.fn(),
    signIn: vi.fn(),
    signOut: vi.fn(),
  })),
}));

describe("Auth Configuration", () => {
  it("should export auth handlers and methods", () => {
    expect(auth).toBeDefined();
  });
});
