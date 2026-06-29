import { AIProviderError, assertAIConfigured, generateStructured } from "@/lib/ai";
import { findBookById } from "@/lib/bookRepository";
import { ITunesSearchError, searchITunesSongs } from "@/lib/music/itunes";
import type { SongCandidate } from "@/lib/music/normalizeTrack";
import { songRankingSchema, type SongRanking } from "@/lib/songSchema";
import { getLatestVibeProfile } from "@/lib/vibeRepository";

const MAX_CANDIDATES = 28;

export class SongGenerationError extends Error {
  constructor(message: string, readonly status = 500) {
    super(message);
  }
}

export async function generateSongRecommendations(bookId: string): Promise<{
  tracks: SongCandidate[];
  ranking: SongRanking;
}> {
  const book = await findBookById(bookId);

  if (!book) {
    throw new SongGenerationError("Book not found.", 404);
  }

  const vibeProfile = await getLatestVibeProfile(bookId);

  if (!vibeProfile) {
    throw new SongGenerationError("Generate a vibe profile before song recommendations.", 409);
  }

  try {
    assertAIConfigured();
  } catch (error) {
    if (error instanceof AIProviderError) {
      throw new SongGenerationError(error.message, error.status);
    }

    throw error;
  }

  let tracks: SongCandidate[];

  try {
    tracks = await collectITunesCandidates({
      title: book.title,
      authors:
        book.authors.length > 0
          ? book.authors.map((entry) => entry.author.name).join(", ")
          : "Unknown author",
      musicKeywords: vibeProfile.musicKeywords,
      moodTags: vibeProfile.moodTags,
      tone: vibeProfile.tone,
    });
  } catch (error) {
    if (error instanceof ITunesSearchError) {
      throw new SongGenerationError(error.message, error.status);
    }

    throw error;
  }

  if (tracks.length < 3) {
    throw new SongGenerationError("iTunes did not return enough real songs to rank.", 502);
  }

  const ranking = await rankSongCandidates({
    bookTitle: book.title,
    vibeSummary: vibeProfile.spoilerFreeSummary,
    overallVibe: vibeProfile.overallVibe,
    musicKeywords: vibeProfile.musicKeywords,
    candidates: tracks,
  });

  const allowedTrackIds = new Set(tracks.map((track) => track.providerTrackId));
  const safeRecommendations = ranking.recommendations
    .filter((recommendation) => allowedTrackIds.has(recommendation.providerTrackId))
    .filter(
      (recommendation, index, all) =>
        all.findIndex((item) => item.providerTrackId === recommendation.providerTrackId) === index,
    )
    .slice(0, 6);

  if (safeRecommendations.length === 0) {
    throw new SongGenerationError("The AI provider did not select valid iTunes candidates.");
  }

  return {
    tracks,
    ranking: {
      recommendations: safeRecommendations,
    },
  };
}

async function collectITunesCandidates({
  title,
  authors,
  musicKeywords,
  moodTags,
  tone,
}: {
  title: string;
  authors: string;
  musicKeywords: string[];
  moodTags: string[];
  tone: string;
}) {
  const queries = buildMusicQueries({ title, authors, musicKeywords, moodTags, tone });
  const candidateMap = new Map<string, SongCandidate>();
  const resultGroups = await Promise.all(
    queries.map((query) => searchITunesSongs(query, 10)),
  );

  for (const results of resultGroups) {
    for (const track of results) {
      if (!candidateMap.has(track.providerTrackId)) {
        candidateMap.set(track.providerTrackId, track);
      }
    }
  }

  return Array.from(candidateMap.values()).slice(0, MAX_CANDIDATES);
}

function buildMusicQueries({
  title,
  authors,
  musicKeywords,
  moodTags,
  tone,
}: {
  title: string;
  authors: string;
  musicKeywords: string[];
  moodTags: string[];
  tone: string;
}) {
  const seeds = [...musicKeywords, ...moodTags, tone]
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 10);

  const queries = [
    ...seeds.map((seed) => `${seed} cinematic`),
    ...seeds.slice(0, 4).map((seed) => `${seed} reading playlist`),
    `${title} ${authors} soundtrack`,
  ];

  return [...new Set(queries)].slice(0, 3);
}

async function rankSongCandidates({
  bookTitle,
  vibeSummary,
  overallVibe,
  musicKeywords,
  candidates,
}: {
  bookTitle: string;
  vibeSummary: string;
  overallVibe: string;
  musicKeywords: string[];
  candidates: SongCandidate[];
}) {
  try {
    const generated = await generateStructured({
      schema: songRankingSchema,
      temperature: 0.2,
      systemInstruction:
        "Rank only the provided iTunes song candidates for a book vibe. Do not invent songs, artists, lyrics, albums, or availability. Do not quote lyrics. Return only providerTrackId values that appear in the candidates and return only the requested JSON structure.",
      prompt: JSON.stringify(
        {
          bookTitle,
          overallVibe,
          vibeSummary,
          musicKeywords,
          candidates: candidates.map((track) => ({
            provider: track.provider,
            providerTrackId: track.providerTrackId,
            title: track.title,
            artist: track.artist,
            album: track.album,
          })),
        },
        null,
        2,
      ),
    });

    return generated.output;
  } catch (error) {
    if (error instanceof AIProviderError) {
      throw new SongGenerationError(error.message, error.status);
    }

    throw error;
  }
}
