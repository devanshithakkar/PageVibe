import { LoadingSkeleton } from "@/components/LoadingSkeleton";

export default function AppLoading() {
  return (
    <div className="min-h-screen">
      <div className="border-b border-line bg-background/78 px-4 py-4 sm:px-6">
        <div className="mx-auto h-11 w-full max-w-7xl rounded-md bg-glass motion-safe:animate-pulse" />
      </div>
      <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 h-12 max-w-xl rounded-md bg-glass motion-safe:animate-pulse" />
        <LoadingSkeleton />
      </main>
    </div>
  );
}
