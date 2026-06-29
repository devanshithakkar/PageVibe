import { z } from "zod";

export const musicProviderSchema = z.enum(["ITUNES", "SPOTIFY"]);

export const songCandidateSchema = z.object({
  provider: musicProviderSchema,
  providerTrackId: z.string().min(1),
  title: z.string().min(1),
  artist: z.string().min(1),
  album: z.string().nullable(),
  artworkUrl: z.string().url().nullable(),
  previewUrl: z.string().url().nullable(),
  externalUrl: z.string().url(),
  youtubeSearchQuery: z.string().min(1),
  normalizedTitle: z.string().min(1),
  normalizedArtist: z.string().min(1),
  durationMs: z.number().int().positive().nullable(),
});

export type SongCandidate = z.infer<typeof songCandidateSchema>;

export const iTunesTrackSchema = z.object({
  kind: z.literal("song"),
  trackId: z.union([z.number().int().positive(), z.string().min(1)]),
  trackName: z.string().min(1),
  artistName: z.string().min(1),
  collectionName: z.string().min(1).optional(),
  artworkUrl100: z.string().url().optional(),
  previewUrl: z.string().url().optional(),
  trackViewUrl: z.string().url(),
  trackTimeMillis: z.number().int().positive().optional(),
});

export function normalizeITunesTrack(input: unknown): SongCandidate | null {
  const parsed = iTunesTrackSchema.safeParse(input);

  if (!parsed.success) {
    return null;
  }

  const track = parsed.data;
  const candidate = songCandidateSchema.safeParse({
    provider: "ITUNES",
    providerTrackId: String(track.trackId),
    title: track.trackName.trim(),
    artist: track.artistName.trim(),
    album: track.collectionName?.trim() || null,
    artworkUrl: track.artworkUrl100 ?? null,
    previewUrl: track.previewUrl ?? null,
    externalUrl: track.trackViewUrl,
    youtubeSearchQuery: `${track.trackName} ${track.artistName} official audio`,
    normalizedTitle: normalizeTrackText(track.trackName),
    normalizedArtist: normalizeTrackText(track.artistName),
    durationMs: track.trackTimeMillis ?? null,
  });

  return candidate.success ? candidate.data : null;
}

export function normalizeTrackText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
