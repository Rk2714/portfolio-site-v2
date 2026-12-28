"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  extractTrackingQuery,
  getPageType,
  rememberEntrySource,
  trackEvent,
} from "../../lib/analytics";

let lastTrackedPageViewKey = "";

export default function PageViewTracker() {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const queryString = searchParams?.toString() ?? "";

  useEffect(() => {
    const params = new URLSearchParams(queryString);
    const { entrySource, pageQuery } = extractTrackingQuery(params);
    const resolvedEntrySource = rememberEntrySource(entrySource);
    const pageViewKey = pageQuery ? `${pathname}?${pageQuery}` : pathname;

    if (lastTrackedPageViewKey === pageViewKey) {
      return;
    }

    lastTrackedPageViewKey = pageViewKey;

    trackEvent("page_view", {
      page_type: getPageType(pathname),
      page_path: pathname,
      page_query: pageQuery,
      entry_source: resolvedEntrySource,
    });
  }, [pathname, queryString]);

  return null;
}
