export function LoadingSkeleton() {
  return (
    <div
      className="grid gap-4"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading PageVibe content</span>
      {["cover", "title", "meta"].map((item) => (
        <div
          key={item}
          aria-hidden="true"
          className="h-16 rounded-md border border-line bg-glass motion-safe:animate-pulse"
        />
      ))}
    </div>
  );
}
