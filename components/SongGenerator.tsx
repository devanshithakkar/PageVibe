"use client";

import { useState, useTransition } from "react";
import { SongCard } from "@/components/SongCard";
import type { SongCardView } from "@/lib/songSchema";

type SongsResponse = {
  ok: boolean;
  cached?: boolean;
  songs?: SongCardView[];
  error?: string;
};

type SongGeneratorProps = {
  bookId: string;
  initialSongs: SongCardView[];
};

export function SongGenerator({ bookId, initialSongs }: SongGeneratorProps) {
  const [songs, setSongs] = useState(initialSongs);
  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function generateSongs() {
    setIsLoading(true);
    setError(undefined);

    try {
      const response = await fetch(`/api/books/${bookId}/songs/generate`, {
        method: "POST",
      });
      const data = (await response.json()) as SongsResponse;

      if (!response.ok || !data.ok || !data.songs?.length) {
        setError(data.error ?? "Could not generate song recommendations.");
        return;
      }

      startTransition(() => {
        setSongs(data.songs ?? []);
      });
    } catch {
      setError("Could not generate songs. Check iTunes, Gemini, and database configuration.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="rounded-md border border-line bg-background/38 p-5 backdrop-blur-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose">
              Songs
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground">
              iTunes-backed reading matches
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              PageVibe searches iTunes first, then ranks only real songs
              against the cached vibe profile.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void generateSongs()}
            disabled={isLoading || isPending}
            className="min-h-12 rounded-md bg-rose px-5 text-sm font-bold text-[#19080d] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Generating..." : songs.length > 0 ? "Songs Cached" : "Generate Songs"}
          </button>
        </div>

        {error ? (
          <p className="mt-4 rounded-md border border-rose/50 bg-rose/10 px-4 py-3 text-sm text-rose">
            {error}
          </p>
        ) : null}

        {isLoading ? (
          <div className="mt-6 grid gap-4 md:grid-cols-3" aria-label="Generating songs">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-56 rounded-md border border-line bg-background/50 motion-safe:animate-pulse"
              />
            ))}
          </div>
        ) : null}

        {songs.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {songs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        ) : !isLoading ? (
          <div className="mt-6 rounded-md border border-line bg-background/45 p-5 text-sm text-muted">
            Generate song matches after a vibe profile exists. Cached matches
            will appear here on later visits without another AI call.
          </div>
        ) : null}
      </div>
    </section>
  );
}
