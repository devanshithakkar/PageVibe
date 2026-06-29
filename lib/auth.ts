import { redirect } from "next/navigation";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { getServerAuthClient } from "@/lib/supabase/server";

type UserIdentity = Pick<SupabaseUser, "id" | "email" | "user_metadata">;

export async function getCurrentUser() {
  const supabase = await getServerAuthClient();

  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase.auth.getUser();

  if (error) {
    return null;
  }

  return data.user;
}

export async function getCurrentIdentity(): Promise<UserIdentity | null> {
  const supabase = await getServerAuthClient();

  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims.sub) {
    return null;
  }

  return {
    id: data.claims.sub,
    email: data.claims.email,
    user_metadata: data.claims.user_metadata ?? {},
  };
}

export async function requireCurrentUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export function getUserProfileSlug(user: UserIdentity) {
  const metadataUsername = readStringMetadata(user.user_metadata?.username);
  const emailName = user.email?.split("@")[0];

  return metadataUsername || emailName || user.id;
}

export async function ensureUserProfile(user: SupabaseUser) {
  if (!process.env.DATABASE_URL) {
    return;
  }

  const { getDb } = await import("@/lib/db");
  const db = getDb();
  const metadataUsername = readStringMetadata(user.user_metadata?.username);
  const displayName =
    readStringMetadata(user.user_metadata?.display_name) ??
    readStringMetadata(user.user_metadata?.full_name) ??
    readStringMetadata(user.user_metadata?.name);
  const avatarUrl =
    readStringMetadata(user.user_metadata?.avatar_url) ??
    readStringMetadata(user.user_metadata?.picture);

  await db.user.upsert({
    where: { id: user.id },
    create: {
      id: user.id,
      email: user.email,
      username: metadataUsername,
      displayName,
      avatarUrl,
    },
    update: {
      email: user.email,
      username: metadataUsername,
      displayName,
      avatarUrl,
    },
  });
}

function readStringMetadata(value: unknown) {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : undefined;
}
