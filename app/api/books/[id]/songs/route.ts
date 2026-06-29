import { NextResponse } from "next/server";
import { z } from "zod";
import { getBookSongMatches, serializeSongMatch } from "@/lib/songRepository";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

type SongRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: SongRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid book id." },
      { status: 400 },
    );
  }

  try {
    const matches = await getBookSongMatches(parsed.data.id);

    return NextResponse.json({
      ok: true,
      cached: matches.length > 0,
      songs: matches.map(serializeSongMatch),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not load song recommendations." },
      { status: 503 },
    );
  }
}
