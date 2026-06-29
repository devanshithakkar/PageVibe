import { Sparkles } from "lucide-react";

type VibeCardProps = {
  title: string;
  score: string;
  description: string;
  tags: string[];
  tone?: string;
  pacing?: string;
  bestReadingMood?: string;
  musicKeywords?: string[];
  screenKeywords?: string[];
};

export function VibeCard({
  title,
  score,
  description,
  tags,
  tone,
  pacing,
  bestReadingMood,
  musicKeywords,
  screenKeywords,
}: VibeCardProps) {
  return (
    <article className="rounded-md border border-violet/40 bg-glass p-5 shadow-[var(--shadow)] backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-violet">
            <Sparkles aria-hidden="true" className="size-4" />
            AI vibe profile
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground">
            {title}
          </h2>
        </div>
        <span className="rounded-md bg-violet px-3 py-2 text-sm font-bold text-[#120b18]">
          {score}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{description}</p>
      {tone || pacing || bestReadingMood ? (
        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
          {tone ? <Detail label="Tone" value={tone} /> : null}
          {pacing ? <Detail label="Pacing" value={pacing} /> : null}
          {bestReadingMood ? (
            <Detail label="Best mood" value={bestReadingMood} />
          ) : null}
        </dl>
      ) : null}
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line bg-background/50 px-3 py-1 text-xs font-medium text-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
      {musicKeywords && musicKeywords.length > 0 ? (
        <KeywordGroup title="Music keywords" keywords={musicKeywords} />
      ) : null}
      {screenKeywords && screenKeywords.length > 0 ? (
        <KeywordGroup title="Screen keywords" keywords={screenKeywords} />
      ) : null}
    </article>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-background/50 p-3">
      <dt className="text-xs uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="mt-1 text-foreground">{value}</dd>
    </div>
  );
}

function KeywordGroup({
  title,
  keywords,
}: {
  title: string;
  keywords: string[];
}) {
  return (
    <div className="mt-5">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <span
            key={keyword}
            className="rounded-md border border-line bg-background/50 px-3 py-1 text-xs font-medium text-foreground"
          >
            {keyword}
          </span>
        ))}
      </div>
    </div>
  );
}
