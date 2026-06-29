import { EmptyState } from "@/components/EmptyState";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-16 sm:px-6">
        <EmptyState
          title="That page is not on the shelf"
          description="The address may be outdated, or the item may no longer be available."
          actionHref="/"
          actionLabel="Return home"
        />
      </div>
    </PageShell>
  );
}
