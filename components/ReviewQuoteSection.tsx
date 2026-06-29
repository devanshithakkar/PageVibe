"use client";

import { useState, useTransition } from "react";
import type { FormEventHandler } from "react";
import { QuoteCard } from "@/components/QuoteCard";
import { ReviewCard } from "@/components/ReviewCard";
import type { QuoteView, ReviewView } from "@/lib/reviewQuoteSchema";
import { cn } from "@/lib/utils";

const tabs = ["Reviews", "Quotes"] as const;

type TabName = (typeof tabs)[number];

type ReviewsResponse = {
  ok: boolean;
  reviews?: ReviewView[];
  error?: string;
};

type QuotesResponse = {
  ok: boolean;
  quotes?: QuoteView[];
  message?: string;
  error?: string;
};

type ReviewQuoteSectionProps = {
  bookId: string;
  initialReviews: ReviewView[];
  initialQuotes: QuoteView[];
};

export function ReviewQuoteSection({
  bookId,
  initialReviews,
  initialQuotes,
}: ReviewQuoteSectionProps) {
  const [activeTab, setActiveTab] = useState<TabName>("Reviews");
  const [reviews, setReviews] = useState(initialReviews);
  const quotes = initialQuotes;
  const [reviewError, setReviewError] = useState<string>();
  const [quoteError, setQuoteError] = useState<string>();
  const [pendingQuoteMessage, setPendingQuoteMessage] = useState<string>();
  const [isPending, startTransition] = useTransition();

  async function submitReview(formData: FormData) {
    setReviewError(undefined);

    const payload = {
      targetType: "BOOK",
      bookId,
      rating: Number(formData.get("rating")),
      body: String(formData.get("body") ?? ""),
      spoiler: formData.get("spoiler") === "on",
    };

    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as ReviewsResponse & { review?: ReviewView };

    if (!response.ok || !data.ok || !data.review) {
      setReviewError(data.error ?? "Could not post review.");
      return;
    }

    startTransition(() => {
      setReviews((current) => [data.review as ReviewView, ...current]);
    });
  }

  async function submitQuote(formData: FormData) {
    setQuoteError(undefined);
    setPendingQuoteMessage(undefined);

    const payload = {
      bookId,
      text: String(formData.get("text") ?? ""),
      whyLiked: String(formData.get("whyLiked") ?? ""),
      spoiler: formData.get("spoiler") === "on",
    };

    const response = await fetch("/api/quotes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as QuotesResponse;

    if (!response.ok || !data.ok) {
      setQuoteError(data.error ?? "Could not submit quote.");
      return;
    }

    setPendingQuoteMessage(data.message ?? "Quote submitted for approval.");
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="rounded-md border border-line bg-background/38 p-5 backdrop-blur-xl">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet">
            Community
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground">
            Reviews and favorite quotes
          </h2>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto" role="tablist" aria-label="Reviews and quotes">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={cn(
                "min-h-11 rounded-md px-4 py-2 text-sm font-semibold text-muted transition-colors duration-200 hover:bg-glass hover:text-foreground",
                activeTab === tab && "bg-violet text-[#12091f] hover:bg-violet hover:text-[#12091f]",
              )}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Reviews" ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-[22rem_1fr]">
            <ReviewForm
              error={reviewError}
              isPending={isPending}
              onSubmit={(event) => {
                event.preventDefault();
                void submitReview(new FormData(event.currentTarget));
                event.currentTarget.reset();
              }}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {reviews.length > 0 ? (
                reviews.map((review) => <ReviewCard key={review.id} review={review} />)
              ) : (
                <p className="rounded-md border border-line bg-background/45 p-5 text-sm text-muted">
                  No reviews yet.
                </p>
              )}
            </div>
          </div>
        ) : null}

        {activeTab === "Quotes" ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-[22rem_1fr]">
            <QuoteForm
              error={quoteError}
              pendingMessage={pendingQuoteMessage}
              onSubmit={(event) => {
                event.preventDefault();
                void submitQuote(new FormData(event.currentTarget));
                event.currentTarget.reset();
              }}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {quotes.length > 0 ? (
                quotes.map((quote) => <QuoteCard key={quote.id} quote={quote} />)
              ) : (
                <p className="rounded-md border border-line bg-background/45 p-5 text-sm text-muted">
                  No approved quotes yet.
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ReviewForm({
  error,
  isPending,
  onSubmit,
}: {
  error?: string;
  isPending: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
}) {
  return (
    <form onSubmit={onSubmit} className="rounded-md border border-line bg-glass p-4">
      <h3 className="font-semibold text-foreground">Write a review</h3>
      <label className="mt-4 block text-sm text-muted">
        Rating
        <select
          name="rating"
          required
          defaultValue="5"
          className="mt-2 min-h-11 w-full rounded-md border border-line bg-background px-3 text-foreground"
        >
          {[5, 4, 3, 2, 1].map((rating) => (
            <option key={rating} value={rating}>
              {rating}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-4 block text-sm text-muted">
        Review
        <textarea
          name="body"
          required
          minLength={10}
          maxLength={3000}
          rows={6}
          className="mt-2 w-full rounded-md border border-line bg-background px-3 py-3 text-foreground"
        />
      </label>
      <label className="mt-4 flex items-center gap-3 text-sm text-muted">
        <input name="spoiler" type="checkbox" className="size-4 accent-amber" />
        Contains spoilers
      </label>
      {error ? <p className="mt-4 text-sm text-rose">{error}</p> : null}
      <button
        type="submit"
        disabled={isPending}
        className="mt-5 min-h-11 rounded-md bg-violet px-4 text-sm font-bold text-[#12091f] disabled:opacity-60"
      >
        Post Review
      </button>
    </form>
  );
}

function QuoteForm({
  error,
  pendingMessage,
  onSubmit,
}: {
  error?: string;
  pendingMessage?: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
}) {
  return (
    <form onSubmit={onSubmit} className="rounded-md border border-line bg-glass p-4">
      <h3 className="font-semibold text-foreground">Add a favorite quote</h3>
      <label className="mt-4 block text-sm text-muted">
        Quote
        <textarea
          name="text"
          required
          maxLength={300}
          rows={4}
          className="mt-2 w-full rounded-md border border-line bg-background px-3 py-3 text-foreground"
        />
      </label>
      <label className="mt-4 block text-sm text-muted">
        Why you liked it
        <textarea
          name="whyLiked"
          maxLength={500}
          rows={3}
          className="mt-2 w-full rounded-md border border-line bg-background px-3 py-3 text-foreground"
        />
      </label>
      <label className="mt-4 flex items-center gap-3 text-sm text-muted">
        <input name="spoiler" type="checkbox" className="size-4 accent-amber" />
        Contains spoilers
      </label>
      {error ? <p className="mt-4 text-sm text-rose">{error}</p> : null}
      {pendingMessage ? <p className="mt-4 text-sm text-amber">{pendingMessage}</p> : null}
      <button
        type="submit"
        className="mt-5 min-h-11 rounded-md bg-violet px-4 text-sm font-bold text-[#12091f]"
      >
        Submit Quote
      </button>
    </form>
  );
}
