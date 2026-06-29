import { AIProviderError, generateStructured } from "@/lib/ai";
import { findBookById } from "@/lib/bookRepository";
import { vibeOutputSchema, type VibeOutput } from "@/lib/vibeSchema";

const VIBE_PROMPT_VERSION = "v2-gemini";

export class VibeGenerationError extends Error {
  constructor(message: string, readonly status = 500) {
    super(message);
  }
}

export async function generateVibeProfile(bookId: string): Promise<{
  output: VibeOutput;
  model: string;
  promptVersion: string;
}> {
  const book = await findBookById(bookId);

  if (!book) {
    throw new VibeGenerationError("Book not found.", 404);
  }

  if (!hasUsefulDescription(book.description)) {
    throw new VibeGenerationError(
      "This book needs a stronger description before a safe vibe profile can be generated.",
      422,
    );
  }

  let generated;

  try {
    generated = await generateStructured({
      schema: vibeOutputSchema,
      temperature: 0.4,
      systemInstruction:
        "You create spoiler-free book vibe profiles. Use only supplied metadata. Do not invent plot details, quotes, adaptations, songs, or copyrighted passages. If context is thin, be cautious and label uncertainty in ordinary prose. Return only the requested JSON structure.",
      prompt: buildBookContext(book),
    });
  } catch (error) {
    if (error instanceof AIProviderError) {
      throw new VibeGenerationError(error.message, error.status);
    }

    throw error;
  }

  return {
    output: generated.output,
    model: generated.model,
    promptVersion: VIBE_PROMPT_VERSION,
  };
}

function buildBookContext(book: NonNullable<Awaited<ReturnType<typeof findBookById>>>) {
  const authors =
    book.authors.length > 0
      ? book.authors.map((entry) => entry.author.name).join(", ")
      : "Unknown author";

  const context = {
    title: book.title,
    subtitle: book.subtitle,
    authors,
    type: book.type,
    language: book.language,
    publishedDate: book.publishedDate,
    categories: book.categories,
    description: trimContext(book.description ?? "", 2200),
  };

  return `Create a spoiler-free PageVibe profile from this metadata only:\n${JSON.stringify(
    context,
    null,
    2,
  )}`;
}

function hasUsefulDescription(description: string | null) {
  return Boolean(description && description.replace(/<[^>]*>/g, "").trim().length >= 80);
}

function trimContext(value: string, maxLength: number) {
  const cleaned = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  return cleaned.length > maxLength ? `${cleaned.slice(0, maxLength)}...` : cleaned;
}
