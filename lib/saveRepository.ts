import { z } from "zod";
import type {
  Book,
  Prisma,
  ScreenTitle,
  Song,
  User,
} from "@/lib/generated/prisma/client";
import { getDb, hasDatabaseConfig } from "@/lib/db";
import type { ProfileActivityView, SavedBookView } from "@/lib/saveSchema";
import { serializeQuote, serializeReview } from "@/lib/reviewQuoteRepository";
import { serializeScreenMatch } from "@/lib/screenRepository";
import { serializeSongMatch } from "@/lib/songRepository";
import type { ScreenCardView } from "@/lib/screenSchema";
import type { SongCardView } from "@/lib/songSchema";

export function canUseSaveDatabase() {
  return hasDatabaseConfig();
}

export function buildProfileLookup(username: string): Prisma.UserWhereInput {
  const identifiers: Prisma.UserWhereInput[] = [{ username }];

  if (z.uuid().safeParse(username).success) {
    identifiers.push({ id: username });
  }

  identifiers.push({
    email: {
      startsWith: `${username}@`,
    },
  });

  return { OR: identifiers };
}

export async function saveBook(userId: string, bookId: string) {
  const db = getDb();

  return db.savedBook.upsert({
    where: {
      userId_bookId: {
        userId,
        bookId,
      },
    },
    update: {},
    create: {
      userId,
      bookId,
    },
  });
}

export async function unsaveBook(userId: string, bookId: string) {
  const db = getDb();

  await db.savedBook.deleteMany({
    where: {
      userId,
      bookId,
    },
  });
}

export async function saveSong(userId: string, songId: string) {
  const db = getDb();

  return db.savedSong.upsert({
    where: {
      userId_songId: {
        userId,
        songId,
      },
    },
    update: {},
    create: {
      userId,
      songId,
    },
  });
}

export async function unsaveSong(userId: string, songId: string) {
  const db = getDb();

  await db.savedSong.deleteMany({
    where: {
      userId,
      songId,
    },
  });
}

export async function saveScreen(userId: string, screenTitleId: string) {
  const db = getDb();

  return db.savedScreen.upsert({
    where: {
      userId_screenTitleId: {
        userId,
        screenTitleId,
      },
    },
    update: {},
    create: {
      userId,
      screenTitleId,
    },
  });
}

export async function unsaveScreen(userId: string, screenTitleId: string) {
  const db = getDb();

  await db.savedScreen.deleteMany({
    where: {
      userId,
      screenTitleId,
    },
  });
}

export async function getProfileActivity(username: string): Promise<ProfileActivityView | null> {
  if (!canUseSaveDatabase()) {
    return null;
  }

  const db = getDb();
  const user = await db.user.findFirst({
    where: buildProfileLookup(username),
    include: {
      savedBooks: {
        include: {
          book: {
            include: {
              authors: {
                include: {
                  author: true,
                },
                orderBy: {
                  sortOrder: "asc",
                },
              },
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },
      savedSongs: {
        include: {
          song: {
            include: {
              bookMatches: {
                include: {
                  song: true,
                },
                take: 1,
              },
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },
      savedScreens: {
        include: {
          screenTitle: {
            include: {
              bookMatches: {
                include: {
                  screenTitle: true,
                },
                take: 1,
              },
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },
      reviews: {
        include: {
          user: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 20,
      },
      quotes: {
        include: {
          user: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 20,
      },
    },
  });

  if (!user) {
    return null;
  }

  return {
    user: serializeProfileUser(user),
    savedBooks: user.savedBooks.map((item) => serializeSavedBook(item.book)),
    savedSongs: user.savedSongs.map((item) =>
      markSavedSong(
        item.song.bookMatches[0]
          ? serializeSongMatch(item.song.bookMatches[0])
          : serializeSavedSong(item.song),
      ),
    ),
    savedScreens: user.savedScreens.map((item) =>
      markSavedScreen(
        item.screenTitle.bookMatches[0]
          ? serializeScreenMatch(item.screenTitle.bookMatches[0])
          : serializeSavedScreen(item.screenTitle),
      ),
    ),
    reviews: user.reviews.map(serializeReview),
    quotes: user.quotes.map(serializeQuote),
  };
}

function markSavedSong(song: SongCardView): SongCardView {
  return { ...song, saved: true };
}

function markSavedScreen(screen: ScreenCardView): ScreenCardView {
  return { ...screen, saved: true };
}

function serializeProfileUser(user: User) {
  const fallbackUsername = user.email?.split("@")[0] ?? user.id;

  return {
    id: user.id,
    username: user.username ?? fallbackUsername,
    displayName: user.displayName ?? user.username ?? fallbackUsername,
    avatarUrl: user.avatarUrl,
    bio: user.bio,
  };
}

function serializeSavedBook(
  book: Book & {
    authors: Array<{
      author: {
        name: string;
      };
    }>;
  },
): SavedBookView {
  return {
    id: book.id,
    title: book.title,
    author:
      book.authors.length > 0
        ? book.authors.map((entry) => entry.author.name).join(", ")
        : "Unknown author",
    format: book.type.replace("_", " ").toLowerCase(),
    year: book.publishedDate ?? "Unknown year",
    summary: stripHtml(book.description ?? "No description is available."),
    coverUrl: book.coverUrl,
  };
}

function serializeSavedSong(song: Song): SongCardView {
  const provider = song.spotifyId?.startsWith("itunes:") ? "ITUNES" : "SPOTIFY";

  return {
    id: song.id,
    songId: song.id,
    title: song.title,
    artist: song.artist,
    album: song.album,
    coverUrl: song.artworkUrl,
    provider,
    providerTrackId: song.spotifyId?.replace(/^itunes:/, "") ?? song.id,
    externalUrl:
      song.spotifyUrl ??
      (song.spotifyId ? `https://open.spotify.com/track/${song.spotifyId}` : ""),
    previewUrl: song.previewUrl,
    youtubeQuery: `${song.title} ${song.artist}`,
    vibe: "Saved song",
    whyItFits: "Saved from your PageVibe recommendations.",
    bestFor: "Returning to a favorite reading mood",
    confidenceScore: 1,
  };
}

function serializeSavedScreen(screenTitle: ScreenTitle): ScreenCardView {
  return {
    id: screenTitle.id,
    screenTitleId: screenTitle.id,
    title: screenTitle.title,
    type: screenTitle.type,
    posterUrl: screenTitle.posterUrl,
    overview: screenTitle.overview,
    releaseDate: screenTitle.releaseDate?.toISOString() ?? null,
    reason: "Saved from your PageVibe screen matches.",
    confidenceScore: 1,
  };
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "");
}
