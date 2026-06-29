import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BookCard } from "@/components/BookCard";
import { HeroSearch } from "@/components/HeroSearch";
import { HowPageVibeWorks } from "@/components/HowPageVibeWorks";
import { PageShell } from "@/components/PageShell";
import { PreviewNotice } from "@/components/PreviewNotice";
import { books, featuredBook } from "@/lib/mock-data";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "Discover Your Next Read",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Discover Your Next Read",
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

type HomePageProps = {
  searchParams: Promise<{
    code?: string;
  }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const { code } = await searchParams;

  if (code && /^[A-Za-z0-9._~-]{8,2048}$/.test(code)) {
    redirect(`/auth/callback?code=${encodeURIComponent(code)}`);
  }

  return (
    <PageShell>
      <HeroSearch />
      <HowPageVibeWorks />
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_22rem] lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose">
                Curated preview shelf
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-foreground">
                Sample stories, real experience
              </h2>
            </div>
            <Link
              href="/search"
              className="hidden min-h-11 items-center rounded-md border border-line bg-glass px-4 py-2 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-glass-strong sm:inline-flex"
            >
              View all
            </Link>
          </div>
          <PreviewNotice
            title="Preview content"
            description="These three featured titles are fictional samples for exploring the interface. Use Search for live Google Books results."
          />
          <div className="grid gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
        <aside className="flex flex-col gap-4">
          <section className="rounded-md border border-line bg-glass p-5 shadow-[var(--shadow)] backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber">
              Current signal
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground">
              {featuredBook.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              A sample book detail showing how vibe, music, screen matches,
              reviews, and quotes come together before you search the live catalog.
            </p>
          </section>
          <section className="border-l-2 border-amber pl-4 py-1">
            <p className="text-sm font-semibold text-foreground">Live now</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Search, Google sign-in, saved profiles, and book records connect to
              the production backend. AI recommendations appear when generated.
            </p>
          </section>
        </aside>
      </section>
    </PageShell>
  );
}
