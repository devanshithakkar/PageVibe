import { describe, expect, it } from "vitest";
import { checkRateLimit } from "@/lib/rateLimit";

describe("rate limiting", () => {
  it("blocks requests after the configured limit", () => {
    const request = new Request("http://test.local/api/books/id/vibe", {
      headers: {
        "x-forwarded-for": "203.0.113.10",
      },
    });
    const key = `test-${crypto.randomUUID()}`;

    expect(checkRateLimit(request, { key, limit: 2, windowMs: 60_000 }).allowed).toBe(true);
    expect(checkRateLimit(request, { key, limit: 2, windowMs: 60_000 }).allowed).toBe(true);
    expect(checkRateLimit(request, { key, limit: 2, windowMs: 60_000 }).allowed).toBe(false);
  });
});
