import { AIProviderError, assertAIConfigured, generateStructured } from "@/lib/ai";
import { findBookById } from "@/lib/bookRepository";
import { screenMatchRankingSchema, type ScreenMatchRanking, type TmdbScreenCandidate } from "@/lib/screenSchema";
import { searchTmdbScreens, TmdbApiError } from "@/lib/tmdb";
import { getLatestVibeProfile } from "@/lib/vibeRepository";

const MAX_CANDIDATES = 36;
const ADAPTATION_CONFIDENCE_THRESHOLD = 0.82;

export class ScreenGenerationError extends Error {
  constructor(message: string, readonly status = 500) {
    super(message);
  }
}

export async function generateScreenMatches(bookId: string): Promise<{
  candidates: TmdbScreenCandidate[];
  ranking: ScreenMatchRanking;
}> {
  const book = await findBookById(bookId);

  if (!book) {
    throw new ScreenGenerationError("Book not found.", 404);
  }

  const vibeProfile = await getLatestVibeProfile(bookId);

  if (!vibeProfile) {
    throw new ScreenGenerationError("Generate a vibe profile before screen matches.", 409);
  }

  try {
    assertAIConfigured();
  } catch (error) {
    if (error instanceof AIProviderError) {
      throw new ScreenGenerationError(error.message, error.status);
    }

    throw error;
  }

  let candidates: TmdbScreenCandidate[];

  try {
    candidates = await collectTmdbCandidates({
      title: book.title,
      authors:
        book.authors.length > 0
          ? book.authors.map((entry) => entry.author.name).join(", ")
          : "Unknown author",
      screenKeywords: vibeProfile.screenKeywords,
      moodTags: vibeProfile.moodTags,
      themes: vibeProfile.themes,
    });
  } catch (error) {
    if (error instanceof TmdbApiError) {
      throw new ScreenGenerationError(error.message, error.status);
    }

    throw error;
  }

  if (candidates.length === 0) {
    throw new ScreenGenerationError("TMDB did not return screen candidates.", 502);
  }

  const ranking = await rankTmdbCandidates({
    bookTitle: book.title,
    authors:
      book.authors.length > 0
        ? book.authors.map((entry) => entry.author.name).join(", ")
        : "Unknown author",
    vibeSummary: vibeProfile.spoilerFreeSummary,
    overallVibe: vibeProfile.overallVibe,
    screenKeywords: vibeProfile.screenKeywords,
    candidates,
  });

  const allowedTmdbIds = new Set(candidates.map((candidate) => candidate.tmdbId));
  const adaptationIds = new Set<string>();
  const safeAdaptations = ranking.adaptations
    .filter((item) => allowedTmdbIds.has(item.tmdbId))
    .filter((item) => item.confidenceScore >= ADAPTATION_CONFIDENCE_THRESHOLD)
    .filter((item, index, all) => all.findIndex((entry) => entry.tmdbId === item.tmdbId) === index)
    .slice(0, 3);

  for (const adaptation of safeAdaptations) {
    adaptationIds.add(adaptation.tmdbId);
  }

  const safeSameVibe = ranking.sameVibe
    .filter((item) => allowedTmdbIds.has(item.tmdbId))
    .filter((item) => !adaptationIds.has(item.tmdbId))
    .filter((item, index, all) => all.findIndex((entry) => entry.tmdbId === item.tmdbId) === index)
    .slice(0, 6);

  if (safeSameVibe.length === 0) {
    throw new ScreenGenerationError("The AI provider did not select valid TMDB candidates.");
  }

  return {
    candidates,
    ranking: {
      adaptations: safeAdaptations,
      sameVibe: safeSameVibe,
    },
  };
}

async function collectTmdbCandidates({
  title,
  authors,
  screenKeywords,
  moodTags,
  themes,
}: {
  title: string;
  authors: string;
  screenKeywords: string[];
  moodTags: string[];
  themes: string[];
}) {
  const queries = buildTmdbQueries({ title, authors, screenKeywords, moodTags, themes });
  const candidateMap = new Map<string, TmdbScreenCandidate>();

  for (let index = 0; index < queries.length; index += 3) {
    const resultGroups = await Promise.all(
      queries.slice(index, index + 3).map((query) => searchTmdbScreens(query, 6)),
    );

    for (const results of resultGroups) {
      for (const candidate of results) {
        const key = `${candidate.type}:${candidate.tmdbId}`;

        if (!candidateMap.has(key)) {
          candidateMap.set(key, candidate);
        }
      }
    }

    if (candidateMap.size >= MAX_CANDIDATES) {
      break;
    }
  }

  return Array.from(candidateMap.values()).slice(0, MAX_CANDIDATES);
}

function buildTmdbQueries({
  title,
  authors,
  screenKeywords,
  moodTags,
  themes,
}: {
  title: string;
  authors: string;
  screenKeywords: string[];
  moodTags: string[];
  themes: string[];
}) {
  const seeds = [...screenKeywords, ...moodTags, ...themes]
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 10);

  return [
    title,
    `${title} ${authors}`,
    ...seeds,
    ...seeds.slice(0, 4).map((seed) => `${seed} fantasy`),
  ].filter((query, index, all) => query && all.indexOf(query) === index);
}

async function rankTmdbCandidates({
  bookTitle,
  authors,
  vibeSummary,
  overallVibe,
  screenKeywords,
  candidates,
}: {
  bookTitle: string;
  authors: string;
  vibeSummary: string;
  overallVibe: string;
  screenKeywords: string[];
  candidates: TmdbScreenCandidate[];
}) {
  try {
    const generated = await generateStructured({
      schema: screenMatchRankingSchema,
      temperature: 0.2,
      systemInstruction:
        "Classify and rank only the provided TMDB candidates. Mark ADAPTATION only when evidence is strong from the book title/author and candidate title/overview; otherwise leave adaptations empty. Keep same-vibe separate from adaptations. Do not invent movies, series, facts, or spoilers. Return only TMDB IDs from the candidate list and only the requested JSON structure.",
      prompt: JSON.stringify(
        {
          book: {
            title: bookTitle,
            authors,
          },
          vibe: {
            overallVibe,
            summary: vibeSummary,
            screenKeywords,
          },
          candidates: candidates.map((candidate) => ({
            tmdbId: candidate.tmdbId,
            type: candidate.type,
            title: candidate.title,
            overview: candidate.overview,
            releaseDate: candidate.releaseDate,
            voteAverage: candidate.voteAverage,
          })),
          rules: {
            adaptationConfidenceMinimum: ADAPTATION_CONFIDENCE_THRESHOLD,
            sameVibeMustNotDuplicateAdaptation: true,
            spoilerFreeExplanations: true,
          },
        },
        null,
        2,
      ),
    });

    return generated.output;
  } catch (error) {
    if (error instanceof AIProviderError) {
      throw new ScreenGenerationError(error.message, error.status);
    }

    throw error;
  }
}
