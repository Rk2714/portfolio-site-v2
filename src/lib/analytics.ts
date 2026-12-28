import { track as trackVercelEvent } from "@vercel/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | "page_view"
  | "media_card_click"
  | "share_click"
  | "guest_link_click"
  | "contact_cta_click"
  | "filter_change"
  | "transcript_open"
  | "concern_tab_click"
  | "inquiry_form_open"
  | "inquiry_form_submit"
  | "memo_sample_open"
  | "engagement_time"
  | "scroll_depth"
  | "cheer_click"
  | "video_chapter_play"
  | "yohaku_check_step"
  | "yohaku_check_complete";

export type AnalyticsPageType =
  | "home"
  | "pricing"
  | "consultation"
  | "line"
  | "guides"
  | "guide_detail"
  | "training"
  | "radio"
  | "media_list"
  | "media_post"
  | "other";

type AnalyticsValue = string | number | boolean | null | undefined;

export type AnalyticsEventParams = {
  page_type?: AnalyticsPageType;
  page_path?: string;
  page_query?: string;
  entry_source?: string;
  post_id?: string;
  post_title?: string;
  category?: string;
  position?: string;
  share_type?: string;
  cta_target?: string;
  guest_name?: string;
  link_label?: string;
  transcript_state?: string;
  destination_url?: string;
};

const ENTRY_SOURCE_STORAGE_KEY = "yazirusi_entry_source";
const ALLOWED_QUERY_KEYS = [
  "from",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "ref",
] as const;
const ENTRY_SOURCE_PATTERN = /^[a-z0-9_-]{1,32}$/;

export function sanitizeEntrySource(raw: string | null | undefined): string | undefined {
  if (!raw) {
    return undefined;
  }
  const normalized = raw.trim().toLowerCase();
  return ENTRY_SOURCE_PATTERN.test(normalized) ? normalized : undefined;
}

export function extractTrackingQuery(
  searchParams: Pick<URLSearchParams, "get">,
): { entrySource?: string; pageQuery?: string } {
  const from = sanitizeEntrySource(searchParams.get("from"));
  const utmSource = sanitizeEntrySource(searchParams.get("utm_source"));
  const entrySource = from ?? utmSource;

  const cleanParams = new URLSearchParams();
  for (const key of ALLOWED_QUERY_KEYS) {
    const val = sanitizeEntrySource(searchParams.get(key));
    if (val) {
      cleanParams.set(key, val);
    }
  }
  const queryString = cleanParams.toString();

  return {
    entrySource,
    pageQuery: queryString || undefined,
  };
}

export function getStoredEntrySource(): string | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }
  try {
    return sanitizeEntrySource(window.sessionStorage.getItem(ENTRY_SOURCE_STORAGE_KEY));
  } catch {
    return undefined;
  }
}

export function rememberEntrySource(source: string | undefined): string | undefined {
  if (typeof window === "undefined") {
    return source;
  }
  if (source) {
    try {
      window.sessionStorage.setItem(ENTRY_SOURCE_STORAGE_KEY, source);
    } catch {
      // Ignore storage access errors in private browsing or restricted WebViews.
    }
    return source;
  }
  return getStoredEntrySource();
}

function sanitizeParams(params: AnalyticsEventParams): Record<string, AnalyticsValue> {
  return Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined));
}

export function getPageType(pathname: string): AnalyticsPageType {
  if (pathname === "/") {
    return "home";
  }

  if (pathname === "/media") {
    return "media_list";
  }

  if (pathname === "/radio") {
    return "radio";
  }

  if (pathname === "/pricing") {
    return "pricing";
  }

  if (pathname === "/consultation") {
    return "consultation";
  }

  if (pathname === "/line") {
    return "line";
  }

  if (pathname === "/training") {
    return "training";
  }

  if (pathname === "/guides") {
    return "guides";
  }

  if (pathname.startsWith("/guides/")) {
    return "guide_detail";
  }

  if (pathname.startsWith("/media/")) {
    return "media_post";
  }

  return "other";
}

export function trackEvent(name: AnalyticsEventName, params: AnalyticsEventParams = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const entrySource = params.entry_source ?? getStoredEntrySource();
  const payload = sanitizeParams({
    ...params,
    entry_source: entrySource,
  });

  if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  }

  trackVercelEvent(name, payload);
}
