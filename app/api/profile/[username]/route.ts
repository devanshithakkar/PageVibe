import { NextResponse } from "next/server";
import { z } from "zod";
import { getProfileActivity } from "@/lib/saveRepository";

const paramsSchema = z.object({
  username: z.string().trim().min(1).max(80),
});

type ProfileRouteProps = {
  params: Promise<{
    username: string;
  }>;
};

export async function GET(_request: Request, { params }: ProfileRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid username." }, { status: 400 });
  }

  try {
    const profile = await getProfileActivity(parsed.data.username);

    if (!profile) {
      return NextResponse.json({ ok: false, error: "Profile not found." }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      profile: {
        ...profile,
        user: {
          id: profile.user.id,
          username: profile.user.username,
          displayName: profile.user.displayName,
          avatarUrl: profile.user.avatarUrl,
          bio: profile.user.bio,
        },
      },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not load profile." }, { status: 503 });
  }
}
