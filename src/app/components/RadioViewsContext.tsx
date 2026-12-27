"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Eye } from "lucide-react";

const RadioViewsContext = createContext<Record<string, number>>({});

export function RadioViewsProvider({
  ids,
  children,
}: {
  ids: string[];
  children: ReactNode;
}) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const idsKey = ids.join(",");

  useEffect(() => {
    if (!idsKey) return;
    let cancelled = false;

    fetch(`/api/views?ids=${encodeURIComponent(idsKey)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { counts?: Record<string, number> } | null) => {
        if (!cancelled && data && data.counts && typeof data.counts === "object") {
          setCounts(data.counts);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  return <RadioViewsContext.Provider value={counts}>{children}</RadioViewsContext.Provider>;
}

export function RadioViewBadge({
  postId,
  minVisible = 30,
}: {
  postId: string;
  minVisible?: number;
}) {
  const counts = useContext(RadioViewsContext);
  const count = counts[postId];

  if (typeof count !== "number" || count < minVisible) return null;

  return (
    <span className="radio-view-badge">
      <Eye size={12} aria-hidden="true" />
      <span>{count.toLocaleString("ja-JP")}回閲覧</span>
    </span>
  );
}
