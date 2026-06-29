-- CreateEnum
CREATE TYPE "BookSource" AS ENUM ('GOOGLE_BOOKS', 'OPEN_LIBRARY', 'MANUAL');

-- CreateEnum
CREATE TYPE "BookType" AS ENUM ('BOOK', 'NOVEL', 'MANGA', 'MANHWA', 'LIGHT_NOVEL', 'WEB_NOVEL');

-- CreateEnum
CREATE TYPE "MatchSource" AS ENUM ('AI', 'CURATED', 'USER', 'EXTERNAL');

-- CreateEnum
CREATE TYPE "ScreenType" AS ENUM ('MOVIE', 'SERIES', 'ANIME');

-- CreateEnum
CREATE TYPE "ScreenMatchType" AS ENUM ('ADAPTATION', 'SAME_VIBE');

-- CreateEnum
CREATE TYPE "ReviewTargetType" AS ENUM ('BOOK', 'SCREEN_TITLE');

-- CreateEnum
CREATE TYPE "QuoteStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "ReportTargetType" AS ENUM ('USER', 'BOOK', 'REVIEW', 'QUOTE', 'SONG', 'SCREEN_TITLE');

-- CreateEnum
CREATE TYPE "ReportStatus" AS ENUM ('PENDING', 'REVIEWED', 'DISMISSED', 'RESOLVED');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "email" TEXT,
    "username" TEXT,
    "displayName" TEXT,
    "avatarUrl" TEXT,
    "bio" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Author" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "bio" TEXT,
    "imageUrl" TEXT,
    "externalId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Author_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Book" (
    "id" UUID NOT NULL,
    "source" "BookSource" NOT NULL,
    "sourceId" TEXT NOT NULL,
    "type" "BookType" NOT NULL,
    "title" TEXT NOT NULL,
    "normalizedTitle" TEXT NOT NULL,
    "subtitle" TEXT,
    "description" TEXT,
    "coverUrl" TEXT,
    "language" TEXT,
    "publishedDate" TEXT,
    "publishedAt" TIMESTAMP(3),
    "pageCount" INTEGER,
    "categories" TEXT[],
    "averageRating" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Book_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BookAuthor" (
    "bookId" UUID NOT NULL,
    "authorId" UUID NOT NULL,
    "role" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BookAuthor_pkey" PRIMARY KEY ("bookId","authorId")
);

-- CreateTable
CREATE TABLE "VibeProfile" (
    "id" UUID NOT NULL,
    "bookId" UUID NOT NULL,
    "source" "MatchSource" NOT NULL DEFAULT 'AI',
    "promptVersion" TEXT,
    "model" TEXT,
    "summary" TEXT NOT NULL,
    "overallVibe" TEXT NOT NULL,
    "spoilerFreeSummary" TEXT NOT NULL,
    "moodTags" TEXT[],
    "themeTags" TEXT[],
    "themes" TEXT[],
    "tone" TEXT NOT NULL,
    "pacing" TEXT NOT NULL,
    "emotionalIntensity" INTEGER NOT NULL,
    "musicKeywords" TEXT[],
    "screenKeywords" TEXT[],
    "bestReadingMood" TEXT NOT NULL,
    "contentWarnings" TEXT[],
    "confidence" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VibeProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Song" (
    "id" UUID NOT NULL,
    "spotifyId" TEXT,
    "title" TEXT NOT NULL,
    "artist" TEXT NOT NULL,
    "album" TEXT,
    "artworkUrl" TEXT,
    "spotifyUrl" TEXT,
    "previewUrl" TEXT,
    "durationMs" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Song_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BookSongMatch" (
    "id" UUID NOT NULL,
    "bookId" UUID NOT NULL,
    "songId" UUID NOT NULL,
    "source" "MatchSource" NOT NULL,
    "reason" TEXT NOT NULL,
    "mood" TEXT,
    "vibe" TEXT,
    "whyItFits" TEXT,
    "bestFor" TEXT,
    "confidence" DOUBLE PRECISION,
    "confidenceScore" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BookSongMatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScreenTitle" (
    "id" UUID NOT NULL,
    "tmdbId" TEXT,
    "type" "ScreenType" NOT NULL,
    "title" TEXT NOT NULL,
    "overview" TEXT,
    "posterUrl" TEXT,
    "releaseDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ScreenTitle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BookScreenMatch" (
    "id" UUID NOT NULL,
    "bookId" UUID NOT NULL,
    "screenTitleId" UUID NOT NULL,
    "matchType" "ScreenMatchType" NOT NULL,
    "source" "MatchSource" NOT NULL,
    "reason" TEXT,
    "confidence" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BookScreenMatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Review" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "targetType" "ReviewTargetType" NOT NULL,
    "bookId" UUID,
    "screenTitleId" UUID,
    "rating" INTEGER NOT NULL,
    "body" TEXT NOT NULL,
    "spoiler" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Quote" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "bookId" UUID NOT NULL,
    "text" TEXT NOT NULL,
    "whyLiked" TEXT,
    "spoiler" BOOLEAN NOT NULL DEFAULT false,
    "page" INTEGER,
    "chapter" TEXT,
    "status" "QuoteStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Quote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SavedBook" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "bookId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedBook_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SavedSong" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "songId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedSong_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SavedScreen" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "screenTitleId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedScreen_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Report" (
    "id" UUID NOT NULL,
    "reporterId" UUID,
    "targetType" "ReportTargetType" NOT NULL,
    "targetId" UUID NOT NULL,
    "reason" TEXT NOT NULL,
    "status" "ReportStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "reviewedAt" TIMESTAMP(3),

    CONSTRAINT "Report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE INDEX "User_createdAt_idx" ON "User"("createdAt");

-- CreateIndex
CREATE INDEX "Author_name_idx" ON "Author"("name");

-- CreateIndex
CREATE INDEX "Book_type_idx" ON "Book"("type");

-- CreateIndex
CREATE INDEX "Book_title_idx" ON "Book"("title");

-- CreateIndex
CREATE INDEX "Book_normalizedTitle_idx" ON "Book"("normalizedTitle");

-- CreateIndex
CREATE INDEX "Book_createdAt_idx" ON "Book"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Book_source_sourceId_key" ON "Book"("source", "sourceId");

-- CreateIndex
CREATE INDEX "BookAuthor_authorId_idx" ON "BookAuthor"("authorId");

-- CreateIndex
CREATE INDEX "VibeProfile_bookId_createdAt_idx" ON "VibeProfile"("bookId", "createdAt");

-- CreateIndex
CREATE INDEX "VibeProfile_source_idx" ON "VibeProfile"("source");

-- CreateIndex
CREATE UNIQUE INDEX "Song_spotifyId_key" ON "Song"("spotifyId");

-- CreateIndex
CREATE INDEX "Song_title_artist_idx" ON "Song"("title", "artist");

-- CreateIndex
CREATE INDEX "BookSongMatch_songId_idx" ON "BookSongMatch"("songId");

-- CreateIndex
CREATE INDEX "BookSongMatch_source_idx" ON "BookSongMatch"("source");

-- CreateIndex
CREATE UNIQUE INDEX "BookSongMatch_bookId_songId_key" ON "BookSongMatch"("bookId", "songId");

-- CreateIndex
CREATE INDEX "ScreenTitle_title_idx" ON "ScreenTitle"("title");

-- CreateIndex
CREATE INDEX "ScreenTitle_type_idx" ON "ScreenTitle"("type");

-- CreateIndex
CREATE UNIQUE INDEX "ScreenTitle_type_tmdbId_key" ON "ScreenTitle"("type", "tmdbId");

-- CreateIndex
CREATE INDEX "BookScreenMatch_screenTitleId_idx" ON "BookScreenMatch"("screenTitleId");

-- CreateIndex
CREATE INDEX "BookScreenMatch_matchType_idx" ON "BookScreenMatch"("matchType");

-- CreateIndex
CREATE INDEX "BookScreenMatch_source_idx" ON "BookScreenMatch"("source");

-- CreateIndex
CREATE UNIQUE INDEX "BookScreenMatch_bookId_screenTitleId_matchType_key" ON "BookScreenMatch"("bookId", "screenTitleId", "matchType");

-- CreateIndex
CREATE INDEX "Review_userId_createdAt_idx" ON "Review"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "Review_targetType_idx" ON "Review"("targetType");

-- CreateIndex
CREATE INDEX "Review_bookId_idx" ON "Review"("bookId");

-- CreateIndex
CREATE INDEX "Review_screenTitleId_idx" ON "Review"("screenTitleId");

-- CreateIndex
CREATE INDEX "Quote_bookId_status_idx" ON "Quote"("bookId", "status");

-- CreateIndex
CREATE INDEX "Quote_userId_createdAt_idx" ON "Quote"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "Quote_status_idx" ON "Quote"("status");

-- CreateIndex
CREATE INDEX "SavedBook_bookId_idx" ON "SavedBook"("bookId");

-- CreateIndex
CREATE UNIQUE INDEX "SavedBook_userId_bookId_key" ON "SavedBook"("userId", "bookId");

-- CreateIndex
CREATE INDEX "SavedSong_songId_idx" ON "SavedSong"("songId");

-- CreateIndex
CREATE UNIQUE INDEX "SavedSong_userId_songId_key" ON "SavedSong"("userId", "songId");

-- CreateIndex
CREATE INDEX "SavedScreen_screenTitleId_idx" ON "SavedScreen"("screenTitleId");

-- CreateIndex
CREATE UNIQUE INDEX "SavedScreen_userId_screenTitleId_key" ON "SavedScreen"("userId", "screenTitleId");

-- CreateIndex
CREATE INDEX "Report_reporterId_createdAt_idx" ON "Report"("reporterId", "createdAt");

-- CreateIndex
CREATE INDEX "Report_targetType_targetId_idx" ON "Report"("targetType", "targetId");

-- CreateIndex
CREATE INDEX "Report_status_idx" ON "Report"("status");

-- AddForeignKey
ALTER TABLE "BookAuthor" ADD CONSTRAINT "BookAuthor_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Author"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookAuthor" ADD CONSTRAINT "BookAuthor_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VibeProfile" ADD CONSTRAINT "VibeProfile_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookSongMatch" ADD CONSTRAINT "BookSongMatch_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookSongMatch" ADD CONSTRAINT "BookSongMatch_songId_fkey" FOREIGN KEY ("songId") REFERENCES "Song"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookScreenMatch" ADD CONSTRAINT "BookScreenMatch_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookScreenMatch" ADD CONSTRAINT "BookScreenMatch_screenTitleId_fkey" FOREIGN KEY ("screenTitleId") REFERENCES "ScreenTitle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_screenTitleId_fkey" FOREIGN KEY ("screenTitleId") REFERENCES "ScreenTitle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Quote" ADD CONSTRAINT "Quote_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Quote" ADD CONSTRAINT "Quote_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedBook" ADD CONSTRAINT "SavedBook_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedBook" ADD CONSTRAINT "SavedBook_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedSong" ADD CONSTRAINT "SavedSong_songId_fkey" FOREIGN KEY ("songId") REFERENCES "Song"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedSong" ADD CONSTRAINT "SavedSong_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedScreen" ADD CONSTRAINT "SavedScreen_screenTitleId_fkey" FOREIGN KEY ("screenTitleId") REFERENCES "ScreenTitle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedScreen" ADD CONSTRAINT "SavedScreen_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_reporterId_fkey" FOREIGN KEY ("reporterId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
