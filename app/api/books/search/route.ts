import { NextResponse } from "next/server";
import { z } from "zod";
import { discoverBooks } from "@/lib/bookDiscovery";

const searchQuerySchema = z.object({
  q: z.string().trim().min(1).max(120),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = searchQuerySchema.safeParse({
    q: searchParams.get("q"),
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Enter a search query.",
        results: [],
      },
      { status: 400 },
    );
  }

  try {
    const data = await discoverBooks(parsed.data.q);

    return NextResponse.json({
      ok: true,
      ...data,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Book search is temporarily unavailable.",
        results: [],
      },
      { status: 502 },
    );
  }
}
