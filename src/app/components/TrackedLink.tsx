"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { usePathname } from "next/navigation";
import type { AnalyticsEventName, AnalyticsEventParams } from "../../lib/analytics";
import { getPageType, trackEvent } from "../../lib/analytics";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventName?: AnalyticsEventName;
  eventParams?: AnalyticsEventParams;
};

export default function TrackedLink({
  eventName,
  eventParams,
  onClick,
  href,
  ...props
}: Props) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (event.defaultPrevented || !eventName) {
      return;
    }

    trackEvent(eventName, {
      ...eventParams,
      page_type: eventParams?.page_type ?? getPageType(pathname),
      destination_url: typeof href === "string" ? href : undefined,
    });
  };

  return <a {...props} href={href} onClick={handleClick} />;
}
