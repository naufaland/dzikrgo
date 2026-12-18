"use client";

import { useCallback } from "react";
import { useHydrated, useLocalStorage } from "@/lib/storage";

const BOOKMARKS_KEY = "dzikrgo:bookmarks:v1";
const EMPTY_BOOKMARKS: string[] = [];

export function useBookmarks() {
  const hydrated = useHydrated();
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>(
    BOOKMARKS_KEY,
    EMPTY_BOOKMARKS
  );

  const toggleBookmark = useCallback(
    (slug: string) => {
      setBookmarks((prev) =>
        prev.includes(slug)
          ? prev.filter((item) => item !== slug)
          : [...prev, slug]
      );
    },
    [setBookmarks]
  );

  const isBookmarked = useCallback(
    (slug: string) => bookmarks.includes(slug),
    [bookmarks]
  );

  return { bookmarks, hydrated, toggleBookmark, isBookmarked };
}
