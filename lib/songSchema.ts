import { z } from "zod";
import {
  musicProviderSchema,
  songCandidateSchema,
  type SongCandidate,
} from "@/lib/music/normalizeTrack";

export { songCandidateSchema };
export type { SongCandidate };

export const songRankingSchema = z.object({
  recommendations: z
    .array(
      z.object({
        providerTrackId: z.string().min(1),
        vibe: z.string().min(3).max(300),
        whyItFits: z.string().min(20).max(1000),
        bestFor: z.string().min(3).max(500),
        confidenceScore: z.number().min(0).max(1),
      }),
    )
    .min(1)
    .max(6),
});

export type SongRanking = z.infer<typeof songRankingSchema>;

export type SongCardView = {
  id: string;
  songId: string;
  title: string;
  artist: string;
  album: string | null;
  coverUrl: string | null;
  provider: z.infer<typeof musicProviderSchema>;
  providerTrackId: string;
  externalUrl: string;
  previewUrl: string | null;
  youtubeQuery: string;
  vibe: string;
  whyItFits: string;
  bestFor: string;
  confidenceScore: number;
  saved?: boolean;
};
