import type { BookScreenMatch, ScreenTitle, ScreenMatchType } from "@/lib/generated/prisma/client";
import { getDb, hasDatabaseConfig } from "@/lib/db";
import type {
  ScreenCardView,
  ScreenMatchesView,
  ScreenMatchRanking,
  TmdbScreenCandidate,
} from "@/lib/screenSchema";

type ScreenMatchWithTitle = BookScreenMatch & {
  screenTitle: ScreenTitle;
};

export function canUseScreenDatabase() {
  return hasDatabaseConfig();
}

export async function getBookScreenMatches(bookId: string) {
  if (!canUseScreenDatabase()) {
    return [];
  }

  const db = getDb();

  return db.bookScreenMatch.findMany({
    where: { bookId },
    include: {
      screenTitle: true,
    },
    orderBy: [{ matchType: "asc" }, { confidence: "desc" }, { createdAt: "asc" }],
  });
}

export async function saveBookScreenMatches({
  bookId,
  candidates,
  ranking,
}: {
  bookId: string;
  candidates: TmdbScreenCandidate[];
  ranking: ScreenMatchRanking;
}) {
  const candidateByTmdbId = new Map(candidates.map((candidate) => [candidate.tmdbId, candidate]));
  const savedMatches: ScreenMatchWithTitle[] = [];

  for (const item of ranking.adaptations) {
    const candidate = candidateByTmdbId.get(item.tmdbId);

    if (candidate) {
      savedMatches.push(
        await saveScreenMatch({
          bookId,
          candidate,
          matchType: "ADAPTATION",
          reason: item.reason,
          confidence: item.confidenceScore,
        }),
      );
    }
  }

  for (const item of ranking.sameVibe) {
    const candidate = candidateByTmdbId.get(item.tmdbId);

    if (candidate) {
      savedMatches.push(
        await saveScreenMatch({
          bookId,
          candidate,
          matchType: "SAME_VIBE",
          reason: item.reason,
          confidence: item.confidenceScore,
        }),
      );
    }
  }

  return savedMatches;
}

export function serializeScreenMatches(matches: ScreenMatchWithTitle[]): ScreenMatchesView {
  return {
    adaptations: matches
      .filter((match) => match.matchType === "ADAPTATION")
      .map(serializeScreenMatch),
    sameVibe: matches
      .filter((match) => match.matchType === "SAME_VIBE")
      .map(serializeScreenMatch),
  };
}

async function saveScreenMatch({
  bookId,
  candidate,
  matchType,
  reason,
  confidence,
}: {
  bookId: string;
  candidate: TmdbScreenCandidate;
  matchType: ScreenMatchType;
  reason: string;
  confidence: number;
}) {
  const db = getDb();
  const releaseDate = parseTmdbDate(candidate.releaseDate);

  const screenTitle = await db.screenTitle.upsert({
    where: {
      type_tmdbId: {
        type: candidate.type,
        tmdbId: candidate.tmdbId,
      },
    },
    update: {
      title: candidate.title,
      overview: candidate.overview,
      posterUrl: candidate.posterUrl,
      releaseDate,
    },
    create: {
      tmdbId: candidate.tmdbId,
      type: candidate.type,
      title: candidate.title,
      overview: candidate.overview,
      posterUrl: candidate.posterUrl,
      releaseDate,
    },
  });

  return db.bookScreenMatch.upsert({
    where: {
      bookId_screenTitleId_matchType: {
        bookId,
        screenTitleId: screenTitle.id,
        matchType,
      },
    },
    update: {
      source: "AI",
      reason,
      confidence,
    },
    create: {
      bookId,
      screenTitleId: screenTitle.id,
      matchType,
      source: "AI",
      reason,
      confidence,
    },
    include: {
      screenTitle: true,
    },
  });
}

export function serializeScreenMatch(match: ScreenMatchWithTitle): ScreenCardView {
  return {
    id: match.id,
    screenTitleId: match.screenTitle.id,
    title: match.screenTitle.title,
    type: match.screenTitle.type,
    posterUrl: match.screenTitle.posterUrl,
    overview: match.screenTitle.overview,
    releaseDate: match.screenTitle.releaseDate?.toISOString() ?? null,
    reason: match.reason ?? "Matched to this book's vibe.",
    confidenceScore: match.confidence ?? 0.5,
  };
}

function parseTmdbDate(value: string | null) {
  if (!value) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return Number.isNaN(date.getTime()) ? null : date;
}
