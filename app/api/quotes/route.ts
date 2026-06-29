import { NextResponse } from "next/server";
import { ensureUserProfile, getCurrentUser } from "@/lib/auth";
import { createQuote, serializeQuote } from "@/lib/reviewQuoteRepository";
import { createQuoteSchema } from "@/lib/reviewQuoteSchema";

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { ok: false, error: "You must be logged in to submit a quote." },
      { status: 401 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = createQuoteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid quote input." },
      { status: 400 },
    );
  }

  try {
    await ensureUserProfile(user);
    const quote = await createQuote(user.id, parsed.data);

    return NextResponse.json(
      {
        ok: true,
        quote: serializeQuote(quote),
        message: "Quote submitted for approval.",
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not submit quote." },
      { status: 500 },
    );
  }
}
