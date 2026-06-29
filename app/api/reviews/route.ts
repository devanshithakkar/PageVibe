import { NextResponse } from "next/server";
import { ensureUserProfile, getCurrentUser } from "@/lib/auth";
import {
  createReview,
  serializeReview,
} from "@/lib/reviewQuoteRepository";
import { createReviewSchema } from "@/lib/reviewQuoteSchema";

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { ok: false, error: "You must be logged in to post a review." },
      { status: 401 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = createReviewSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid review input." },
      { status: 400 },
    );
  }

  try {
    await ensureUserProfile(user);
    const review = await createReview(user.id, parsed.data);

    return NextResponse.json(
      {
        ok: true,
        review: serializeReview(review),
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not save review." },
      { status: 500 },
    );
  }
}
