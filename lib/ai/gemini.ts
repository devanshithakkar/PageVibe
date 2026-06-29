import "server-only";

import { ApiError, GoogleGenAI } from "@google/genai";
import { z } from "zod";

export const GEMINI_MODEL =
  process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash";
export const GEMINI_FALLBACK_MODEL =
  process.env.GEMINI_FALLBACK_MODEL?.trim() || "gemini-2.5-flash";

export class AIProviderError extends Error {
  constructor(message: string, readonly status = 502) {
    super(message);
    this.name = "AIProviderError";
  }
}

type StructuredGenerationOptions<TSchema extends z.ZodType> = {
  schema: TSchema;
  systemInstruction: string;
  prompt: string;
  temperature?: number;
};

export function assertGeminiConfigured() {
  if (!process.env.GEMINI_API_KEY) {
    throw new AIProviderError("GEMINI_API_KEY is not configured.", 503);
  }
}

export async function generateGeminiStructured<TSchema extends z.ZodType>({
  schema,
  systemInstruction,
  prompt,
  temperature = 0.2,
}: StructuredGenerationOptions<TSchema>): Promise<{
  output: z.infer<TSchema>;
  model: string;
}> {
  assertGeminiConfigured();

  const client = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
  const responseJsonSchema = z.toJSONSchema(schema);

  delete responseJsonSchema.$schema;

  const request = {
    contents: prompt,
    config: {
      systemInstruction,
      temperature,
      responseMimeType: "application/json",
      responseJsonSchema,
    },
  };

  try {
    const output = await requestStructuredOutput(client, GEMINI_MODEL, request, schema);

    return {
      output,
      model: GEMINI_MODEL,
    };
  } catch (error) {
    const providerError =
      error instanceof AIProviderError ? error : mapGeminiError(error);

    if (!canUseFallback(providerError) || GEMINI_FALLBACK_MODEL === GEMINI_MODEL) {
      throw providerError;
    }
  }

  const output = await requestStructuredOutput(
    client,
    GEMINI_FALLBACK_MODEL,
    request,
    schema,
  );

  return {
    output,
    model: GEMINI_FALLBACK_MODEL,
  };
}

async function requestStructuredOutput<TSchema extends z.ZodType>(
  client: GoogleGenAI,
  model: string,
  request: {
    contents: string;
    config: {
      systemInstruction: string;
      temperature: number;
      responseMimeType: string;
      responseJsonSchema: z.core.JSONSchema.BaseSchema;
    };
  },
  schema: TSchema,
): Promise<z.infer<TSchema>> {
  let response;

  try {
    response = await client.models.generateContent({
      model,
      ...request,
    });
  } catch (error) {
    throw mapGeminiError(error);
  }

  if (!response.text) {
    throw new AIProviderError("Gemini returned an empty structured response.");
  }

  let json: unknown;

  try {
    json = JSON.parse(response.text);
  } catch {
    throw new AIProviderError("Gemini returned malformed JSON.");
  }

  const parsed = schema.safeParse(json);

  if (!parsed.success) {
    throw new AIProviderError("Gemini returned JSON that did not match the required schema.");
  }

  return parsed.data;
}

function canUseFallback(error: AIProviderError) {
  return (
    error.status === 502 ||
    error.status === 429 ||
    error.message === "The Gemini service is temporarily unavailable. Try again shortly."
  );
}

export function mapGeminiError(error: unknown) {
  const status = getErrorStatus(error);

  if (status === 401 || status === 403) {
    return new AIProviderError(
      "Gemini API credentials were rejected. Update the server API key.",
      503,
    );
  }

  if (status === 429) {
    return new AIProviderError(
      "Gemini quota is exhausted or temporarily rate limited. Try again later.",
      429,
    );
  }

  if (status === 404) {
    return new AIProviderError(
      `The configured Gemini model (${GEMINI_MODEL}) is unavailable.`,
      503,
    );
  }

  if (status && status >= 500) {
    return new AIProviderError(
      "The Gemini service is temporarily unavailable. Try again shortly.",
      503,
    );
  }

  return new AIProviderError("Gemini could not complete the structured request.");
}

function getErrorStatus(error: unknown) {
  if (error instanceof ApiError) {
    return error.status;
  }

  if (typeof error === "object" && error !== null && "status" in error) {
    const status = error.status;
    return typeof status === "number" ? status : undefined;
  }

  return undefined;
}
