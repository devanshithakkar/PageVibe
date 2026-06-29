"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export type ReviewCardReview = {
  name?: string;
  text?: string;
  rating: number | string;
  body?: string;
  spoiler?: boolean;
  user?: {
    displayName: string;
  };
};

export function ReviewCard({ review }: { review: ReviewCardReview }) {
  const [showSpoiler, setShowSpoiler] = useState(false);
  const isSpoiler = Boolean(review.spoiler);
  const isHidden = isSpoiler && !showSpoiler;
  const displayName = review.user?.displayName ?? review.name ?? "PageVibe reader";
  const text = review.body ?? review.text ?? "";

  return (
    <article className="rounded-md border border-line bg-glass p-4">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold text-foreground">{displayName}</h3>
        <span className="flex items-center gap-1 text-sm text-amber">
          <Star aria-hidden="true" className="size-4" />
          {review.rating}
        </span>
      </div>
      {isSpoiler ? (
        <button
          type="button"
          onClick={() => setShowSpoiler((value) => !value)}
          className="mt-4 rounded-md border border-amber/40 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-amber"
        >
          {showSpoiler ? "Hide spoiler" : "Show spoiler"}
        </button>
      ) : null}
      <p
        className={
          isHidden
            ? "mt-4 select-none text-sm leading-6 text-muted blur-sm"
            : "mt-4 text-sm leading-6 text-muted"
        }
      >
        &quot;{isHidden ? "This review contains spoilers." : text}&quot;
      </p>
    </article>
  );
}
