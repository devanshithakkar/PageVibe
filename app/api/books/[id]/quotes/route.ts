import { NextResponse } from "next/server";
import { z } from "zod";
import { getApprovedBookQuotes, serializeQuote } from "@/lib/reviewQuoteRepository";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

type QuotesRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: QuotesRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid book id." },
      { status: 400 },
    );
  }

  try {
    const quotes = await getApprovedBookQuotes(parsed.data.id);

    return NextResponse.json({
      ok: true,
      quotes: quotes.map(serializeQuote),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not load quotes." },
      { status: 503 },
    );
  }
}
