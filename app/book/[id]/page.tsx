import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { BookHero } from "@/components/BookHero";
import { BookTabs } from "@/components/BookTabs";
import { PageShell } from "@/components/PageShell";
import { PreviewNotice } from "@/components/PreviewNotice";
import { ReviewQuoteSection } from "@/components/ReviewQuoteSection";
import { ScreenGenerator } from "@/components/ScreenGenerator";
import { SongGenerator } from "@/components/SongGenerator";
import { VibeGenerator } from "@/components/VibeGenerator";
import { findBookById } from "@/lib/bookRepository";
import {
  books,
  quotes,
  reviews,
  screens,
  songs,
  vibeProfile,
} from "@/lib/mock-data";
import type { MockBook } from "@/lib/mock-data";
import {
  getApprovedBookQuotes,
  getBookReviews,
  serializeQuote,
  serializeReview,
} from "@/lib/reviewQuoteRepository";
import { getBookScreenMatches, serializeScreenMatches } from "@/lib/screenRepository";
import { getBookSongMatches, serializeSongMatch } from "@/lib/songRepository";
import { getLatestVibeProfile, serializeVibeProfile } from "@/lib/vibeRepository";

export const dynamic = "force-dynamic";

const getBookForPage = cache(findBookById);

type BookPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { id } = await params;
  const book = books.find((item) => item.id === id) ?? (await getBookForPage(id));

  if (!book) {
    return {
      title: "Book Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description = createMetaDescription(
    "summary" in book ? book.summary : book.description,
  );
  const canonical = `/book/${encodeURIComponent(id)}`;

  return {
    title: book.title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "book",
      title: book.title,
      description,
      url: canonical,
    },
  };
}

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;
  const mockBook = books.find((item) => item.id === id);

  if (mockBook) {
    return (
      <PageShell>
        <div className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <PreviewNotice
            title="Sample book preview"
            description="This fictional title demonstrates the finished book layout. Search for a real title to create a live book record."
          />
        </div>
        <BookHero book={mockBook} />
        <BookTabs
          vibe={vibeProfile}
          songs={songs}
          screens={screens}
          reviews={reviews}
          quotes={quotes}
        />
      </PageShell>
    );
  }

  const dbBook = await getBookForPage(id);

  if (!dbBook) {
    notFound();
  }

  const book = mapStoredBookToHeroBook(dbBook);
  const [cachedVibe, cachedSongs, cachedScreens, initialReviews, initialQuotes] =
    await Promise.all([
      getLatestVibeProfile(dbBook.id),
      getBookSongMatches(dbBook.id),
      getBookScreenMatches(dbBook.id),
      getBookReviews(dbBook.id),
      getApprovedBookQuotes(dbBook.id),
    ]);

  return (
    <PageShell>
      <BookHero book={book} saveBookId={dbBook.id} />
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_22rem] lg:px-8">
        <article className="rounded-md border border-line bg-glass p-5 shadow-[var(--shadow)] backdrop-blur-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber">
            Database record
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground">
            Stored book details
          </h2>
          <dl className="mt-6 grid gap-4 text-sm md:grid-cols-2">
            <Detail label="Source" value={dbBook.source.replace("_", " ")} />
            <Detail label="Source ID" value={dbBook.sourceId} />
            <Detail label="Language" value={dbBook.language ?? "Unknown"} />
            <Detail
              label="Published"
              value={dbBook.publishedDate ?? "Unknown"}
            />
            <Detail
              label="Page count"
              value={dbBook.pageCount ? String(dbBook.pageCount) : "Unknown"}
            />
            <Detail
              label="Authors"
              value={
                dbBook.authors.length > 0
                  ? dbBook.authors.map((entry) => entry.author.name).join(", ")
                  : "Unknown"
              }
            />
          </dl>
          {dbBook.description ? (
            <p className="mt-6 text-sm leading-7 text-muted">
              {stripHtml(dbBook.description)}
            </p>
          ) : null}
        </article>

        <VibeGenerator
          bookId={dbBook.id}
          initialVibe={cachedVibe ? serializeVibeProfile(cachedVibe) : null}
        />
      </section>
      <SongGenerator
        bookId={dbBook.id}
        initialSongs={cachedSongs.map(serializeSongMatch)}
      />
      <ScreenGenerator
        bookId={dbBook.id}
        initialScreens={serializeScreenMatches(cachedScreens)}
      />
      <ReviewQuoteSection
        bookId={dbBook.id}
        initialReviews={initialReviews.map(serializeReview)}
        initialQuotes={initialQuotes.map(serializeQuote)}
      />
    </PageShell>
  );
}

function createMetaDescription(description: string | null | undefined) {
  const fallback = "Explore this book's spoiler-free vibe, music, and screen matches on PageVibe.";
  const normalized = description?.replace(/\s+/g, " ").trim() || fallback;

  return normalized.length > 160
    ? `${normalized.slice(0, 157).trimEnd()}...`
    : normalized;
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-background/50 p-4">
      <dt className="text-xs uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="mt-2 text-foreground">{value}</dd>
    </div>
  );
}

function mapStoredBookToHeroBook(book: NonNullable<Awaited<ReturnType<typeof findBookById>>>): MockBook {
  return {
    id: book.id,
    title: book.title,
    author:
      book.authors.length > 0
        ? book.authors.map((entry) => entry.author.name).join(", ")
        : "Unknown author",
    format: book.type.replace("_", " ").toLowerCase(),
    year: book.publishedDate ?? "Unknown year",
    coverTone: "violet",
    summary: stripHtml(book.description ?? "No description is available yet."),
    vibes:
      book.categories.length > 0
        ? book.categories.slice(0, 3)
        : ["stored record", "google books", "ready for vibes"],
    stats: {
      pages: book.pageCount ? String(book.pageCount) : "Unknown",
      rating: book.averageRating ? String(book.averageRating) : "New",
      saves: "DB",
    },
  };
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "");
}
