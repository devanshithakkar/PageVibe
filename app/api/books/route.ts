import { NextResponse } from "next/server";
import { ensureUserProfile, getCurrentUser } from "@/lib/auth";
import { createOrReuseBook } from "@/lib/bookRepository";
import { normalizedBookSchema } from "@/lib/normalize";

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      {
        ok: false,
        error: "Log in to save books.",
      },
      { status: 401 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid JSON body.",
      },
      { status: 400 },
    );
  }

  const parsed = normalizedBookSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid book payload.",
      },
      { status: 400 },
    );
  }

  try {
    const [, book] = await Promise.all([
      ensureUserProfile(user),
      createOrReuseBook(parsed.data),
    ]);

    return NextResponse.json(
      {
        ok: true,
        book: {
          id: book.id,
        },
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Book could not be saved. Check database configuration.",
      },
      { status: 503 },
    );
  }
}
