"use client";

import { useState, useTransition } from "react";
import { VibeCard } from "@/components/VibeCard";
import type { VibeProfileView } from "@/lib/vibeSchema";

type VibeResponse = {
  ok: boolean;
  cached?: boolean;
  vibe?: VibeProfileView | null;
  error?: string;
};

type VibeGeneratorProps = {
  bookId: string;
  initialVibe: VibeProfileView | null;
};

export function VibeGenerator({ bookId, initialVibe }: VibeGeneratorProps) {
  const [vibe, setVibe] = useState(initialVibe);
  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function generateVibe() {
    setIsLoading(true);
    setError(undefined);

    try {
      const response = await fetch(`/api/books/${bookId}/vibe`, {
        method: "POST",
      });
      const data = (await response.json()) as VibeResponse;

      if (!response.ok || !data.ok || !data.vibe) {
        setError(data.error ?? "Could not generate vibe profile.");
        return;
      }

      startTransition(() => {
        setVibe(data.vibe ?? null);
      });
    } catch {
      setError("Could not generate vibe profile. Check Gemini and database configuration.");
    } finally {
      setIsLoading(false);
    }
  }

  if (vibe) {
    return (
      <VibeCard
        title={vibe.overallVibe}
        score={`${vibe.emotionalIntensity}/10`}
        description={vibe.spoilerFreeSummary}
        tags={[...vibe.moodTags, ...vibe.themes].slice(0, 10)}
        tone={vibe.tone}
        pacing={vibe.pacing}
        bestReadingMood={vibe.bestReadingMood}
        musicKeywords={vibe.musicKeywords}
        screenKeywords={vibe.screenKeywords}
      />
    );
  }

  return (
    <section className="rounded-md border border-violet/40 bg-glass p-5 shadow-[var(--shadow)] backdrop-blur-xl">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet">
        AI vibe profile
      </p>
      <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground">
        Generate spoiler-free vibe
      </h2>
      <p className="mt-4 text-sm leading-6 text-muted">
        PageVibe will use this stored book metadata to create one structured,
        spoiler-free vibe profile. Repeated calls use the cached database
        profile.
      </p>
      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-md border border-rose/50 bg-rose/10 px-4 py-3 text-sm text-rose"
        >
          {error}
        </p>
      ) : null}
      {isLoading ? (
        <div
          className="mt-5 grid gap-3"
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          <span className="sr-only">Generating a spoiler-free vibe profile</span>
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              aria-hidden="true"
              className="h-12 rounded-md border border-line bg-background/50 motion-safe:animate-pulse"
            />
          ))}
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => void generateVibe()}
        disabled={isLoading || isPending}
        className="mt-5 min-h-12 rounded-md bg-amber px-5 text-sm font-bold text-[#180f08] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Generating..." : "Generate Vibe"}
      </button>
    </section>
  );
}
