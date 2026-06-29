import { describe, expect, it } from "vitest";
import { buildProfileLookup } from "@/lib/saveRepository";

describe("profile lookup", () => {
  it("does not compare a readable username against the UUID id column", () => {
    expect(buildProfileLookup("rishitbanker314")).toEqual({
      OR: [
        { username: "rishitbanker314" },
        { email: { startsWith: "rishitbanker314@" } },
      ],
    });
  });

  it("allows a UUID profile identifier to match the id column", () => {
    const id = "11111111-1111-4111-8111-111111111111";

    expect(buildProfileLookup(id)).toEqual({
      OR: [
        { username: id },
        { id },
        { email: { startsWith: `${id}@` } },
      ],
    });
  });
});
