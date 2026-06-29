"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("PageVibe route render failed", {
      digest: error.digest,
      name: error.name,
    });
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <section className="w-full max-w-xl rounded-md border border-line bg-glass p-8 text-center shadow-[var(--shadow)] backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose">
          Something went wrong
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-foreground">
          This page lost its place.
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted">
          Try loading it again. If the problem continues, return later while we
          investigate the error.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mx-auto mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-glass px-4 py-2 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-amber hover:bg-glass-strong"
        >
          <RefreshCw aria-hidden="true" className="size-4" />
          Try again
        </button>
      </section>
    </main>
  );
}
