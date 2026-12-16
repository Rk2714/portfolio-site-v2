import { ArrowUpRight } from "lucide-react";
import { siteContacts } from "../../../lib/site-data";
import Button from "./Button";

export default function ConsultationButton({ position }: { position: string }) {
  return (
    <Button
      href={siteContacts.lineOfficial}
      eventName="contact_cta_click"
      eventParams={{ page_type: "home", position, cta_target: "line_initial_consultation" }}
    >
      <span className="refresh-button__label">LINEで初回相談を申し込む<span className="refresh-button__price">（60分・5,000円）</span></span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </Button>
  );
}
