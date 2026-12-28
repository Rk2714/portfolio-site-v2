import type { MediaPost } from "./media-data";

export type ReachTierKey = "fresh" | "growing" | "featured" | "popular";

export interface ReachTierInfo {
  tier: ReachTierKey;
  badge: string;
  headline: string | null;
  compactLabel: string | null;
  nextGoal: number;
  progressPct: number;
  showCount: boolean;
}

type Guest = NonNullable<MediaPost["guests"]>[number];

export interface TimelineChapter {
  time: string;
  seconds: number;
  title: string;
  detail: string;
  percent: number;
}

/**
 * Converts a raw view count into a warm, human-readable reach tier.
 * Small counts (< 30) are intentionally hidden behind a positive status label
 * so freshly published guest episodes never look lonely.
 */
export function getReachTier(views: number | null | undefined): ReachTierInfo {
  if (typeof views !== "number" || !Number.isFinite(views) || views < 30) {
    return {
      tier: "fresh",
      badge: "放送アーカイブ公開中",
      headline: null,
      compactLabel: null,
      nextGoal: 30,
      progressPct: 18,
      showCount: false,
    };
  }

  const safeViews = Math.floor(views);
  const fmt = safeViews.toLocaleString("ja-JP");

  if (safeViews < 100) {
    return {
      tier: "growing",
      badge: "届いています",
      headline: `${fmt}人がこの回を読みました`,
      compactLabel: `${fmt}人が閲覧`,
      nextGoal: 100,
      progressPct: Math.min(100, Math.max(22, Math.round((safeViews / 100) * 100))),
      showCount: true,
    };
  }

  if (safeViews < 300) {
    return {
      tier: "featured",
      badge: "注目回",
      headline: `${fmt}人がこの回を読みました`,
      compactLabel: `${fmt}人が閲覧`,
      nextGoal: 300,
      progressPct: Math.min(100, Math.max(25, Math.round((safeViews / 300) * 100))),
      showCount: true,
    };
  }

  const nextGoal = safeViews < 500 ? 500 : Math.ceil((safeViews + 1) / 500) * 500;
  return {
    tier: "popular",
    badge: "人気回",
    headline: `${fmt}人以上に届いた人気回`,
    compactLabel: `${fmt}人以上`,
    nextGoal,
    progressPct: Math.min(100, Math.max(30, Math.round((safeViews / nextGoal) * 100))),
    showCount: true,
  };
}

export function parseTimestampToSeconds(time: string): number | null {
  const parts = time
    .trim()
    .split(":")
    .map((segment) => Number(segment));
  if (parts.length < 2 || parts.length > 3 || parts.some((n) => !Number.isFinite(n) || n < 0)) {
    return null;
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return parts[0] * 3600 + parts[1] * 60 + parts[2];
}

export function computeTimelinePositions(
  items: { time: string; title: string; detail: string }[],
): TimelineChapter[] {
  const withSeconds = items
    .map((item) => ({
      ...item,
      seconds: parseTimestampToSeconds(item.time) ?? 0,
    }))
    .sort((a, b) => a.seconds - b.seconds);

  if (withSeconds.length === 0) {
    return [];
  }

  const maxSeconds = withSeconds[withSeconds.length - 1].seconds;
  const totalSpan = Math.max(1800, maxSeconds + 180);

  const rawPercents = withSeconds.map((item) => {
    const ratio = (item.seconds / totalSpan) * 100;
    return Math.min(92, Math.max(8, Math.round(ratio)));
  });

  // Ensure pins stay visually distinct (at least 14% apart).
  const spacedPercents = [...rawPercents];
  for (let i = 1; i < spacedPercents.length; i += 1) {
    if (spacedPercents[i] - spacedPercents[i - 1] < 14) {
      spacedPercents[i] = Math.min(92, spacedPercents[i - 1] + 14);
    }
  }
  for (let i = spacedPercents.length - 2; i >= 0; i -= 1) {
    if (spacedPercents[i + 1] - spacedPercents[i] < 14) {
      spacedPercents[i] = Math.max(8, spacedPercents[i + 1] - 14);
    }
  }

  return withSeconds.map((item, idx) => ({
    ...item,
    percent: spacedPercents[idx],
  }));
}

export function getGuestTakeaways(guest?: Guest, fallbackTitles: string[] = []): string[] {
  const fromGuest = guest?.takeaways?.map((item) => item.trim()).filter(Boolean) ?? [];
  if (fromGuest.length > 0) {
    return fromGuest.slice(0, 3);
  }
  return fallbackTitles.map((item) => item.trim()).filter(Boolean).slice(0, 3);
}

function cleanTonmana(text: string): string {
  return text
    .replace(/[！!]/g, "")
    .replace(/[【】]/g, "")
    .replace(/\bDX\b/gi, "業務改善")
    .trim();
}

export function buildGuestShareCopy(
  post: Pick<MediaPost, "date" | "title" | "excerpt" | "episodeTitle">,
  guestName: string,
  shareUrl: string,
  guest?: Guest,
): string {
  const baseMessage = guest?.shareMessage?.trim()
    ? cleanTonmana(guest.shareMessage)
    : cleanTonmana(
        `FM21「いえろーかっし〜」（${post.date}放送）のアーカイブです。\n${post.episodeTitle ? post.episodeTitle.replace(/\n/g, " ") : `${guestName}さんのお話`}をまとめていただきました。`,
      );

  return `${baseMessage}\n\n${shareUrl}`;
}
