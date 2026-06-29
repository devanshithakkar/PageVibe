import { NextResponse } from "next/server";
import { z } from "zod";
import { getBookScreenMatches, serializeScreenMatches } from "@/lib/screenRepository";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

type ScreenRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: ScreenRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid book id." },
      { status: 400 },
    );
  }

  try {
    const matches = await getBookScreenMatches(parsed.data.id);

    return NextResponse.json({
      ok: true,
      cached: matches.length > 0,
      screens: serializeScreenMatches(matches),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not load screen matches." },
      { status: 503 },
    );
  }
}
