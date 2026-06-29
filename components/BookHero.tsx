import { Bookmark, Library, Star } from "lucide-react";
import type { ReactNode } from "react";
import { SaveButton } from "@/components/SaveButton";
import type { MockBook } from "@/lib/mock-data";

type BookHeroProps = {
  book: MockBook;
  saveBookId?: string;
};

export function BookHero({ book, saveBookId }: BookHeroProps) {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[22rem_1fr] lg:px-8 lg:py-16">
      <div className="rounded-md border border-line bg-glass p-5 shadow-[var(--shadow)] backdrop-blur-xl">
        <div className="flex min-h-[30rem] rounded-md border border-amber/40 bg-[linear-gradient(145deg,rgba(251,191,36,0.86),rgba(20,16,29,0.96)_54%,rgba(167,139,250,0.34))] p-6">
          <div className="flex w-full flex-col justify-between">
            <span className="flex size-11 items-center justify-center rounded-md border border-line bg-background/85 text-amber">
              <Library aria-hidden="true" className="size-6" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-amber">
                PageVibe featured
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-foreground">
                {book.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-7">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-md border border-line bg-glass px-3 py-1 text-sm text-amber">
            {book.format}
          </span>
          <span className="rounded-md border border-line bg-glass px-3 py-1 text-sm text-muted">
            {book.year}
          </span>
          <span className="rounded-md border border-line bg-glass px-3 py-1 text-sm text-muted">
            Mock data
          </span>
        </div>
        <div>
          <h1 className="font-serif text-5xl font-semibold leading-[1.02] tracking-normal text-foreground sm:text-6xl">
            {book.title}
          </h1>
          <p className="mt-3 text-lg text-muted">by {book.author}</p>
        </div>
        <p className="max-w-3xl text-base leading-8 text-muted sm:text-lg">
          {book.summary}
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <Metric icon={<Star aria-hidden="true" className="size-5" />} label="Vibe rating" value={book.stats.rating} />
          <Metric label="Length" value={book.stats.pages} />
          <Metric label="Saved by" value={book.stats.saves} />
        </div>
        {saveBookId ? (
          <SaveButton kind="book" id={saveBookId} label="Save book" />
        ) : (
          <button
            type="button"
            className="flex min-h-12 w-fit items-center gap-2 rounded-md bg-amber px-5 text-sm font-bold text-[#180f08] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Bookmark aria-hidden="true" className="size-4" />
            Save mock book
          </button>
        )}
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
}) {
  return (
    <div className="rounded-md border border-line bg-glass p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-muted">{label}</p>
      <p className="mt-2 flex items-center gap-2 text-2xl font-semibold text-foreground">
        {icon}
        {value}
      </p>
    </div>
  );
}
