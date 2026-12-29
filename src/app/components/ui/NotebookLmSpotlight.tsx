import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import ExecShareBar from "./ExecShareBar";
import NotebookLmDiagram from "./NotebookLmDiagram";
import SectionHeading from "./SectionHeading";

export default function NotebookLmSpotlight() {
  return (
    <section
      id="notebooklm"
      className="refresh-section refresh-tint refresh-notebooklm"
      aria-labelledby="notebooklm-title"
    >
      <div className="refresh-shell" data-reveal>
        <p className="refresh-notebooklm__eyebrow">裏方の仕組み化</p>
        <SectionHeading id="notebooklm-title">
          人を増やさず、
          <span className="refresh-hero__phrase">事業を広げる余白をつくる。</span>
        </SectionHeading>

        <NotebookLmDiagram variant="compact" />

        <ExecShareBar
          compact
          placement="home_notebooklm"
          targetGuidePath="/guides/notebooklm-backoffice"
          heading="事務局へ「見てみて」と送る"
        />

        <div className="refresh-notebooklm__foot">
          <Link className="refresh-notebooklm__guide-link" href="/guides/notebooklm-backoffice">
            3つの実例ガイド
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <p className="refresh-notebooklm__safety">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>個人情報なし・公開ルールから開始</span>
          </p>
        </div>
      </div>
    </section>
  );
}
