"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";

type SaveKind = "book" | "song" | "screen";

type SaveButtonProps = {
  kind: SaveKind;
  id: string;
  label?: string;
  initialSaved?: boolean;
};

type SaveResponse = {
  ok: boolean;
  saved?: boolean;
  error?: string;
};

const bodyKeyByKind: Record<SaveKind, string> = {
  book: "bookId",
  song: "songId",
  screen: "screenTitleId",
};

export function SaveButton({ kind, id, label = "Save", initialSaved = false }: SaveButtonProps) {
  const [saved, setSaved] = useState(initialSaved);
  const [message, setMessage] = useState<string>();
  const [needsLogin, setNeedsLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function toggleSave() {
    setIsLoading(true);
    setMessage(undefined);
    setNeedsLogin(false);

    try {
      const response = await fetch(`/api/save/${kind}`, {
        method: saved ? "DELETE" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          [bodyKeyByKind[kind]]: id,
        }),
      });
      const data = (await response.json()) as SaveResponse;

      if (response.status === 401) {
        setNeedsLogin(true);
        setMessage(data.error ?? "Log in to save this item.");
        return;
      }

      if (!response.ok || !data.ok || typeof data.saved !== "boolean") {
        setMessage(data.error ?? "Could not update saved item.");
        return;
      }

      startTransition(() => {
        setSaved(data.saved ?? false);
        setMessage(data.saved ? "Saved" : "Removed");
      });
    } catch {
      setMessage("Could not update saved item. Try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => void toggleSave()}
        disabled={isLoading || isPending}
        className="inline-flex min-h-10 w-fit items-center gap-2 rounded-md border border-line bg-glass px-3 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-amber hover:text-amber disabled:opacity-60"
      >
        <Bookmark aria-hidden="true" className="size-4" />
        {isLoading ? (saved ? "Removing..." : "Saving...") : saved ? "Saved" : label}
      </button>
      {message ? (
        <p className="text-xs text-muted">
          {message}
          {needsLogin ? (
            <>
              {" "}
              <Link href="/login" className="font-semibold text-amber">
                Login
              </Link>
            </>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
