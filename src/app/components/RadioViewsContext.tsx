"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Eye, Heart, Sparkles } from "lucide-react";
import { getReachTier } from "../../lib/radio-pulse";

interface PulseData {
  counts: Record<string, number>;
  cheers: Record<string, number>;
}

const RadioViewsContext = createContext<PulseData>({ counts: {}, cheers: {} });

export function RadioViewsProvider({
  ids,
  children,
}: {
  ids: string[];
  children: ReactNode;
}) {
  const [pulse, setPulse] = useState<PulseData>({ counts: {}, cheers: {} });
  const idsKey = ids.join(",");

  useEffect(() => {
    if (!idsKey) return;
    let cancelled = false;

    fetch(`/api/views?ids=${encodeURIComponent(idsKey)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { counts?: Record<string, number>; cheers?: Record<string, number> } | null) => {
        if (!cancelled && data) {
          setPulse({
            counts: data.counts && typeof data.counts === "object" ? data.counts : {},
            cheers: data.cheers && typeof data.cheers === "object" ? data.cheers : {},
          });
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  return <RadioViewsContext.Provider value={pulse}>{children}</RadioViewsContext.Provider>;
}

export function RadioViewBadge({
  postId,
}: {
  postId: string;
}) {
  const { counts, cheers } = useContext(RadioViewsContext);
  const count = counts[postId];
  const cheerCount = cheers[postId] ?? 0;
  const reach = getReachTier(typeof count === "number" ? count : null);

  if (!reach.showCount && cheerCount < 1) {
    return null;
  }

  return (
    <span className="radio-pulse-badges">
      {reach.showCount && (
        <span className={`radio-view-badge radio-view-badge--${reach.tier}`}>
          {reach.tier === "featured" || reach.tier === "popular" ? (
            <Sparkles size={12} aria-hidden="true" />
          ) : (
            <Eye size={12} aria-hidden="true" />
          )}
          <span>
            {reach.compactLabel}
            {reach.tier === "featured" || reach.tier === "popular" ? `｜${reach.badge}` : ""}
          </span>
        </span>
      )}
      {cheerCount >= 1 && (
        <span className="radio-cheer-badge">
          <Heart size={11} fill="currentColor" aria-hidden="true" />
          <span>{cheerCount.toLocaleString("ja-JP")}</span>
        </span>
      )}
    </span>
  );
}
