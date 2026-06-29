import Link from "next/link";
import { Library } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
};

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <section
      aria-label={title}
      className="rounded-md border border-dashed border-line bg-glass p-8 text-center"
    >
      <Library aria-hidden="true" className="mx-auto size-10 text-amber" />
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
        Ready when you are
      </p>
      <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
        {description}
      </p>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="mt-5 inline-flex min-h-11 items-center rounded-md border border-line bg-glass px-4 py-2 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-glass-strong"
        >
          {actionLabel}
        </Link>
      ) : null}
    </section>
  );
}
