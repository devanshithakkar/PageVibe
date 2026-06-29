import type { Quote, Review, User } from "@/lib/generated/prisma/client";
import { getDb, hasDatabaseConfig } from "@/lib/db";
import type {
  CreateQuoteInput,
  CreateReviewInput,
  QuoteView,
  ReviewView,
} from "@/lib/reviewQuoteSchema";

type ReviewWithUser = Review & {
  user: User;
};

type QuoteWithUser = Quote & {
  user: User;
};

export function canUseReviewQuoteDatabase() {
  return hasDatabaseConfig();
}

export async function getBookReviews(bookId: string) {
  if (!canUseReviewQuoteDatabase()) {
    return [];
  }

  const db = getDb();

  return db.review.findMany({
    where: {
      bookId,
      targetType: "BOOK",
    },
    include: {
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 50,
  });
}

export async function createReview(userId: string, input: CreateReviewInput) {
  const db = getDb();

  return db.review.create({
    data: {
      userId,
      targetType: input.targetType,
      bookId: input.targetType === "BOOK" ? input.bookId : null,
      screenTitleId: input.targetType === "SCREEN_TITLE" ? input.screenTitleId : null,
      rating: input.rating,
      body: input.body,
      spoiler: input.spoiler,
    },
    include: {
      user: true,
    },
  });
}

export async function getApprovedBookQuotes(bookId: string) {
  if (!canUseReviewQuoteDatabase()) {
    return [];
  }

  const db = getDb();

  return db.quote.findMany({
    where: {
      bookId,
      status: "APPROVED",
    },
    include: {
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 50,
  });
}

export async function createQuote(userId: string, input: CreateQuoteInput) {
  const db = getDb();

  return db.quote.create({
    data: {
      userId,
      bookId: input.bookId,
      text: input.text,
      whyLiked: input.whyLiked || null,
      spoiler: input.spoiler,
      status: "PENDING",
    },
    include: {
      user: true,
    },
  });
}

export function serializeReview(review: ReviewWithUser): ReviewView {
  return {
    id: review.id,
    targetType: review.targetType,
    bookId: review.bookId,
    screenTitleId: review.screenTitleId,
    rating: review.rating,
    body: review.body,
    spoiler: review.spoiler,
    createdAt: review.createdAt.toISOString(),
    user: {
      displayName: getDisplayName(review.user),
    },
  };
}

export function serializeQuote(quote: QuoteWithUser): QuoteView {
  return {
    id: quote.id,
    bookId: quote.bookId,
    text: quote.text,
    whyLiked: quote.whyLiked,
    spoiler: quote.spoiler,
    status: quote.status,
    createdAt: quote.createdAt.toISOString(),
    user: {
      displayName: getDisplayName(quote.user),
    },
  };
}

function getDisplayName(user: User) {
  return user.displayName || user.username || user.email || "PageVibe reader";
}
