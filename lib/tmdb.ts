import { tmdbScreenCandidateSchema, type TmdbScreenCandidate } from "@/lib/screenSchema";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";

type TmdbSearchResponse = {
  results?: TmdbMediaResult[];
};

type TmdbMediaResult = {
  id: number;
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
};

export class TmdbApiError extends Error {
  constructor(message: string, readonly status = 502) {
    super(message);
  }
}

export function hasTmdbConfig() {
  return Boolean(process.env.TMDB_API_KEY);
}

export async function searchTmdbScreens(query: string, limit = 8): Promise<TmdbScreenCandidate[]> {
  if (!hasTmdbConfig()) {
    throw new TmdbApiError("TMDB_API_KEY is not configured.", 503);
  }

  const [movies, series] = await Promise.all([
    searchTmdbMedia("movie", query, limit),
    searchTmdbMedia("tv", query, limit),
  ]);

  return [...movies, ...series];
}

async function searchTmdbMedia(
  mediaType: "movie" | "tv",
  query: string,
  limit: number,
): Promise<TmdbScreenCandidate[]> {
  const searchParams = new URLSearchParams({
    api_key: process.env.TMDB_API_KEY ?? "",
    query,
    include_adult: "false",
    language: "en-US",
    page: "1",
  });

  const response = await fetch(`${TMDB_BASE_URL}/search/${mediaType}?${searchParams.toString()}`, {
    next: {
      revalidate: 60 * 60,
    },
  });

  if (!response.ok) {
    throw new TmdbApiError("TMDB search failed.", response.status);
  }

  const data = (await response.json()) as TmdbSearchResponse;

  return (data.results ?? [])
    .slice(0, limit)
    .flatMap((item) => normalizeTmdbResult(mediaType, item));
}

function normalizeTmdbResult(
  mediaType: "movie" | "tv",
  item: TmdbMediaResult,
): TmdbScreenCandidate[] {
  const title = mediaType === "movie" ? item.title : item.name;
  const releaseDate = mediaType === "movie" ? item.release_date : item.first_air_date;
  const parsed = tmdbScreenCandidateSchema.safeParse({
    tmdbId: String(item.id),
    type: mediaType === "movie" ? "MOVIE" : "SERIES",
    title,
    overview: item.overview?.trim() || null,
    posterUrl: item.poster_path ? `${TMDB_IMAGE_BASE_URL}${item.poster_path}` : null,
    releaseDate: releaseDate || null,
    voteAverage: typeof item.vote_average === "number" ? item.vote_average : null,
  });

  return parsed.success ? [parsed.data] : [];
}
