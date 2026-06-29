"use client";

import { useState } from "react";
import { Quote } from "lucide-react";

export type QuoteCardQuote = {
  text: string;
  source?: string;
  whyLiked?: string | null;
  spoiler?: boolean;
  user?: {
    displayName: string;
  };
};

export function QuoteCard({ quote }: { quote: QuoteCardQuote }) {
  const [showSpoiler, setShowSpoiler] = useState(false);
  const isSpoiler = Boolean(quote.spoiler);
  const isHidden = isSpoiler && !showSpoiler;
  const source = quote.source ?? quote.user?.displayName ?? "PageVibe reader";

  return (
    <figure className="rounded-md border border-line bg-glass p-5">
      <Quote aria-hidden="true" className="size-5 text-violet" />
      {isSpoiler ? (
        <button
          type="button"
          onClick={() => setShowSpoiler((value) => !value)}
          className="mt-4 rounded-md border border-violet/40 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet"
        >
          {showSpoiler ? "Hide spoiler" : "Show spoiler"}
        </button>
      ) : null}
      <blockquote className="mt-4 font-serif text-2xl font-semibold leading-snug text-foreground">
        &quot;{isHidden ? "This quote contains spoilers." : quote.text}&quot;
      </blockquote>
      {quote.whyLiked && !isHidden ? (
        <p className="mt-4 text-sm leading-6 text-muted">{quote.whyLiked}</p>
      ) : null}
      <figcaption className="mt-4 text-sm text-muted">{source}</figcaption>
    </figure>
  );
}
