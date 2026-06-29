import { NextResponse } from "next/server";
import { z } from "zod";
import { findBookById } from "@/lib/bookRepository";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

type BookRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: BookRouteProps) {
  const parsed = paramsSchema.safeParse(await params);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid book id.",
      },
      { status: 400 },
    );
  }

  try {
    const book = await findBookById(parsed.data.id);

    if (!book) {
      return NextResponse.json(
        {
          ok: false,
          error: "Book not found.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      ok: true,
      book: {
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
      },
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Book lookup is temporarily unavailable.",
      },
      { status: 503 },
    );
  }
}
