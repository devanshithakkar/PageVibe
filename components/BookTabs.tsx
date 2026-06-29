"use client";

import { useState } from "react";
import { QuoteCard } from "@/components/QuoteCard";
import { ReviewCard } from "@/components/ReviewCard";
import { ScreenCard } from "@/components/ScreenCard";
import { SongCard } from "@/components/SongCard";
import { VibeCard } from "@/components/VibeCard";
import type { MockQuote, MockReview, MockScreen, MockSong } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const tabs = ["Vibe", "Songs", "Screens", "Reviews", "Quotes"] as const;

type TabName = (typeof tabs)[number];

type BookTabsProps = {
  vibe: {
    title: string;
    score: string;
    description: string;
    tags: string[];
  };
  songs: MockSong[];
  screens: MockScreen[];
  reviews: MockReview[];
  quotes: MockQuote[];
};

export function BookTabs({
  vibe,
  songs,
  screens,
  reviews,
  quotes,
}: BookTabsProps) {
  const [activeTab, setActiveTab] = useState<TabName>("Vibe");

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="rounded-md border border-line bg-background/38 p-3 backdrop-blur-xl">
        <div
          className="flex gap-2 overflow-x-auto"
          role="tablist"
          aria-label="Book detail sections"
        >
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
      </div>

      <div className="mt-6" role="tabpanel">
        {activeTab === "Vibe" ? <VibeCard {...vibe} /> : null}
        {activeTab === "Songs" ? (
          <div className="grid gap-4 md:grid-cols-3">
            {songs.map((song) => (
              <SongCard key={song.title} song={song} />
            ))}
          </div>
        ) : null}
        {activeTab === "Screens" ? (
          <div className="grid gap-4 md:grid-cols-3">
            {screens.map((screen) => (
              <ScreenCard key={screen.title} screen={screen} />
            ))}
          </div>
        ) : null}
        {activeTab === "Reviews" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        ) : null}
        {activeTab === "Quotes" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {quotes.map((quote) => (
              <QuoteCard key={quote.text} quote={quote} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
