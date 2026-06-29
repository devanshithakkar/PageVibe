import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { QuoteCard } from "@/components/QuoteCard";
import { ReviewCard } from "@/components/ReviewCard";
import { SaveButton } from "@/components/SaveButton";

beforeEach(() => {
  vi.restoreAllMocks();
});

describe("spoiler interactions", () => {
  it("blurs and reveals spoiler review content", async () => {
    const user = userEvent.setup();
    render(
      <ReviewCard
        review={{
          rating: 5,
          body: "The hidden twist changes the whole ending.",
          spoiler: true,
          user: { displayName: "Reader" },
        }}
      />,
    );

    expect(screen.getByText(/This review contains spoilers/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /show spoiler/i }));

    expect(screen.getByText(/hidden twist/i)).toBeInTheDocument();
  });

  it("blurs and reveals spoiler quote content", async () => {
    const user = userEvent.setup();
    render(
      <QuoteCard
        quote={{
          text: "The final line gives everything away.",
          spoiler: true,
          user: { displayName: "Reader" },
        }}
      />,
    );

    expect(screen.getByText(/This quote contains spoilers/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /show spoiler/i }));

    expect(screen.getByText(/final line/i)).toBeInTheDocument();
  });
});

describe("save button", () => {
  it("shows a login prompt when a logged-out user tries to save", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: false, error: "Log in to save books." }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(<SaveButton kind="book" id="11111111-1111-4111-8111-111111111111" />);
    await user.click(screen.getByRole("button", { name: /save/i }));

    expect(screen.getByText(/log in to save books/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /login/i })).toHaveAttribute("href", "/login");
  });
});
