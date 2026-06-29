export const SITE_NAME = "PageVibe";

export const SITE_DESCRIPTION =
  "Discover books by mood, music, and screen vibe with spoiler-free recommendations.";

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (configuredUrl) {
    try {
      return new URL(configuredUrl);
    } catch {
      // Fall through to the local default when configuration is malformed.
    }
  }

  return new URL("http://localhost:3000");
}
