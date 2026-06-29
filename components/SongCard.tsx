import { Music2, Play, Search } from "lucide-react";
import { SaveButton } from "@/components/SaveButton";

export type SongCardSong = {
  songId?: string;
  title: string;
  artist: string;
  album?: string | null;
  coverUrl?: string | null;
  provider?: "ITUNES" | "SPOTIFY";
  providerTrackId?: string;
  externalUrl?: string;
  previewUrl?: string | null;
  youtubeQuery?: string;
  vibe?: string;
  whyItFits?: string;
  bestFor?: string;
  confidenceScore?: number;
  mood?: string;
  reason?: string;
  saved?: boolean;
};

export function SongCard({ song }: { song: SongCardSong }) {
  const vibe = song.vibe ?? song.mood ?? "Song match";
  const description = song.whyItFits ?? song.reason ?? "Matched to this book's vibe.";
  const youtubeUrl = song.youtubeQuery
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(song.youtubeQuery)}`
    : undefined;

  return (
    <article className="rounded-md border border-line bg-glass p-4 transition-all duration-200 hover:-translate-y-1 hover:border-rose/70 hover:bg-glass-strong">
      <div className="flex gap-4">
        {song.coverUrl ? (
          <div
            className="size-20 shrink-0 rounded-md border border-line bg-cover bg-center"
            style={{ backgroundImage: `url(${song.coverUrl})` }}
            aria-label={`${song.album ?? song.title} cover`}
          />
        ) : null}
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-rose">
            <Music2 aria-hidden="true" className="size-4 shrink-0" />
            <span className="truncate">{vibe}</span>
          </p>
          <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">
            {song.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{song.artist}</p>
          {song.album ? <p className="mt-1 text-xs text-muted">{song.album}</p> : null}
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{description}</p>
      {song.bestFor || typeof song.confidenceScore === "number" ? (
        <div className="mt-4 grid gap-2 text-xs text-muted">
          {song.bestFor ? <p>Best for: {song.bestFor}</p> : null}
          {typeof song.confidenceScore === "number" ? (
            <p>Confidence: {Math.round(song.confidenceScore * 100)}%</p>
          ) : null}
        </div>
      ) : null}
      {song.externalUrl || youtubeUrl ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {song.externalUrl ? (
            <a
              href={song.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-rose px-3 text-sm font-bold text-[#19080d] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Play aria-hidden="true" className="size-4" />
              {song.provider === "SPOTIFY" ? "Spotify" : "iTunes"}
            </a>
          ) : null}
          {youtubeUrl ? (
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-amber hover:text-amber"
            >
              <Search aria-hidden="true" className="size-4" />
              YouTube
            </a>
          ) : null}
        </div>
      ) : null}
      {song.songId ? (
        <div className="mt-4">
          <SaveButton
            kind="song"
            id={song.songId}
            label="Save song"
            initialSaved={song.saved}
          />
        </div>
      ) : null}
    </article>
  );
}
