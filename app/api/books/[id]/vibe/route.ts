import { NextResponse } from "next/server";
import { z } from "zod";
import { generateVibeProfile, VibeGenerationError } from "@/lib/vibeEngine";
import { checkRateLimit } from "@/lib/rateLimit";
import {
  getLatestVibeProfile,
  saveVibeProfile,
  serializeVibeProfile,
} from "@/lib/vibeRepository";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

type VibeRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: VibeRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid book id." },
      { status: 400 },
    );
  }

  try {
    const profile = await getLatestVibeProfile(parsed.data.id);

    return NextResponse.json({
      ok: true,
      cached: Boolean(profile),
      vibe: profile ? serializeVibeProfile(profile) : null,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not load vibe profile." },
      { status: 503 },
    );
  }
}

export async function POST(request: Request, { params }: VibeRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid book id." },
      { status: 400 },
    );
  }

  const rateLimit = checkRateLimit(request, {
    key: "vibe-generate",
    limit: 5,
    windowMs: 60_000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many vibe generation requests." },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  try {
    const cached = await getLatestVibeProfile(parsed.data.id);

    if (cached) {
      return NextResponse.json({
        ok: true,
        cached: true,
        vibe: serializeVibeProfile(cached),
      });
    }

    const generated = await generateVibeProfile(parsed.data.id);
    const profile = await saveVibeProfile({
      bookId: parsed.data.id,
      output: generated.output,
      model: generated.model,
      promptVersion: generated.promptVersion,
    });

    return NextResponse.json(
      {
        ok: true,
        cached: false,
        vibe: serializeVibeProfile(profile),
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof VibeGenerationError) {
      if (error.status >= 500) {
        console.warn(
          JSON.stringify({
            level: "warning",
            event: "vibe_generation_unavailable",
            status: error.status,
          }),
        );
      }

      return NextResponse.json(
        { ok: false, error: error.message },
        { status: error.status },
      );
    }

    console.error(
      JSON.stringify({
        level: "error",
        event: "vibe_generation_failed",
        errorName: error instanceof Error ? error.name : "UnknownError",
      }),
    );

    return NextResponse.json(
      { ok: false, error: "Could not generate vibe profile." },
      { status: 500 },
    );
  }
}
