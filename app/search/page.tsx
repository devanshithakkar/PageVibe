import type { Metadata } from "next";
import { BookDiscovery } from "@/components/BookDiscovery";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Search Books",
  description:
    "Search books, novels, manga, manhwa, light novels, and web novels on PageVibe.",
  alternates: {
    canonical: "/search",
  },
  openGraph: {
    title: "Search Books",
    description:
      "Search books, novels, manga, manhwa, light novels, and web novels on PageVibe.",
    url: "/search",
  },
};

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;

  return (
    <PageShell>
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet">
            Search
          </p>
          <h1 className="mt-3 font-serif text-5xl font-semibold leading-tight text-foreground">
            Search the live PageVibe catalog.
          </h1>
          <p className="mt-4 text-base leading-7 text-muted">
            Results come from saved PageVibe records first, then Google Books
            when the local catalog needs more matches.
          </p>
        </div>

        <BookDiscovery initialQuery={q ?? ""} />
      </section>
    </PageShell>
  );
}
