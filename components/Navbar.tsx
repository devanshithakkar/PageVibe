import Link from "next/link";
import { Bookmark, LogIn, UserCircle } from "lucide-react";
import { LogoutButton } from "@/components/LogoutButton";
import { getCurrentIdentity, getUserProfileSlug } from "@/lib/auth";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search" },
  { href: "/book/starless-archive", label: "Book" },
];

export async function Navbar() {
  const user = await getCurrentIdentity();
  const profileHref = user
    ? `/profile/${encodeURIComponent(getUserProfileSlug(user))}`
    : "/login";

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/78 backdrop-blur-xl">
      <nav
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-md border border-line bg-glass text-amber shadow-[var(--shadow)] transition-transform duration-200 group-hover:-translate-y-0.5">
            <Bookmark aria-hidden="true" className="size-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-xl font-semibold tracking-normal text-foreground">
              PageVibe
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-muted">
              story aura index
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors duration-200 hover:bg-glass hover:text-foreground focus-visible:bg-glass focus-visible:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          {user ? (
            <Link
              href={profileHref}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors duration-200 hover:bg-glass hover:text-foreground focus-visible:bg-glass focus-visible:text-foreground"
            >
              Profile
            </Link>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link
                href={profileHref}
                className="flex min-h-11 items-center gap-2 rounded-md border border-line bg-glass px-4 py-2 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-amber hover:bg-glass-strong"
              >
                <UserCircle aria-hidden="true" className="size-4" />
                <span className="hidden sm:inline">Profile</span>
              </Link>
              <div className="hidden sm:block">
                <LogoutButton />
              </div>
            </>
          ) : (
            <Link
              href="/login"
              className="flex min-h-11 items-center gap-2 rounded-md border border-line bg-glass px-4 py-2 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-amber hover:bg-glass-strong"
            >
              <LogIn aria-hidden="true" className="size-4" />
              <span>Sign in</span>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
