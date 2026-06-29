import Link from "next/link";
import { Search, Sparkles } from "lucide-react";

export function HeroSearch() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
      <div className="flex flex-col justify-center gap-8">
        <div className="inline-flex w-fit items-center gap-2 rounded-md border border-line bg-glass px-3 py-2 text-sm text-muted">
          <Sparkles aria-hidden="true" className="size-4 text-amber" />
          Live search · curated preview shelf
        </div>
        <div className="flex flex-col gap-5">
          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[1.02] tracking-normal text-foreground sm:text-6xl lg:text-7xl">
            Find the story that feels like the room you want to enter.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Search real books, manga, manhwa, light novels, and web novels, then
            explore their mood, music, and screen connections.
          </p>
        </div>
        <form
          action="/search"
          className="flex flex-col gap-3 rounded-md border border-line bg-glass p-3 shadow-[var(--shadow)] backdrop-blur-xl sm:flex-row"
        >
          <label className="sr-only" htmlFor="hero-search">
            Search PageVibe
          </label>
          <div className="flex min-h-12 flex-1 items-center gap-3 rounded-md bg-background/70 px-4">
            <Search aria-hidden="true" className="size-5 text-violet" />
            <input
              id="hero-search"
              name="q"
              placeholder="Try Dune, Solo Leveling, or The Hobbit"
              className="w-full bg-transparent text-base text-foreground placeholder:text-muted"
            />
          </div>
          <button
            type="submit"
            className="min-h-12 rounded-md bg-amber px-5 text-sm font-bold text-[#180f08] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Search
          </button>
        </form>
      </div>

      <div className="relative min-h-[28rem] overflow-hidden rounded-md border border-line bg-glass p-5 shadow-[var(--shadow)] backdrop-blur-xl">
        <div className="absolute left-8 top-8 h-64 w-44 rotate-[-10deg] rounded-md border border-violet/40 bg-[linear-gradient(145deg,rgba(167,139,250,0.92),rgba(20,16,29,0.94)_58%,rgba(251,191,36,0.28))] p-5 shadow-2xl" />
        <div className="absolute right-8 top-20 h-72 w-48 rotate-[7deg] rounded-md border border-rose/40 bg-[linear-gradient(145deg,rgba(251,113,133,0.82),rgba(20,16,29,0.92)_54%,rgba(167,139,250,0.32))] p-5 shadow-2xl" />
        <div className="absolute bottom-8 left-1/2 h-72 w-52 -translate-x-1/2 rounded-md border border-amber/50 bg-[linear-gradient(145deg,rgba(251,191,36,0.84),rgba(20,16,29,0.94)_55%,rgba(251,113,133,0.24))] p-5 shadow-2xl">
          <div className="flex h-full flex-col justify-between">
            <p className="text-xs uppercase tracking-[0.22em] text-[#231407]">
              featured
            </p>
            <div>
              <p className="font-serif text-2xl font-semibold leading-tight text-foreground">
                The Starless Archive
              </p>
              <p className="mt-2 text-sm font-medium text-amber">
                haunted wonder
              </p>
            </div>
          </div>
        </div>
      </div>

      <Link
        href="/book/starless-archive"
        className="lg:col-span-2 w-fit rounded-md border border-line bg-glass px-4 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-violet hover:bg-glass-strong"
      >
        Open featured book
      </Link>
    </section>
  );
}
