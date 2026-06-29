import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { redirectMock } = vi.hoisted(() => ({
  redirectMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  notFound: vi.fn(),
  redirect: redirectMock,
}));

vi.mock("@/components/PageShell", () => ({
  PageShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/components/BookDiscovery", () => ({
  BookDiscovery: ({ initialQuery }: { initialQuery: string }) => (
    <div>
      <p>Mocked search results</p>
      <p>{initialQuery}</p>
    </div>
  ),
}));

describe("page smoke tests", () => {
  beforeEach(() => {
    redirectMock.mockReset();
  });

  it("renders the home page", async () => {
    const Home = (await import("@/app/page")).default;

    render(await Home({ searchParams: Promise.resolve({}) }));

    expect(
      screen.getByRole("heading", { name: /sample stories, real experience/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /how pagevibe works/i }),
    ).toBeInTheDocument();
  });

  it("forwards OAuth codes returned to the site root", async () => {
    const Home = (await import("@/app/page")).default;

    await Home({ searchParams: Promise.resolve({ code: "oauth-code" }) });

    expect(redirectMock).toHaveBeenCalledWith("/auth/callback?code=oauth-code");
  });

  it("renders the search page", async () => {
    const SearchPage = (await import("@/app/search/page")).default;
    const element = await SearchPage({ searchParams: Promise.resolve({ q: "Dune" }) });

    render(element);

    expect(
      screen.getByRole("heading", { name: /search the live pagevibe catalog/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Mocked search results")).toBeInTheDocument();
    expect(screen.getByText("Dune")).toBeInTheDocument();
  });

  it("renders a mock book detail page", async () => {
    const BookPage = (await import("@/app/book/[id]/page")).default;
    const element = await BookPage({ params: Promise.resolve({ id: "starless-archive" }) });

    render(element);

    expect(screen.getAllByText(/Starless Archive/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("tab", { name: "Vibe" })).toBeInTheDocument();
    expect(screen.getByLabelText("Sample book preview")).toBeInTheDocument();
  });

  it("renders the Google login page", async () => {
    const LoginPage = (await import("@/app/login/page")).default;
    const element = await LoginPage({ searchParams: Promise.resolve({}) });

    render(element);

    expect(
      screen.getByRole("heading", { name: /continue with google/i }),
    ).toBeInTheDocument();
  });
});
