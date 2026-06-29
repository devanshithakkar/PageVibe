import { z } from "zod";

export const reviewTargetSchema = z.union([
  z.object({
    targetType: z.literal("BOOK"),
    bookId: z.string().uuid(),
    screenTitleId: z.undefined().optional(),
  }),
  z.object({
    targetType: z.literal("SCREEN_TITLE"),
    screenTitleId: z.string().uuid(),
    bookId: z.undefined().optional(),
  }),
]);

export const createReviewSchema = z
  .object({
    rating: z.number().int().min(1).max(5),
    body: z.string().trim().min(10).max(3000),
    spoiler: z.boolean(),
  })
  .and(reviewTargetSchema);

export const createQuoteSchema = z.object({
  bookId: z.string().uuid(),
  text: z.string().trim().min(1).max(300),
  whyLiked: z.string().trim().max(500).optional(),
  spoiler: z.boolean(),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type CreateQuoteInput = z.infer<typeof createQuoteSchema>;

export type ReviewView = {
  id: string;
  targetType: "BOOK" | "SCREEN_TITLE";
  bookId: string | null;
  screenTitleId: string | null;
  rating: number;
  body: string;
  spoiler: boolean;
  createdAt: string;
  user: {
    displayName: string;
  };
};

export type QuoteView = {
  id: string;
  bookId: string;
  text: string;
  whyLiked: string | null;
  spoiler: boolean;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  user: {
    displayName: string;
  };
};
