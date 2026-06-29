import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rateLimit";
import { generateSongRecommendations, SongGenerationError } from "@/lib/songEngine";
import {
  getBookSongMatches,
  saveBookSongMatches,
  serializeSongMatch,
} from "@/lib/songRepository";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

type GenerateSongRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(request: Request, { params }: GenerateSongRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid book id." },
      { status: 400 },
    );
  }

  const rateLimit = checkRateLimit(request, {
    key: "song-generate",
    limit: 5,
    windowMs: 60_000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many song generation requests." },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  try {
    const cached = await getBookSongMatches(parsed.data.id);

    if (cached.length > 0) {
      return NextResponse.json({
        ok: true,
        cached: true,
        songs: cached.map(serializeSongMatch),
      });
    }

    const generated = await generateSongRecommendations(parsed.data.id);
    const matches = await saveBookSongMatches({
      bookId: parsed.data.id,
      tracks: generated.tracks,
      ranking: generated.ranking,
    });

    return NextResponse.json(
      {
        ok: true,
        cached: false,
        songs: matches.map(serializeSongMatch),
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof SongGenerationError) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { ok: false, error: "Could not generate song recommendations." },
      { status: 500 },
    );
  }
}
