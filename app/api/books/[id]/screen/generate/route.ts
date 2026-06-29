import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rateLimit";
import { generateScreenMatches, ScreenGenerationError } from "@/lib/screenEngine";
import {
  getBookScreenMatches,
  saveBookScreenMatches,
  serializeScreenMatches,
} from "@/lib/screenRepository";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

type GenerateScreenRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(request: Request, { params }: GenerateScreenRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid book id." },
      { status: 400 },
    );
  }

  const rateLimit = checkRateLimit(request, {
    key: "screen-generate",
    limit: 5,
    windowMs: 60_000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many screen generation requests." },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  try {
    const cached = await getBookScreenMatches(parsed.data.id);

    if (cached.length > 0) {
      return NextResponse.json({
        ok: true,
        cached: true,
        screens: serializeScreenMatches(cached),
      });
    }

    const generated = await generateScreenMatches(parsed.data.id);
    const matches = await saveBookScreenMatches({
      bookId: parsed.data.id,
      candidates: generated.candidates,
      ranking: generated.ranking,
    });

    return NextResponse.json(
      {
        ok: true,
        cached: false,
        screens: serializeScreenMatches(matches),
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof ScreenGenerationError) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { ok: false, error: "Could not generate screen matches." },
      { status: 500 },
    );
  }
}
