import type { ReactNode } from "react";

export default function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return <h2 className="refresh-heading" id={id}>{children}</h2>;
}
