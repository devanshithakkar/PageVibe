import type { BookSongMatch, Song } from "@/lib/generated/prisma/client";
import { getDb, hasDatabaseConfig } from "@/lib/db";
import type { SongCandidate } from "@/lib/music/normalizeTrack";
import type { SongCardView, SongRanking } from "@/lib/songSchema";

type SongMatchWithSong = BookSongMatch & {
  song: Song;
};

export function canUseSongDatabase() {
  return hasDatabaseConfig();
}

export async function getBookSongMatches(bookId: string) {
  if (!canUseSongDatabase()) {
    return [];
  }

  const db = getDb();

  return db.bookSongMatch.findMany({
    where: { bookId },
    include: {
      song: true,
    },
    orderBy: [{ confidenceScore: "desc" }, { createdAt: "asc" }],
  });
}

export async function saveBookSongMatches({
  bookId,
  tracks,
  ranking,
}: {
  bookId: string;
  tracks: SongCandidate[];
  ranking: SongRanking;
}) {
  const db = getDb();
  const trackByProviderId = new Map(
    tracks.map((track) => [track.providerTrackId, track]),
  );
  const savedMatches: SongMatchWithSong[] = [];

  for (const recommendation of ranking.recommendations) {
    const track = trackByProviderId.get(recommendation.providerTrackId);

    if (!track) {
      continue;
    }

    const storageProviderId = `${track.provider.toLowerCase()}:${track.providerTrackId}`;
    const song = await db.song.upsert({
      where: {
        spotifyId: storageProviderId,
      },
      update: {
        title: track.title,
        artist: track.artist,
        album: track.album,
        artworkUrl: track.artworkUrl,
        spotifyUrl: track.externalUrl,
        previewUrl: track.previewUrl,
        durationMs: track.durationMs,
      },
      create: {
        spotifyId: storageProviderId,
        title: track.title,
        artist: track.artist,
        album: track.album,
        artworkUrl: track.artworkUrl,
        spotifyUrl: track.externalUrl,
        previewUrl: track.previewUrl,
        durationMs: track.durationMs,
      },
    });

    const match = await db.bookSongMatch.upsert({
      where: {
        bookId_songId: {
          bookId,
          songId: song.id,
        },
      },
      update: {
        source: "AI",
        reason: recommendation.whyItFits,
        mood: recommendation.vibe,
        vibe: recommendation.vibe,
        whyItFits: recommendation.whyItFits,
        bestFor: recommendation.bestFor,
        confidence: recommendation.confidenceScore,
        confidenceScore: recommendation.confidenceScore,
      },
      create: {
        bookId,
        songId: song.id,
        source: "AI",
        reason: recommendation.whyItFits,
        mood: recommendation.vibe,
        vibe: recommendation.vibe,
        whyItFits: recommendation.whyItFits,
        bestFor: recommendation.bestFor,
        confidence: recommendation.confidenceScore,
        confidenceScore: recommendation.confidenceScore,
      },
      include: {
        song: true,
      },
    });

    savedMatches.push(match);
  }

  return savedMatches;
}

export function serializeSongMatch(match: SongMatchWithSong): SongCardView {
  const title = match.song.title;
  const artist = match.song.artist;
  const provider = match.song.spotifyId?.startsWith("itunes:") ? "ITUNES" : "SPOTIFY";
  const providerTrackId = match.song.spotifyId?.replace(/^itunes:/, "") ?? match.song.id;

  return {
    id: match.id,
    songId: match.song.id,
    title,
    artist,
    album: match.song.album,
    coverUrl: match.song.artworkUrl,
    provider,
    providerTrackId,
    externalUrl:
      match.song.spotifyUrl ??
      (match.song.spotifyId ? `https://open.spotify.com/track/${match.song.spotifyId}` : ""),
    previewUrl: match.song.previewUrl,
    youtubeQuery: `${title} ${artist}`,
    vibe: match.vibe ?? match.mood ?? "Vibe match",
    whyItFits: match.whyItFits ?? match.reason,
    bestFor: match.bestFor ?? "A focused reading session",
    confidenceScore: match.confidenceScore ?? match.confidence ?? 0.5,
  };
}
