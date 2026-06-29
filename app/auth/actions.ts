"use server";

import { redirect } from "next/navigation";
import { getSiteUrl } from "@/lib/site";
import { getServerAuthClient } from "@/lib/supabase/server";

export async function signInWithGoogle() {
  const supabase = await getServerAuthClient();

  if (!supabase) {
    redirectWithMessage("Supabase environment variables are missing.");
  }

  const redirectTo = new URL("/auth/callback", getSiteUrl()).toString();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo,
    },
  });

  if (error || !data.url) {
    redirectWithMessage("Google sign-in is currently unavailable.");
  }

  redirect(data.url);
}

export async function logout() {
  const supabase = await getServerAuthClient();

  if (supabase) {
    await supabase.auth.signOut();
  }

  redirect("/");
}

function redirectWithMessage(message: string): never {
  redirect(`/login?message=${encodeURIComponent(message)}`);
}
