import { NextResponse } from "next/server";
import { ensureUserProfile, getUserProfileSlug } from "@/lib/auth";
import { getSiteUrl } from "@/lib/site";
import { getServerAuthClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code");
  const siteUrl = getSiteUrl();

  if (!code) {
    return redirectToLogin(siteUrl, "Google did not return an authorization code.");
  }

  const supabase = await getServerAuthClient();

  if (!supabase) {
    return redirectToLogin(siteUrl, "Supabase authentication is not configured.");
  }

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.user) {
    return redirectToLogin(siteUrl, "Google sign-in could not be completed.");
  }

  try {
    await ensureUserProfile(data.user);
  } catch {
    return redirectToLogin(siteUrl, "Your account was created, but profile setup failed.");
  }

  const profileSlug = encodeURIComponent(getUserProfileSlug(data.user));
  return NextResponse.redirect(new URL(`/profile/${profileSlug}`, siteUrl));
}

function redirectToLogin(siteUrl: URL, message: string) {
  const loginUrl = new URL("/login", siteUrl);
  loginUrl.searchParams.set("message", message);
  return NextResponse.redirect(loginUrl);
}
