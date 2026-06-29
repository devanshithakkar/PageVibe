import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { ITunesSearchError, searchITunesSongs } from "@/lib/music/itunes";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("searchITunesSongs", () => {
  it("requests songs with the required parameters and normalizes results", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          resultCount: 2,
          results: [
            {
              kind: "song",
              trackId: 123,
              trackName: "Space Song",
              artistName: "Beach House",
              collectionName: "Depression Cherry",
              artworkUrl100: "https://example.com/art.jpg",
              previewUrl: "https://example.com/preview.m4a",
              trackViewUrl: "https://music.apple.com/us/album/space-song/123?i=123",
              trackTimeMillis: 320000,
            },
            {
              kind: "song",
              trackId: 123,
              trackName: "Space Song",
              artistName: "Beach House",
              trackViewUrl: "https://music.apple.com/us/album/space-song/123?i=123",
            },
          ],
        }),
        { status: 200 },
      ),
    );

    const results = await searchITunesSongs("dreamy night", 50);
    const requestedUrl = new URL(String(fetchMock.mock.calls[0]?.[0]));

    expect(requestedUrl.origin + requestedUrl.pathname).toBe(
      "https://itunes.apple.com/search",
    );
    expect(requestedUrl.searchParams.get("media")).toBe("music");
    expect(requestedUrl.searchParams.get("entity")).toBe("song");
    expect(requestedUrl.searchParams.get("country")).toBe("US");
    expect(requestedUrl.searchParams.get("limit")).toBe("10");
    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({
      provider: "ITUNES",
      providerTrackId: "123",
      title: "Space Song",
      artist: "Beach House",
      normalizedTitle: "space song",
      normalizedArtist: "beach house",
      youtubeSearchQuery: "Space Song Beach House official audio",
    });
  });

  it("returns an empty list without calling Apple for an empty query", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");

    await expect(searchITunesSongs("   ")).resolves.toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("maps failed responses to a safe provider error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 503 }));

    await expect(searchITunesSongs("ambient fantasy")).rejects.toBeInstanceOf(
      ITunesSearchError,
    );
  });
});
