"use client";

import { useSyncExternalStore, type ComponentProps } from "react";
import { buildLineOaMessageUrl, isMobileLineUserAgent } from "../../../lib/line/config";
import TrackedLink from "../TrackedLink";

const subscribeToDevice = () => () => {};
const serverMobileSnapshot = () => false;

type Props = Omit<ComponentProps<typeof TrackedLink>, "href"> & {
  prefillMessage: string;
};

export default function LineActionLink({
  prefillMessage,
  target = "_blank",
  rel = "noopener noreferrer",
  ...props
}: Props) {
  const isMobile = useSyncExternalStore(
    subscribeToDevice,
    isMobileLineUserAgent,
    serverMobileSnapshot,
  );
  const href = buildLineOaMessageUrl(prefillMessage, isMobile);

  return <TrackedLink href={href} target={target} rel={rel} {...props} />;
}
