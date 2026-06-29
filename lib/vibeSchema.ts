import { z } from "zod";

export const vibeOutputSchema = z.object({
  overallVibe: z.string().min(3).max(500),
  spoilerFreeSummary: z.string().min(20).max(2000),
  moodTags: z.array(z.string().min(1).max(120)).min(2).max(8),
  themes: z.array(z.string().min(1).max(200)).min(2).max(8),
  tone: z.string().min(3).max(500),
  pacing: z.string().min(3).max(500),
  emotionalIntensity: z.number().int().min(1).max(10),
  musicKeywords: z.array(z.string().min(1).max(160)).min(2).max(8),
  screenKeywords: z.array(z.string().min(1).max(160)).min(2).max(8),
  bestReadingMood: z.string().min(3).max(1000),
});

export type VibeOutput = z.infer<typeof vibeOutputSchema>;

export type VibeProfileView = VibeOutput & {
  id: string;
  bookId: string;
  promptVersion: string | null;
  model: string | null;
  source: string;
  createdAt: string;
};
