import { searchGoogleBooks } from "@/lib/googleBooks";
import { searchLocalBooks } from "@/lib/bookRepository";
import type { NormalizedBookResult } from "@/lib/normalize";

const LOCAL_RESULT_TARGET = 5;

export async function discoverBooks(query: string) {
  const localResults = await searchLocalBooks(query, 10);

  if (localResults.length >= LOCAL_RESULT_TARGET) {
    return {
      source: "local" as const,
      results: localResults,
    };
  }

  const externalResults = await searchGoogleBooks(query, 10);
  const merged = mergeResults(localResults, externalResults);

  return {
    source: localResults.length > 0 ? ("mixed" as const) : ("google" as const),
    results: merged,
  };
}

function mergeResults(
  localResults: Array<NormalizedBookResult & { id: string }>,
  externalResults: NormalizedBookResult[],
) {
  const seen = new Set(localResults.map((book) => `${book.source}:${book.sourceId}`));
  const merged: Array<NormalizedBookResult & { id?: string }> = [...localResults];

  for (const result of externalResults) {
    const key = `${result.source}:${result.sourceId}`;

    if (!seen.has(key)) {
      seen.add(key);
      merged.push(result);
    }
  }

  return merged;
}
