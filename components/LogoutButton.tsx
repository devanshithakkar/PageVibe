import { LogOut } from "lucide-react";
import { logout } from "@/app/auth/actions";

export function LogoutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="flex min-h-11 items-center gap-2 rounded-md border border-line bg-glass px-4 py-2 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-rose hover:bg-glass-strong"
      >
        <LogOut aria-hidden="true" className="size-4" />
        Logout
      </button>
    </form>
  );
}
