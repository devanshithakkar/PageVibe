import "server-only";

import { z } from "zod";
import {
  AIProviderError,
  assertGeminiConfigured,
  generateGeminiStructured,
} from "@/lib/ai/gemini";

export {
  AIProviderError,
  GEMINI_FALLBACK_MODEL,
  GEMINI_MODEL,
} from "@/lib/ai/gemini";

type StructuredGenerationOptions<TSchema extends z.ZodType> = {
  schema: TSchema;
  systemInstruction: string;
  prompt: string;
  temperature?: number;
};

export function assertAIConfigured() {
  assertGeminiProvider();
  assertGeminiConfigured();
}

export async function generateStructured<TSchema extends z.ZodType>(
  options: StructuredGenerationOptions<TSchema>,
) {
  assertGeminiProvider();
  return generateGeminiStructured(options);
}

function assertGeminiProvider() {
  const provider = process.env.AI_PROVIDER?.trim().toLowerCase() || "gemini";

  if (provider !== "gemini") {
    throw new AIProviderError(
      `Unsupported AI_PROVIDER "${provider}". PageVibe currently supports "gemini".`,
      503,
    );
  }
}
