import type { ComponentProps } from "react";
import TrackedLink from "../TrackedLink";

type Props = Omit<ComponentProps<typeof TrackedLink>, "className"> & {
  variant?: "primary" | "secondary";
};

export default function Button({ variant = "primary", ...props }: Props) {
  return <TrackedLink className={`refresh-button refresh-button--${variant}`} {...props} />;
}
