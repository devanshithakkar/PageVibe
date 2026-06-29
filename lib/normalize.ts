import { z } from "zod";

export const normalizedBookSchema = z.object({
  source: z.enum(["GOOGLE_BOOKS", "OPEN_LIBRARY", "MANUAL"]),
  sourceId: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().nullable(),
  authors: z.array(z.string().min(1)),
  description: z.string().nullable(),
  coverUrl: z.string().url().nullable(),
  publishedDate: z.string().nullable(),
  pageCount: z.number().int().positive().nullable(),
  language: z.string().nullable(),
  categories: z.array(z.string()),
});

export type NormalizedBookResult = z.infer<typeof normalizedBookSchema>;

export function normalizeTitle(title: string) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export type GoogleVolume = {
  id?: string;
  volumeInfo?: {
    title?: string;
    subtitle?: string;
    authors?: string[];
    description?: string;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    publishedDate?: string;
    pageCount?: number;
    language?: string;
    categories?: string[];
  };
};

export function normalizeGoogleVolume(
  volume: GoogleVolume,
): NormalizedBookResult | null {
  const sourceId = volume.id;
  const info = volume.volumeInfo;
  const title = info?.title?.trim();

  if (!sourceId || !title) {
    return null;
  }

  const coverUrl =
    info?.imageLinks?.thumbnail?.replace("http://", "https://") ??
    info?.imageLinks?.smallThumbnail?.replace("http://", "https://") ??
    null;

  return {
    source: "GOOGLE_BOOKS",
    sourceId,
    title,
    subtitle: info?.subtitle?.trim() || null,
    authors: sanitizeStringArray(info?.authors),
    description: info?.description?.trim() || null,
    coverUrl,
    publishedDate: info?.publishedDate?.trim() || null,
    pageCount:
      typeof info?.pageCount === "number" && info.pageCount > 0
        ? info.pageCount
        : null,
    language: info?.language?.trim() || null,
    categories: sanitizeStringArray(info?.categories),
  };
}

function sanitizeStringArray(value: unknown) {
  return Array.isArray(value)
    ? value
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];
}
