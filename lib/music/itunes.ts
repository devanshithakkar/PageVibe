import "server-only";

import { z } from "zod";
import {
  normalizeITunesTrack,
  type SongCandidate,
} from "@/lib/music/normalizeTrack";

const ITUNES_SEARCH_URL = "https://itunes.apple.com/search";
const MAX_RESULTS = 10;

const iTunesResponseSchema = z.object({
  resultCount: z.number().int().nonnegative(),
  results: z.array(z.unknown()),
});

export class ITunesSearchError extends Error {
  constructor(message: string, readonly status = 502) {
    super(message);
    this.name = "ITunesSearchError";
  }
}

export async function searchITunesSongs(
  query: string,
  limit = MAX_RESULTS,
): Promise<SongCandidate[]> {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return [];
  }

  const safeLimit = Math.min(MAX_RESULTS, Math.max(1, Math.trunc(limit)));
  const searchParams = new URLSearchParams({
    term: normalizedQuery,
    media: "music",
    entity: "song",
    country: "US",
    limit: String(safeLimit),
  });

  let response: Response;

  try {
    response = await fetch(`${ITUNES_SEARCH_URL}?${searchParams.toString()}`, {
      headers: {
        Accept: "application/json",
      },
      next: {
        revalidate: 60 * 30,
      },
    });
  } catch {
    throw new ITunesSearchError("iTunes music search is temporarily unavailable.", 503);
  }

  if (!response.ok) {
    throw new ITunesSearchError("iTunes music search failed.", 502);
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new ITunesSearchError("iTunes returned an invalid response.");
  }

  const parsed = iTunesResponseSchema.safeParse(payload);

  if (!parsed.success) {
    throw new ITunesSearchError("iTunes returned an unexpected response.");
  }

  const candidates = parsed.data.results.flatMap((track) => {
    const normalized = normalizeITunesTrack(track);
    return normalized ? [normalized] : [];
  });

  return candidates.filter(
    (candidate, index, all) =>
      all.findIndex(
        (item) =>
          item.provider === candidate.provider &&
          item.providerTrackId === candidate.providerTrackId,
      ) === index,
  );
}
