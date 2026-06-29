"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import type { NormalizedBookResult } from "@/lib/normalize";

type SearchResult = NormalizedBookResult & {
  id?: string;
};

type SearchResponse = {
  ok: boolean;
  source?: "local" | "google" | "mixed";
  results: SearchResult[];
  error?: string;
};

type BookDiscoveryProps = {
  initialQuery: string;
};

export function BookDiscovery({ initialQuery }: BookDiscoveryProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [submittedQuery, setSubmittedQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [source, setSource] = useState<SearchResponse["source"]>();
  const [error, setError] = useState<string>();
  const [needsLogin, setNeedsLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [savingSourceId, setSavingSourceId] = useState<string>();
  const [isPending, startTransition] = useTransition();

  const hasQuery = submittedQuery.trim().length > 0;

  useEffect(() => {
    if (!hasQuery) {
      return;
    }

    const controller = new AbortController();

    async function searchBooks() {
      setIsLoading(true);
      setError(undefined);
      setNeedsLogin(false);

      try {
        const response = await fetch(
          `/api/books/search?q=${encodeURIComponent(submittedQuery)}`,
          {
            signal: controller.signal,
          },
        );
        const data = (await response.json()) as SearchResponse;

        if (!response.ok || !data.ok) {
          setResults([]);
          setSource(undefined);
          setError(data.error ?? "Search failed.");
          return;
        }

        setResults(data.results);
        setSource(data.source);
      } catch (searchError) {
        if (searchError instanceof DOMException && searchError.name === "AbortError") {
          return;
        }

        setResults([]);
        setSource(undefined);
        setError("Search failed. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    void searchBooks();

    return () => {
      controller.abort();
    };
  }, [hasQuery, submittedQuery]);

  const helperText = useMemo(() => {
    if (!hasQuery) {
      return "Search is live. PageVibe checks saved records first, then Google Books.";
    }

    if (isLoading) {
      return "Searching local database, then Google Books if needed.";
    }

    if (source === "local") {
      return "Showing local database results.";
    }

    if (source === "mixed") {
      return "Showing local results plus normalized Google Books matches.";
    }

    if (source === "google") {
      return "Showing normalized Google Books results.";
    }

    return "Ready to search.";
  }, [hasQuery, isLoading, source]);

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextQuery = query.trim();
    setSubmittedQuery(nextQuery);
    if (!nextQuery) {
      setResults([]);
      setSource(undefined);
      setError(undefined);
      setNeedsLogin(false);
    }
    startTransition(() => {
      router.replace(nextQuery ? `/search?q=${encodeURIComponent(nextQuery)}` : "/search");
    });
  }

  async function openBook(result: SearchResult) {
    setSavingSourceId(result.sourceId);

    if (result.id) {
      router.push(`/book/${result.id}`);
      return;
    }

    setError(undefined);
    setNeedsLogin(false);

    try {
      const response = await fetch("/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(result),
      });
      const data = (await response.json()) as {
        ok: boolean;
        book?: { id: string };
        error?: string;
      };

      if (!response.ok || !data.ok || !data.book) {
        if (response.status === 401) {
          setNeedsLogin(true);
          setError("Sign in to add this live result to your PageVibe shelf.");
        } else {
          setError(data.error ?? "Could not open this book.");
        }
        return;
      }

      router.push(`/book/${data.book.id}`);
    } catch {
      setError("Could not save this book. Check your database connection.");
    } finally {
      setSavingSourceId(undefined);
    }
  }

  return (
    <section className="flex flex-col gap-6">
      <form
        onSubmit={submitSearch}
        className="grid gap-3 rounded-md border border-line bg-glass p-4 backdrop-blur-xl md:grid-cols-[1fr_auto]"
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Search query</span>
          <span className="flex min-h-12 items-center gap-3 rounded-md border border-line bg-background/70 px-4">
            <Search aria-hidden="true" className="size-5 text-violet" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              name="q"
              placeholder="Dune"
              className="w-full bg-transparent text-foreground placeholder:text-muted"
            />
          </span>
        </label>
        <button
          type="submit"
          disabled={isPending}
          className="min-h-12 self-end rounded-md bg-amber px-5 text-sm font-bold text-[#180f08] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Search books
        </button>
      </form>

      <p className="text-sm text-muted">{helperText}</p>

      {error ? (
        <div
          role="alert"
          className="rounded-md border border-rose/50 bg-rose/10 px-4 py-3 text-sm text-rose"
        >
          <p>{error}</p>
          {needsLogin ? (
            <Link
              href="/login"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-foreground underline decoration-amber underline-offset-4"
            >
              Continue with Google
            </Link>
          ) : null}
        </div>
      ) : null}

      {isLoading ? <SearchSkeleton /> : null}

      {!hasQuery ? (
        <EmptyState
          title="Start with a story"
          description="Search a title, author, manga, manhwa, light novel, or web novel to explore live results."
        />
      ) : null}

      {!isLoading && hasQuery && results.length === 0 && !error ? (
        <div className="rounded-md border border-dashed border-line bg-glass p-8 text-center">
          <h2 className="font-serif text-3xl font-semibold text-foreground">
            No live matches found
          </h2>
          <p className="mt-3 text-sm text-muted">
            Try a title, author, series name, or a shorter spelling.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4">
        {results.map((result) => (
          <article
            key={`${result.source}:${result.sourceId}`}
            className="grid gap-4 rounded-md border border-line bg-glass p-4 shadow-[var(--shadow)] backdrop-blur-xl md:grid-cols-[8rem_1fr_auto]"
          >
            <div
              className="min-h-44 rounded-md border border-line bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: result.coverUrl
                  ? `url(${result.coverUrl})`
                  : "linear-gradient(145deg, var(--violet), var(--surface-strong), var(--amber))",
              }}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-amber">
                  {result.source.replace("_", " ")}
                  {result.publishedDate ? ` · ${result.publishedDate}` : ""}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-foreground">
                  {result.title}
                </h2>
                {result.subtitle ? (
                  <p className="mt-1 text-sm text-muted">{result.subtitle}</p>
                ) : null}
              </div>
              <p className="text-sm text-muted">
                {result.authors.length > 0
                  ? result.authors.join(", ")
                  : "Unknown author"}
              </p>
              {result.description ? (
                <p className="line-clamp-3 text-sm leading-6 text-muted">
                  {stripHtml(result.description)}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2">
                {result.categories.slice(0, 3).map((category) => (
                  <span
                    key={category}
                    className="rounded-md border border-line bg-background/50 px-3 py-1 text-xs text-foreground"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => void openBook(result)}
              onMouseEnter={() => {
                if (result.id) {
                  router.prefetch(`/book/${result.id}`);
                }
              }}
              disabled={savingSourceId === result.sourceId}
              className="min-h-12 rounded-md border border-line bg-glass px-4 py-2 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-amber hover:bg-glass-strong disabled:cursor-not-allowed disabled:opacity-60 md:self-start"
            >
              {savingSourceId === result.sourceId ? "Opening..." : "Open"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function SearchSkeleton() {
  return (
    <div className="grid gap-4" role="status" aria-live="polite" aria-busy="true">
      <p className="text-sm text-muted">Searching PageVibe and Google Books...</p>
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          aria-hidden="true"
          className="h-40 rounded-md border border-line bg-glass motion-safe:animate-pulse"
        />
      ))}
    </div>
  );
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "");
}
