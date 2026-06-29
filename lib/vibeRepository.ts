import type { VibeProfile } from "@/lib/generated/prisma/client";
import { getDb, hasDatabaseConfig } from "@/lib/db";
import type { VibeOutput, VibeProfileView } from "@/lib/vibeSchema";

export function canUseVibeDatabase() {
  return hasDatabaseConfig();
}

export async function getLatestVibeProfile(bookId: string) {
  if (!canUseVibeDatabase()) {
    return null;
  }

  const db = getDb();

  return db.vibeProfile.findFirst({
    where: { bookId },
    orderBy: { createdAt: "desc" },
  });
}

export async function saveVibeProfile({
  bookId,
  output,
  model,
  promptVersion,
}: {
  bookId: string;
  output: VibeOutput;
  model: string;
  promptVersion: string;
}) {
  const db = getDb();

  return db.vibeProfile.create({
    data: {
      bookId,
      source: "AI",
      promptVersion,
      model,
      summary: output.spoilerFreeSummary,
      overallVibe: output.overallVibe,
      spoilerFreeSummary: output.spoilerFreeSummary,
      moodTags: output.moodTags,
      themeTags: output.themes,
      themes: output.themes,
      tone: output.tone,
      pacing: output.pacing,
      emotionalIntensity: output.emotionalIntensity,
      musicKeywords: output.musicKeywords,
      screenKeywords: output.screenKeywords,
      bestReadingMood: output.bestReadingMood,
      contentWarnings: [],
      confidence: null,
    },
  });
}

export function serializeVibeProfile(profile: VibeProfile): VibeProfileView {
  return {
    id: profile.id,
    bookId: profile.bookId,
    source: profile.source,
    promptVersion: profile.promptVersion,
    model: profile.model,
    createdAt: profile.createdAt.toISOString(),
    overallVibe: profile.overallVibe,
    spoilerFreeSummary: profile.spoilerFreeSummary,
    moodTags: profile.moodTags,
    themes: profile.themes,
    tone: profile.tone,
    pacing: profile.pacing,
    emotionalIntensity: profile.emotionalIntensity,
    musicKeywords: profile.musicKeywords,
    screenKeywords: profile.screenKeywords,
    bestReadingMood: profile.bestReadingMood,
  };
}
