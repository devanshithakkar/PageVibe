import {
  normalizeGoogleVolume,
  type GoogleVolume,
  type NormalizedBookResult,
} from "@/lib/normalize";

type GoogleBooksResponse = {
  items?: unknown[];
};

export async function searchGoogleBooks(
  query: string,
  maxResults = 10,
): Promise<NormalizedBookResult[]> {
  const url = new URL("https://www.googleapis.com/books/v1/volumes");
  url.searchParams.set("q", query);
  url.searchParams.set("maxResults", String(Math.min(maxResults, 40)));
  url.searchParams.set("printType", "books");
  url.searchParams.set("projection", "lite");

  if (process.env.GOOGLE_BOOKS_API_KEY) {
    url.searchParams.set("key", process.env.GOOGLE_BOOKS_API_KEY);
  }

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
    next: {
      revalidate: 60 * 60,
    },
  });

  if (!response.ok) {
    throw new Error("Google Books search failed.");
  }

  const data = (await response.json()) as GoogleBooksResponse;

  const items = Array.isArray(data.items) ? data.items : [];

  return items
    .map((item) => normalizeGoogleVolume(item as GoogleVolume))
    .filter((item): item is NormalizedBookResult => item !== null);
}
