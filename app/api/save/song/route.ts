import { NextResponse } from "next/server";
import { ensureUserProfile, getCurrentUser } from "@/lib/auth";
import { saveSong, unsaveSong } from "@/lib/saveRepository";
import { saveSongSchema } from "@/lib/saveSchema";

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ ok: false, error: "Log in to save songs." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = saveSongSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid song id." }, { status: 400 });
  }

  try {
    await ensureUserProfile(user);
    await saveSong(user.id, parsed.data.songId);

    return NextResponse.json({ ok: true, saved: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not save song." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ ok: false, error: "Log in to unsave songs." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = saveSongSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid song id." }, { status: 400 });
  }

  try {
    await unsaveSong(user.id, parsed.data.songId);

    return NextResponse.json({ ok: true, saved: false });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not unsave song." }, { status: 500 });
  }
}
