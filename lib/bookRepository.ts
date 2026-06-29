import type { NormalizedBookResult } from "@/lib/normalize";
import { normalizeTitle } from "@/lib/normalize";
import { getDb, hasDatabaseConfig } from "@/lib/db";

export type StoredBookResult = NormalizedBookResult & {
  id: string;
};

export function canUseDatabase() {
  return hasDatabaseConfig();
}

export async function searchLocalBooks(query: string, take = 8) {
  if (!canUseDatabase()) {
    return [];
  }

  const db = getDb();
  const normalizedQuery = normalizeTitle(query);

  const books = await db.book.findMany({
    where: {
      normalizedTitle: {
        contains: normalizedQuery,
      },
    },
    include: {
      authors: {
        include: {
          author: true,
        },
        orderBy: {
          sortOrder: "asc",
        },
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
    take,
  });

  return books.map((book) => ({
    id: book.id,
    source: book.source,
    sourceId: book.sourceId,
    title: book.title,
    subtitle: book.subtitle,
    authors: book.authors.map((entry) => entry.author.name),
    description: book.description,
    coverUrl: book.coverUrl,
    publishedDate: book.publishedDate,
    pageCount: book.pageCount,
    language: book.language,
    categories: book.categories,
  }));
}

export async function findBookById(id: string) {
  if (!canUseDatabase()) {
    return null;
  }

  const db = getDb();

  return db.book.findUnique({
    where: { id },
    include: {
      authors: {
        include: {
          author: true,
        },
        orderBy: {
          sortOrder: "asc",
        },
      },
    },
  });
}

export async function createOrReuseBook(input: NormalizedBookResult) {
  if (!canUseDatabase()) {
    throw new Error("DATABASE_URL is required to save books.");
  }

  const db = getDb();
  const normalizedTitle = normalizeTitle(input.title);

  const existing = await db.book.findUnique({
    where: {
      source_sourceId: {
        source: input.source,
        sourceId: input.sourceId,
      },
    },
  });

  if (existing) {
    return existing;
  }

  const book = await db.book.create({
    data: {
      source: input.source,
      sourceId: input.sourceId,
      type: inferBookType(input.categories),
      title: input.title,
      normalizedTitle,
      subtitle: input.subtitle,
      description: input.description,
      coverUrl: input.coverUrl,
      language: input.language,
      publishedDate: input.publishedDate,
      pageCount: input.pageCount,
      categories: input.categories,
    },
  });

  for (const [index, authorName] of input.authors.entries()) {
    const author =
      (await db.author.findFirst({
        where: {
          name: authorName,
        },
      })) ??
      (await db.author.create({
        data: {
          name: authorName,
        },
      }));

    await db.bookAuthor.create({
      data: {
        bookId: book.id,
        authorId: author.id,
        sortOrder: index,
      },
    });
  }

  return book;
}

function inferBookType(categories: string[]) {
  const text = categories.join(" ").toLowerCase();

  if (text.includes("manga")) {
    return "MANGA" as const;
  }

  if (text.includes("comic") || text.includes("graphic novel")) {
    return "MANGA" as const;
  }

  return "BOOK" as const;
}
