import { Clapperboard } from "lucide-react";
import { SaveButton } from "@/components/SaveButton";

export type ScreenCardScreen = {
  screenTitleId?: string;
  title: string;
  type?: "MOVIE" | "SERIES" | "ANIME";
  format?: string;
  posterUrl?: string | null;
  overview?: string | null;
  releaseDate?: string | null;
  reason: string;
  confidenceScore?: number;
  saved?: boolean;
};

export function ScreenCard({ screen }: { screen: ScreenCardScreen }) {
  const format = screen.format ?? screen.type?.replace("_", " ").toLowerCase() ?? "screen";

  return (
    <article className="rounded-md border border-line bg-glass p-4 transition-all duration-200 hover:-translate-y-1 hover:border-amber/70 hover:bg-glass-strong">
      <div className="flex gap-4">
        {screen.posterUrl ? (
          <div
            className="aspect-[2/3] w-20 shrink-0 rounded-md border border-line bg-cover bg-center"
            style={{ backgroundImage: `url(${screen.posterUrl})` }}
            aria-label={`${screen.title} poster`}
          />
        ) : null}
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-amber">
            <Clapperboard aria-hidden="true" className="size-4 shrink-0" />
            {format}
          </p>
          <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">
            {screen.title}
          </h3>
          {screen.releaseDate ? (
            <p className="mt-1 text-xs text-muted">
              {new Date(screen.releaseDate).getUTCFullYear()}
            </p>
          ) : null}
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{screen.reason}</p>
      {typeof screen.confidenceScore === "number" ? (
        <p className="mt-4 text-xs text-muted">
          Confidence: {Math.round(screen.confidenceScore * 100)}%
        </p>
      ) : null}
      {screen.screenTitleId ? (
        <div className="mt-4">
          <SaveButton
            kind="screen"
            id={screen.screenTitleId}
            label="Save screen"
            initialSaved={screen.saved}
          />
        </div>
      ) : null}
    </article>
  );
}
