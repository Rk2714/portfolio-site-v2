import { ArrowUpRight } from "lucide-react";
import { LINE_PREFILL_MESSAGES } from "../../../lib/line/config";
import LineActionLink from "./LineActionLink";

export default function ConsultationButton({ position }: { position: string }) {
  return (
    <LineActionLink
      className="refresh-button refresh-button--primary"
      prefillMessage={LINE_PREFILL_MESSAGES.initialConsultation}
      eventName="contact_cta_click"
      eventParams={{ position, cta_target: "line_initial_consultation" }}
    >
      <span className="refresh-button__label">LINEで初回相談を申し込む<span className="refresh-button__price">（60分・5,000円）</span></span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </LineActionLink>
  );
}
