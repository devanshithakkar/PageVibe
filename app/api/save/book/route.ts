import { NextResponse } from "next/server";
import { ensureUserProfile, getCurrentUser } from "@/lib/auth";
import { saveBook, unsaveBook } from "@/lib/saveRepository";
import { saveBookSchema } from "@/lib/saveSchema";

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ ok: false, error: "Log in to save books." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = saveBookSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid book id." }, { status: 400 });
  }

  try {
    await ensureUserProfile(user);
    await saveBook(user.id, parsed.data.bookId);

    return NextResponse.json({ ok: true, saved: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not save book." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ ok: false, error: "Log in to unsave books." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = saveBookSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid book id." }, { status: 400 });
  }

  try {
    await unsaveBook(user.id, parsed.data.bookId);

    return NextResponse.json({ ok: true, saved: false });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not unsave book." }, { status: 500 });
  }
}
