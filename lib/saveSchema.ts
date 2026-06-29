import { z } from "zod";
import type { QuoteView, ReviewView } from "@/lib/reviewQuoteSchema";
import type { ScreenCardView } from "@/lib/screenSchema";
import type { SongCardView } from "@/lib/songSchema";

export const saveBookSchema = z.object({
  bookId: z.string().uuid(),
});

export const saveSongSchema = z.object({
  songId: z.string().uuid(),
});

export const saveScreenSchema = z.object({
  screenTitleId: z.string().uuid(),
});

export type SavedBookView = {
  id: string;
  title: string;
  author: string;
  format: string;
  year: string;
  summary: string;
  coverUrl: string | null;
};

export type ProfileActivityView = {
  user: {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string | null;
    bio: string | null;
  };
  savedBooks: SavedBookView[];
  savedSongs: SongCardView[];
  savedScreens: ScreenCardView[];
  reviews: ReviewView[];
  quotes: QuoteView[];
};
