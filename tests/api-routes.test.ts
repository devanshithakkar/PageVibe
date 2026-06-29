import { beforeEach, describe, expect, it, vi } from "vitest";

const mockDiscoverBooks = vi.fn();
const mockGetCurrentUser = vi.fn();
const mockEnsureUserProfile = vi.fn();
const mockCreateReview = vi.fn();
const mockSerializeReview = vi.fn();
const mockCreateQuote = vi.fn();
const mockSerializeQuote = vi.fn();
const mockSaveBook = vi.fn();
const mockUnsaveBook = vi.fn();
const mockGetProfileActivity = vi.fn();
const mockGetLatestVibeProfile = vi.fn();
const mockSaveVibeProfile = vi.fn();
const mockSerializeVibeProfile = vi.fn();
const mockGenerateVibeProfile = vi.fn();
const mockGetBookSongMatches = vi.fn();
const mockSaveBookSongMatches = vi.fn();
const mockSerializeSongMatch = vi.fn();
const mockGenerateSongRecommendations = vi.fn();

vi.mock("@/lib/bookDiscovery", () => ({
  discoverBooks: mockDiscoverBooks,
}));

vi.mock("@/lib/auth", () => ({
  getCurrentUser: mockGetCurrentUser,
  ensureUserProfile: mockEnsureUserProfile,
}));

vi.mock("@/lib/reviewQuoteRepository", () => ({
  createReview: mockCreateReview,
  serializeReview: mockSerializeReview,
  createQuote: mockCreateQuote,
  serializeQuote: mockSerializeQuote,
}));

vi.mock("@/lib/saveRepository", () => ({
  saveBook: mockSaveBook,
  unsaveBook: mockUnsaveBook,
  getProfileActivity: mockGetProfileActivity,
}));

vi.mock("@/lib/vibeRepository", () => ({
  getLatestVibeProfile: mockGetLatestVibeProfile,
  saveVibeProfile: mockSaveVibeProfile,
  serializeVibeProfile: mockSerializeVibeProfile,
}));

vi.mock("@/lib/vibeEngine", () => ({
  VibeGenerationError: class VibeGenerationError extends Error {
    constructor(message: string, readonly status = 500) {
      super(message);
    }
  },
  generateVibeProfile: mockGenerateVibeProfile,
}));

vi.mock("@/lib/songRepository", () => ({
  getBookSongMatches: mockGetBookSongMatches,
  saveBookSongMatches: mockSaveBookSongMatches,
  serializeSongMatch: mockSerializeSongMatch,
}));

vi.mock("@/lib/songEngine", () => ({
  SongGenerationError: class SongGenerationError extends Error {
    constructor(message: string, readonly status = 500) {
      super(message);
    }
  },
  generateSongRecommendations: mockGenerateSongRecommendations,
}));

const bookId = "11111111-1111-4111-8111-111111111111";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("book search API", () => {
  it("returns mocked search results for a valid query", async () => {
    mockDiscoverBooks.mockResolvedValue({
      source: "mixed",
      results: [{ title: "Dune" }],
    });
    const { GET } = await import("@/app/api/books/search/route");

    const response = await GET(new Request("http://test.local/api/books/search?q=Dune"));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.results[0].title).toBe("Dune");
    expect(mockDiscoverBooks).toHaveBeenCalledWith("Dune");
  });
});

describe("book create API", () => {
  it("rejects logged-out database writes", async () => {
    mockGetCurrentUser.mockResolvedValue(null);
    const { POST } = await import("@/app/api/books/route");

    const response = await POST(
      new Request("http://test.local/api/books", {
        method: "POST",
        body: JSON.stringify({}),
      }),
    );

    expect(response.status).toBe(401);
  });
});

describe("profile API", () => {
  it("does not expose user email in the public profile payload", async () => {
    mockGetProfileActivity.mockResolvedValue({
      user: {
        id: "user-1",
        username: "reader",
        displayName: "Reader",
        email: "reader@example.com",
      },
      savedBooks: [],
      savedSongs: [],
      savedScreens: [],
      reviews: [],
      quotes: [],
    });
    const { GET } = await import("@/app/api/profile/[username]/route");

    const response = await GET(new Request("http://test.local/api/profile/reader"), {
      params: Promise.resolve({ username: "reader" }),
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.profile.user.email).toBeUndefined();
  });
});

describe("vibe generation API", () => {
  it("saves a mocked AI vibe when no cached profile exists", async () => {
    mockGetLatestVibeProfile.mockResolvedValue(null);
    mockGenerateVibeProfile.mockResolvedValue({
      output: { overallVibe: "Desert prophecy" },
      model: "test-model",
      promptVersion: "test-prompt",
    });
    mockSaveVibeProfile.mockResolvedValue({ id: "vibe-1" });
    mockSerializeVibeProfile.mockReturnValue({ id: "vibe-1", overallVibe: "Desert prophecy" });
    const { POST } = await import("@/app/api/books/[id]/vibe/route");

    const response = await POST(new Request("http://test.local"), {
      params: Promise.resolve({ id: bookId }),
    });
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(body.vibe.overallVibe).toBe("Desert prophecy");
    expect(mockGenerateVibeProfile).toHaveBeenCalledWith(bookId);
    expect(mockSaveVibeProfile).toHaveBeenCalled();
  });

  it("returns an actionable error when Gemini quota is exhausted", async () => {
    mockGetLatestVibeProfile.mockResolvedValue(null);
    const { VibeGenerationError } = await import("@/lib/vibeEngine");
    mockGenerateVibeProfile.mockRejectedValue(
      new VibeGenerationError(
        "Gemini quota is exhausted or temporarily rate limited. Try again later.",
        429,
      ),
    );
    const { POST } = await import("@/app/api/books/[id]/vibe/route");

    const response = await POST(new Request("http://test.local"), {
      params: Promise.resolve({ id: bookId }),
    });
    const body = await response.json();

    expect(response.status).toBe(429);
    expect(body.error).toMatch(/quota/i);
    expect(mockSaveVibeProfile).not.toHaveBeenCalled();
  });
});

describe("song generation API", () => {
  it("uses mocked iTunes/Gemini song generation and persists matches", async () => {
    mockGetBookSongMatches.mockResolvedValue([]);
    mockGenerateSongRecommendations.mockResolvedValue({
      tracks: [{ provider: "ITUNES", providerTrackId: "itunes-1" }],
      ranking: { recommendations: [{ providerTrackId: "itunes-1" }] },
    });
    mockSaveBookSongMatches.mockResolvedValue([{ id: "match-1" }]);
    mockSerializeSongMatch.mockReturnValue({
      id: "match-1",
      songId: "song-1",
      title: "Real Track",
      artist: "Real Artist",
    });
    const { POST } = await import("@/app/api/books/[id]/songs/generate/route");

    const response = await POST(new Request("http://test.local"), {
      params: Promise.resolve({ id: bookId }),
    });
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(body.songs[0].title).toBe("Real Track");
    expect(mockGenerateSongRecommendations).toHaveBeenCalledWith(bookId);
  });
});

describe("reviews API", () => {
  it("rejects logged-out review posts", async () => {
    mockGetCurrentUser.mockResolvedValue(null);
    const { POST } = await import("@/app/api/reviews/route");

    const response = await POST(
      new Request("http://test.local/api/reviews", {
        method: "POST",
        body: JSON.stringify({
          targetType: "BOOK",
          bookId,
          rating: 5,
          body: "A thoughtful review.",
          spoiler: false,
        }),
      }),
    );

    expect(response.status).toBe(401);
  });

  it("allows a logged-in user to post a valid review", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" });
    mockCreateReview.mockResolvedValue({ id: "review-1" });
    mockSerializeReview.mockReturnValue({ id: "review-1", body: "A thoughtful review." });
    const { POST } = await import("@/app/api/reviews/route");

    const response = await POST(
      new Request("http://test.local/api/reviews", {
        method: "POST",
        body: JSON.stringify({
          targetType: "BOOK",
          bookId,
          rating: 5,
          body: "A thoughtful review.",
          spoiler: false,
        }),
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(body.review.id).toBe("review-1");
  });
});

describe("quotes API", () => {
  it("rejects quotes over 300 characters", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" });
    const { POST } = await import("@/app/api/quotes/route");

    const response = await POST(
      new Request("http://test.local/api/quotes", {
        method: "POST",
        body: JSON.stringify({
          bookId,
          text: "x".repeat(301),
          whyLiked: "Too long.",
          spoiler: false,
        }),
      }),
    );

    expect(response.status).toBe(400);
    expect(mockCreateQuote).not.toHaveBeenCalled();
  });
});

describe("save API", () => {
  it("uses idempotent save calls for logged-in users", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" });
    const { POST } = await import("@/app/api/save/book/route");

    const response = await POST(
      new Request("http://test.local/api/save/book", {
        method: "POST",
        body: JSON.stringify({ bookId }),
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.saved).toBe(true);
    expect(mockSaveBook).toHaveBeenCalledWith("user-1", bookId);
  });
});
