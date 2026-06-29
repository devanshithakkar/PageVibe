import { Clapperboard, Search, Sparkles } from "lucide-react";

const steps = [
  {
    title: "Search any story",
    description:
      "Find books, novels, manga, manhwa, light novels, and web novels in one search.",
    icon: Search,
    accent: "text-violet",
  },
  {
    title: "Discover its vibe",
    description:
      "Read a spoiler-free mood profile covering themes, tone, pacing, and emotional intensity.",
    icon: Sparkles,
    accent: "text-rose",
  },
  {
    title: "Match songs and shows",
    description:
      "Explore real tracks, confirmed adaptations, and screen stories with a similar emotional signal.",
    icon: Clapperboard,
    accent: "text-amber",
  },
];

export function HowPageVibeWorks() {
  return (
    <section
      aria-labelledby="how-pagevibe-works"
      className="border-y border-line bg-surface/45"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber">
            Three signals, one shelf
          </p>
          <h2
            id="how-pagevibe-works"
            className="mt-2 font-serif text-4xl font-semibold text-foreground"
          >
            How PageVibe works
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.title}
                className="group rounded-md border border-line bg-glass p-5 transition-colors duration-200 hover:border-foreground/30 hover:bg-glass-strong"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex size-11 items-center justify-center rounded-md border border-line bg-background/70">
                    <Icon aria-hidden="true" className={`size-5 ${step.accent}`} />
                  </span>
                  <span className="font-mono text-xs text-muted">0{index + 1}</span>
                </div>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
