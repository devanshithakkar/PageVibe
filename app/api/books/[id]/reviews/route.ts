import { NextResponse } from "next/server";
import { z } from "zod";
import { getBookReviews, serializeReview } from "@/lib/reviewQuoteRepository";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

type ReviewsRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: ReviewsRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid book id." },
      { status: 400 },
    );
  }

  try {
    const reviews = await getBookReviews(parsed.data.id);

    return NextResponse.json({
      ok: true,
      reviews: reviews.map(serializeReview),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not load reviews." },
      { status: 503 },
    );
  }
}
