import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth", () => ({
  getCurrentIdentity: vi.fn().mockResolvedValue(null),
  getUserProfileSlug: vi.fn(),
}));

describe("Navbar", () => {
  it("renders one sign-in label for logged-out users", async () => {
    const Navbar = (await import("@/components/Navbar")).Navbar;

    render(await Navbar());

    expect(screen.getByRole("link", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.getAllByText("Sign in")).toHaveLength(1);
  });
});
