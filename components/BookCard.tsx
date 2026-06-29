import Link from "next/link";
import { BookOpen, Star } from "lucide-react";
import type { MockBook } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const coverToneClass: Record<MockBook["coverTone"], string> = {
  violet: "from-violet/90 via-surface-strong to-amber/30",
  rose: "from-rose/90 via-surface-strong to-violet/30",
  amber: "from-amber/90 via-surface-strong to-rose/30",
};

type BookCardProps = {
  book: MockBook;
  compact?: boolean;
};

export function BookCard({ book, compact = false }: BookCardProps) {
  return (
    <article className="group grid gap-4 rounded-md border border-line bg-glass p-4 shadow-[var(--shadow)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:border-violet/70 hover:bg-glass-strong @container sm:grid-cols-[8rem_1fr]">
      <Link
        href={`/book/${book.id}`}
        className={cn(
          "flex min-h-44 rounded-md border border-line bg-gradient-to-br p-4 transition-transform duration-200 group-hover:rotate-1",
          coverToneClass[book.coverTone],
          compact && "min-h-36",
        )}
        aria-label={`Open ${book.title}`}
      >
        <div className="flex h-full w-full flex-col justify-between">
          <BookOpen aria-hidden="true" className="size-5 text-background/80" />
          <span className="font-serif text-xl font-semibold leading-tight text-background">
            {book.title}
          </span>
        </div>
      </Link>
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-amber">
            {book.format} · {book.year}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-normal text-foreground">
            <Link href={`/book/${book.id}`}>{book.title}</Link>
          </h2>
          <p className="mt-1 text-sm text-muted">by {book.author}</p>
        </div>
        <p className="text-sm leading-6 text-muted">{book.summary}</p>
        <div className="flex flex-wrap gap-2">
          {book.vibes.map((vibe) => (
            <span
              key={vibe}
              className="rounded-md border border-line bg-background/50 px-3 py-1 text-xs font-medium text-foreground"
            >
              {vibe}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-muted">
          <span className="flex items-center gap-1">
            <Star aria-hidden="true" className="size-4 text-amber" />
            {book.stats.rating}
          </span>
          <span>{book.stats.pages}</span>
          <span>{book.stats.saves} saves</span>
        </div>
      </div>
    </article>
  );
}
