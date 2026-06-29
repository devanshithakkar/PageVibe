import { z } from "zod";

export const tmdbScreenCandidateSchema = z.object({
  tmdbId: z.string().min(1),
  type: z.enum(["MOVIE", "SERIES"]),
  title: z.string().min(1),
  overview: z.string().nullable(),
  posterUrl: z.string().url().nullable(),
  releaseDate: z.string().nullable(),
  voteAverage: z.number().nullable(),
});

export type TmdbScreenCandidate = z.infer<typeof tmdbScreenCandidateSchema>;

const rankedScreenSchema = z.object({
  tmdbId: z.string().min(1),
  reason: z.string().min(20).max(360),
  confidenceScore: z.number().min(0).max(1),
});

export const screenMatchRankingSchema = z.object({
  adaptations: z.array(rankedScreenSchema).max(3),
  sameVibe: z.array(rankedScreenSchema).min(1).max(6),
});

export type ScreenMatchRanking = z.infer<typeof screenMatchRankingSchema>;

export type ScreenCardView = {
  id: string;
  screenTitleId: string;
  title: string;
  type: "MOVIE" | "SERIES" | "ANIME";
  posterUrl: string | null;
  overview: string | null;
  releaseDate: string | null;
  reason: string;
  confidenceScore: number;
  saved?: boolean;
};

export type ScreenMatchesView = {
  adaptations: ScreenCardView[];
  sameVibe: ScreenCardView[];
};
