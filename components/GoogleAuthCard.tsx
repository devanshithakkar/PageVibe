import { ArrowRight } from "lucide-react";
import { signInWithGoogle } from "@/app/auth/actions";

type GoogleAuthCardProps = {
  message?: string;
};

export function GoogleAuthCard({ message }: GoogleAuthCardProps) {
  return (
    <section className="mx-auto flex w-full max-w-lg flex-col gap-6 px-4 py-14 sm:px-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber">
          Reader account
        </p>
        <h1 className="mt-3 font-serif text-5xl font-semibold text-foreground">
          Continue with Google
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted">
          Sign in or create your PageVibe account with Google to save books,
          songs, screen matches, reviews, and quotes.
        </p>
      </div>

      <form
        action={signInWithGoogle}
        className="flex flex-col gap-4 rounded-md border border-line bg-glass p-5 shadow-[var(--shadow)] backdrop-blur-xl"
      >
        {message ? (
          <p className="rounded-md border border-amber/50 bg-amber/10 px-4 py-3 text-sm text-amber">
            {message}
          </p>
        ) : null}

        <button
          type="submit"
          className="flex min-h-12 items-center justify-center gap-3 rounded-md bg-foreground px-5 text-sm font-bold text-background transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span
            aria-hidden="true"
            className="flex size-6 items-center justify-center rounded-sm bg-white font-sans text-base font-bold text-[#4285f4]"
          >
            G
          </span>
          Continue with Google
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>

        <p className="text-center text-xs leading-5 text-muted">
          Google confirms your identity. PageVibe never receives your Google
          password.
        </p>
      </form>
    </section>
  );
}
