import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import {
  getSupabasePublicConfig,
  hasSupabasePublicConfig,
} from "@/lib/supabase/config";

export async function createClient() {
  const { supabaseUrl, supabaseAnonKey } = getSupabasePublicConfig();
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot set cookies; proxy/server actions can.
        }
      },
    },
  });
}

export async function getServerAuthClient() {
  if (!hasSupabasePublicConfig()) {
    return null;
  }

  return createClient();
}
