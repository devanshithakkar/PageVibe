# 🧱 Prisma Models

## Overview

Prisma ORM manages the database schema and provides type-safe database access. The schema file lives at `prisma/schema.prisma`.

---

## Schema Configuration

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

**Note**: Supabase requires both `url` (connection pooler) and `directUrl` (direct connection for migrations).

---

## Models

### Profile

```prisma
model Profile {
  id          String   @id @default(uuid()) @db.Uuid
  displayName String?  @map("display_name")
  email       String   @unique
  avatarUrl   String?  @map("avatar_url")
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")

  reviews    Review[]
  quotes     Quote[]
  savedBooks SavedBook[]

  @@map("profiles")
}
```

### BookCache

```prisma
model BookCache {
  googleBooksId String   @id @map("google_books_id")
  title         String
  authors       String[]
  coverUrl      String?  @map("cover_url")
  description   String?
  format        String?
  publishedDate String?  @map("published_date")
  pageCount     Int?     @map("page_count")
  publisher     String?
  fetchedAt     DateTime @default(now()) @map("fetched_at")
  updatedAt     DateTime @updatedAt @map("updated_at")

  vibeProfile  VibeProfile?
  songRecs     SongRec[]
  screenMatches ScreenMatch[]
  reviews      Review[]
  quotes       Quote[]
  savedBooks   SavedBook[]

  @@map("book_cache")
}
```

### VibeProfile

```prisma
model VibeProfile {
  id            String   @id @default(uuid()) @db.Uuid
  googleBooksId String   @unique @map("google_books_id")
  mood          String[]
  pacing        String
  atmosphere    String
  themes        String[]
  vibeTags      String[] @map("vibe_tags")
  oneLiner      String   @map("one_liner")
  intensity     Int      @default(5)
  generatedAt   DateTime @default(now()) @map("generated_at")

  book BookCache @relation(fields: [googleBooksId], references: [googleBooksId], onDelete: Cascade)

  @@map("vibe_profiles")
}
```

### SongRec

```prisma
model SongRec {
  id             String   @id @default(uuid()) @db.Uuid
  googleBooksId  String   @map("google_books_id")
  title          String
  artist         String
  album          String?
  spotifyTrackId String?  @map("spotify_track_id")
  spotifyUrl     String?  @map("spotify_url")
  albumArtUrl    String?  @map("album_art_url")
  position       Int      @default(0)
  generatedAt    DateTime @default(now()) @map("generated_at")

  book BookCache @relation(fields: [googleBooksId], references: [googleBooksId], onDelete: Cascade)

  @@map("song_recs")
}
```

### ScreenMatch

```prisma
model ScreenMatch {
  id            String   @id @default(uuid()) @db.Uuid
  googleBooksId String   @map("google_books_id")
  title         String
  mediaType     String   @map("media_type") // "movie" | "tv"
  tmdbId        Int?     @map("tmdb_id")
  posterUrl     String?  @map("poster_url")
  overview      String?
  voteAverage   Float?   @map("vote_average")
  releaseDate   String?  @map("release_date")
  isAdaptation  Boolean  @default(false) @map("is_adaptation")
  position      Int      @default(0)
  generatedAt   DateTime @default(now()) @map("generated_at")

  book BookCache @relation(fields: [googleBooksId], references: [googleBooksId], onDelete: Cascade)

  @@map("screen_matches")
}
```

### Review

```prisma
model Review {
  id            String   @id @default(uuid()) @db.Uuid
  userId        String   @map("user_id") @db.Uuid
  googleBooksId String   @map("google_books_id")
  rating        Int      // 1-5
  text          String
  createdAt     DateTime @default(now()) @map("created_at")
  updatedAt     DateTime @updatedAt @map("updated_at")

  user Profile   @relation(fields: [userId], references: [id], onDelete: Cascade)
  book BookCache @relation(fields: [googleBooksId], references: [googleBooksId], onDelete: Cascade)

  @@unique([userId, googleBooksId])
  @@map("reviews")
}
```

### Quote

```prisma
model Quote {
  id            String   @id @default(uuid()) @db.Uuid
  userId        String   @map("user_id") @db.Uuid
  googleBooksId String   @map("google_books_id")
  text          String
  pageNumber    Int?     @map("page_number")
  createdAt     DateTime @default(now()) @map("created_at")

  user Profile   @relation(fields: [userId], references: [id], onDelete: Cascade)
  book BookCache @relation(fields: [googleBooksId], references: [googleBooksId], onDelete: Cascade)

  @@map("quotes")
}
```

### SavedBook

```prisma
model SavedBook {
  id            String   @id @default(uuid()) @db.Uuid
  userId        String   @map("user_id") @db.Uuid
  googleBooksId String   @map("google_books_id")
  savedAt       DateTime @default(now()) @map("saved_at")

  user Profile   @relation(fields: [userId], references: [id], onDelete: Cascade)
  book BookCache @relation(fields: [googleBooksId], references: [googleBooksId], onDelete: Cascade)

  @@unique([userId, googleBooksId])
  @@map("saved_books")
}
```

---

## Prisma Client Usage

```typescript
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
```

---

## Migration Commands

```bash
# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev --name <migration_name>

# Deploy migrations
npx prisma migrate deploy

# Open Prisma Studio
npx prisma studio
```

---

## Related Docs

- [[Database Schema]] — High-level schema overview and ERD
- [[Relationships]] — Relationship details and constraints
- [[Supabase Setup]] — Database connection configuration

---

*Last updated: 2026-06-26*
