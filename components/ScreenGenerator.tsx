"use client";

import { useState, useTransition } from "react";
import { EmptyState } from "@/components/EmptyState";
import { ScreenCard } from "@/components/ScreenCard";
import type { ScreenMatchesView } from "@/lib/screenSchema";
import { cn } from "@/lib/utils";

const tabs = ["Adaptations", "Same Vibe"] as const;

type ScreenTab = (typeof tabs)[number];

type ScreensResponse = {
  ok: boolean;
  cached?: boolean;
  screens?: ScreenMatchesView;
  error?: string;
};

type ScreenGeneratorProps = {
  bookId: string;
  initialScreens: ScreenMatchesView;
};

const emptyScreens: ScreenMatchesView = {
  adaptations: [],
  sameVibe: [],
};

export function ScreenGenerator({ bookId, initialScreens }: ScreenGeneratorProps) {
  const [activeTab, setActiveTab] = useState<ScreenTab>("Adaptations");
  const [screens, setScreens] = useState(initialScreens);
  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const hasScreens = screens.adaptations.length > 0 || screens.sameVibe.length > 0;

  async function generateScreens() {
    setIsLoading(true);
    setError(undefined);

    try {
      const response = await fetch(`/api/books/${bookId}/screen/generate`, {
        method: "POST",
      });
      const data = (await response.json()) as ScreensResponse;

      if (!response.ok || !data.ok || !data.screens) {
        setError(data.error ?? "Could not generate screen matches.");
        return;
      }

      startTransition(() => {
        setScreens(data.screens ?? emptyScreens);
      });
    } catch {
      setError("Could not generate screen matches. Check TMDB, Gemini, and database configuration.");
    } finally {
      setIsLoading(false);
    }
  }

  const visibleScreens = activeTab === "Adaptations" ? screens.adaptations : screens.sameVibe;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="rounded-md border border-line bg-background/38 p-5 backdrop-blur-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber">
              Movies and series
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground">
              Adaptations and same-vibe screens
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              PageVibe searches TMDB first, then separates strong adaptation
              evidence from same-vibe recommendations.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void generateScreens()}
            disabled={isLoading || isPending}
            className="min-h-12 rounded-md bg-amber px-5 text-sm font-bold text-[#180f08] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Generating..." : hasScreens ? "Screens Cached" : "Generate Screens"}
          </button>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto" role="tablist" aria-label="Screen match sections">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={cn(
                "min-h-11 rounded-md px-4 py-2 text-sm font-semibold text-muted transition-colors duration-200 hover:bg-glass hover:text-foreground",
                activeTab === tab && "bg-amber text-[#180f08] hover:bg-amber hover:text-[#180f08]",
              )}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {error ? (
          <p className="mt-4 rounded-md border border-rose/50 bg-rose/10 px-4 py-3 text-sm text-rose">
            {error}
          </p>
        ) : null}

        {isLoading ? (
          <div className="mt-6 grid gap-4 md:grid-cols-3" aria-label="Generating screen matches">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-64 rounded-md border border-line bg-background/50 motion-safe:animate-pulse"
              />
            ))}
          </div>
        ) : null}

        {!isLoading && visibleScreens.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-3" role="tabpanel">
            {visibleScreens.map((screen) => (
              <ScreenCard key={screen.id} screen={screen} />
            ))}
          </div>
        ) : null}

        {!isLoading && visibleScreens.length === 0 ? (
          <div className="mt-6" role="tabpanel">
            {activeTab === "Adaptations" ? (
              <EmptyState
                title="No confirmed adaptation found"
                description="PageVibe only labels adaptations when TMDB candidates and AI classification provide strong evidence."
              />
            ) : (
              <EmptyState
                title="No same-vibe screen matches yet"
                description="Generate screen matches after a vibe profile exists. Cached matches will appear here on later visits."
              />
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
