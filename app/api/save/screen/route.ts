import { NextResponse } from "next/server";
import { ensureUserProfile, getCurrentUser } from "@/lib/auth";
import { saveScreen, unsaveScreen } from "@/lib/saveRepository";
import { saveScreenSchema } from "@/lib/saveSchema";

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ ok: false, error: "Log in to save screen titles." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = saveScreenSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid screen title id." }, { status: 400 });
  }

  try {
    await ensureUserProfile(user);
    await saveScreen(user.id, parsed.data.screenTitleId);

    return NextResponse.json({ ok: true, saved: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not save screen title." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ ok: false, error: "Log in to unsave screen titles." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = saveScreenSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid screen title id." }, { status: 400 });
  }

  try {
    await unsaveScreen(user.id, parsed.data.screenTitleId);

    return NextResponse.json({ ok: true, saved: false });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not unsave screen title." }, { status: 500 });
  }
}
