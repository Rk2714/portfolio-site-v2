import { ArrowUpRight } from "lucide-react";
import { LINE_PREFILL_MESSAGES } from "../../../lib/line/config";
import LineActionLink from "./LineActionLink";

export default function ConsultationButton({
  position,
  prefillMessage = LINE_PREFILL_MESSAGES.initialConsultation,
  label = "LINEで初回相談を申し込む",
  showPrice = true,
  variant = "primary",
}: {
  position: string;
  prefillMessage?: string;
  label?: string;
  showPrice?: boolean;
  variant?: "primary" | "secondary";
}) {
  return (
    <LineActionLink
      className={`refresh-button refresh-button--${variant}`}
      prefillMessage={prefillMessage}
      eventName="contact_cta_click"
      eventParams={{ position, cta_target: "line_initial_consultation" }}
    >
      <span className="refresh-button__label">
        {label}
        {showPrice ? <span className="refresh-button__price">（60分・5,000円）</span> : null}
      </span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </LineActionLink>
  );
}
