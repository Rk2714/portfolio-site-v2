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
      LINEで初回相談を申し込む<span style={{ whiteSpace: "nowrap" }}>（60分・5,000円）</span><ArrowUpRight size={17} aria-hidden="true" />
    </Button>
  );
}
