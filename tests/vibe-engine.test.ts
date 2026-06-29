import { beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

const mockGenerateContent = vi.fn();

vi.mock("server-only", () => ({}));
vi.mock("@google/genai", () => ({
  ApiError: class ApiError extends Error {
    status: number;

    constructor({ message, status }: { message: string; status: number }) {
      super(message);
      this.status = status;
    }
  },
  GoogleGenAI: class GoogleGenAI {
    models = {
      generateContent: mockGenerateContent,
    };
  },
}));

import {
  AIProviderError,
  GEMINI_FALLBACK_MODEL,
  GEMINI_MODEL,
  generateGeminiStructured,
  mapGeminiError,
} from "@/lib/ai/gemini";

beforeEach(() => {
  vi.clearAllMocks();
  process.env.GEMINI_API_KEY = "test-key";
});

describe("Gemini provider error mapping", () => {
  it("turns exhausted quota into an actionable service error", () => {
    const error = Object.assign(new Error("provider detail"), {
      status: 429,
    });

    const mapped = mapGeminiError(error);

    expect(mapped).toBeInstanceOf(AIProviderError);
    expect(mapped.status).toBe(429);
    expect(mapped.message).toMatch(/quota/i);
  });

  it("maps rejected credentials without exposing provider payloads", () => {
    const error = Object.assign(new Error("provider detail"), {
      status: 401,
    });

    const mapped = mapGeminiError(error);

    expect(mapped.status).toBe(503);
    expect(mapped.message).toMatch(/credentials/i);
    expect(mapped.message).not.toMatch(/provider detail/i);
  });

  it("uses a safe generic message for unknown errors", () => {
    const mapped = mapGeminiError(new Error("database failure"));

    expect(mapped.status).toBe(502);
    expect(mapped.message).toMatch(/structured request/i);
  });
});

describe("Gemini structured generation", () => {
  it("falls back after a temporary primary-model outage", async () => {
    mockGenerateContent
      .mockRejectedValueOnce(Object.assign(new Error("high demand"), { status: 503 }))
      .mockResolvedValueOnce({ text: JSON.stringify({ ok: true }) });

    const result = await generateGeminiStructured({
      schema: z.object({ ok: z.boolean() }),
      systemInstruction: "Return test JSON.",
      prompt: "Test request",
    });

    expect(mockGenerateContent).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ model: GEMINI_MODEL }),
    );
    expect(mockGenerateContent).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({ model: GEMINI_FALLBACK_MODEL }),
    );
    expect(result).toEqual({ output: { ok: true }, model: GEMINI_FALLBACK_MODEL });
  });

  it("falls back when the primary model violates the output schema", async () => {
    mockGenerateContent
      .mockResolvedValueOnce({ text: JSON.stringify({ ok: "not-a-boolean" }) })
      .mockResolvedValueOnce({ text: JSON.stringify({ ok: true }) });

    const result = await generateGeminiStructured({
      schema: z.object({ ok: z.boolean() }),
      systemInstruction: "Return test JSON.",
      prompt: "Test request",
    });

    expect(mockGenerateContent).toHaveBeenCalledTimes(2);
    expect(result).toEqual({ output: { ok: true }, model: GEMINI_FALLBACK_MODEL });
  });

  it("falls back when the primary model reaches a per-model quota", async () => {
    mockGenerateContent
      .mockRejectedValueOnce(Object.assign(new Error("quota"), { status: 429 }))
      .mockResolvedValueOnce({ text: JSON.stringify({ ok: true }) });

    const result = await generateGeminiStructured({
      schema: z.object({ ok: z.boolean() }),
      systemInstruction: "Return test JSON.",
      prompt: "Test request",
    });

    expect(mockGenerateContent).toHaveBeenCalledTimes(2);
    expect(result).toEqual({ output: { ok: true }, model: GEMINI_FALLBACK_MODEL });
  });
});
