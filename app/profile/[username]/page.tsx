import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/EmptyState";
import { PageShell } from "@/components/PageShell";
import { QuoteCard } from "@/components/QuoteCard";
import { ReviewCard } from "@/components/ReviewCard";
import { SaveButton } from "@/components/SaveButton";
import { ScreenCard } from "@/components/ScreenCard";
import { SongCard } from "@/components/SongCard";
import { ensureUserProfile, getUserProfileSlug, requireCurrentUser } from "@/lib/auth";
import { getProfileActivity } from "@/lib/saveRepository";
import type { SavedBookView } from "@/lib/saveSchema";

export const metadata: Metadata = {
  title: "Reader Profile",
  robots: {
    index: false,
    follow: false,
  },
};

type ProfilePageProps = {
  params: Promise<{
    username: string;
  }>;
};

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  const user = await requireCurrentUser();
  const profileSlug = getUserProfileSlug(user);

  if (username !== profileSlug) {
    redirect(`/profile/${encodeURIComponent(profileSlug)}`);
  }

  await ensureUserProfile(user);
  const profile = await getProfileActivity(profileSlug);
  const savedCount =
    (profile?.savedBooks.length ?? 0) +
    (profile?.savedSongs.length ?? 0) +
    (profile?.savedScreens.length ?? 0);

  return (
    <PageShell>
      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[18rem_1fr] lg:px-8">
        <aside className="rounded-md border border-line bg-glass p-5 shadow-[var(--shadow)] backdrop-blur-xl">
          <div className="flex size-20 items-center justify-center rounded-md bg-[linear-gradient(135deg,var(--violet),var(--rose))] font-serif text-3xl font-semibold text-background">
            {username.slice(0, 1).toUpperCase()}
          </div>
          <h1 className="mt-5 font-serif text-3xl font-semibold text-foreground">
            @{username}
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            Protected reader profile for {user.email}. Saved items and recent
            activity are loaded from your PageVibe profile.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <ProfileStat label="Saved" value={String(savedCount)} />
            <ProfileStat label="Quotes" value={String(profile?.quotes.length ?? 0)} />
          </div>
        </aside>

        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber">
              Reader profile
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-foreground">
              Saved shelf and activity
            </h2>
          </div>
          <ProfileSection title="Saved books">
            {profile?.savedBooks.length ? (
              <div className="grid gap-4">
                {profile.savedBooks.map((book) => (
                  <SavedBookCard key={book.id} book={book} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No saved books yet"
                description="Save a book from its detail page to build your shelf."
              />
            )}
          </ProfileSection>
          <ProfileSection title="Saved songs">
            {profile?.savedSongs.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {profile.savedSongs.map((song) => (
                  <SongCard key={song.id} song={song} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No saved songs yet"
                description="Save an iTunes-backed song match from a book page."
              />
            )}
          </ProfileSection>
          <ProfileSection title="Saved screen titles">
            {profile?.savedScreens.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {profile.savedScreens.map((screen) => (
                  <ScreenCard key={screen.id} screen={screen} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No saved screen titles yet"
                description="Save an adaptation or same-vibe screen match from a book page."
              />
            )}
          </ProfileSection>
          <ProfileSection title="Reviews">
            {profile?.reviews.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {profile.reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No reviews yet"
                description="Write reviews from a book page to see them here."
              />
            )}
          </ProfileSection>
          <ProfileSection title="Quotes">
            {profile?.quotes.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {profile.quotes.map((quote) => (
                  <QuoteCard key={quote.id} quote={quote} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No quotes yet"
                description="Submitted quotes appear here while public pages only show approved quotes."
              />
            )}
          </ProfileSection>
        </div>
      </section>
    </PageShell>
  );
}

function ProfileSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="font-serif text-3xl font-semibold text-foreground">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function SavedBookCard({ book }: { book: SavedBookView }) {
  return (
    <article className="rounded-md border border-line bg-glass p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-amber">
        {book.format} · {book.year}
      </p>
      <h4 className="mt-2 font-serif text-2xl font-semibold text-foreground">
        {book.title}
      </h4>
      <p className="mt-1 text-sm text-muted">by {book.author}</p>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted">
        {book.summary}
      </p>
      <div className="mt-4">
        <SaveButton kind="book" id={book.id} label="Save book" initialSaved />
      </div>
    </article>
  );
}

function ProfileStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-background/50 p-3">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
