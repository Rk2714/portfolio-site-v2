import Link from "next/link";
import { ArrowRight, BookOpenCheck, CalendarClock, FileStack } from "lucide-react";
import ConsultationButton from "./ConsultationButton";
import ExecShareBar from "./ExecShareBar";
import NotebookLmDiagram from "./NotebookLmDiagram";
import SectionHeading from "./SectionHeading";

const patterns = [
  {
    number: "01",
    icon: BookOpenCheck,
    badge: "属人化を解消・4→2工程例",
    title: "休んでも辞めても止まらない「社内ナレッジ」へ",
    description:
      "就業規則や手順書をNotebookLMへ集約。新人が自分で調べられる勉強ノート帳になり、教育と聞き直しの管理負担を圧縮します。",
    tools: "NotebookLM（資料・ルール整理）",
    scene: "総務・採用・新人オンボーディング",
  },
  {
    number: "02",
    icon: FileStack,
    badge: "転記ゼロで報告が速く",
    title: "会議・調査から報告資料・表まで一本化",
    description:
      "議事録や資料をNotebookLMとGeminiで整理し、そのままGoogleの文書・表・スライドへ。本業と経営判断に時間を戻します。",
    tools: "NotebookLM ＋ Gemini ＋ Google Workspace",
    scene: "定例会議・経営報告・社内共有",
  },
  {
    number: "03",
    icon: CalendarClock,
    badge: "管理職の負担を仕組み化",
    title: "シフト検討・現場ルールを引き継げる形に",
    description:
      "責任者の頭の中にある配置条件を仮名で言語化。偏りや見落としを先に確認し、最終確定は人が行う安全な運用です。",
    tools: "NotebookLM ＋ スプレッドシート",
    scene: "シフト調整・医療介護福祉・複数チーム",
  },
] as const;

export default function NotebookLmSpotlight() {
  return (
    <section
      id="notebooklm"
      className="refresh-section refresh-tint refresh-notebooklm"
      aria-labelledby="notebooklm-title"
    >
      <div className="refresh-shell" data-reveal>
        <p className="refresh-notebooklm__eyebrow">経営者・院長・施設長の方へ｜人を増やさず拡大する裏方設計</p>
        <SectionHeading id="notebooklm-title">
          裏方の詰まりをほどき、
          <span className="refresh-hero__phrase">事業を伸ばす余白をつくる。</span>
        </SectionHeading>
        <p className="refresh-section__lead">
          高額な専用システムは入れません。今あるGoogleの道具とNotebookLMで、属人化・資料作成・シフト調整の3つから小さく仕組み化します。
        </p>

        <NotebookLmDiagram variant="compact" />

        <div className="refresh-notebooklm__grid">
          {patterns.map(({ number, icon: Icon, badge, title, description, tools, scene }) => (
            <article className="refresh-notebooklm__card" key={number}>
              <div className="refresh-notebooklm__card-head">
                <span className="refresh-notebooklm__num">
                  <Icon size={16} aria-hidden="true" />
                  型 {number}
                </span>
                <span className="refresh-notebooklm__badge">{badge}</span>
              </div>
              <h3>{title}</h3>
              <p className="refresh-notebooklm__desc">{description}</p>
              <dl className="refresh-notebooklm__meta">
                <div>
                  <dt>組み合わせ</dt>
                  <dd>{tools}</dd>
                </div>
                <div>
                  <dt>向いている場面</dt>
                  <dd>{scene}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <p className="refresh-section__note">
          ※工程数は一般的な手順との比較例です。実名や患者様・利用者様などの個人情報は入れず、架空データや共有可能な社内資料から小さく試します。
        </p>

        <div className="refresh-gift-strip refresh-gift-strip--exec" role="region" aria-label="初回相談と事務局向けガイド案内">
          <div className="refresh-gift-strip__copy">
            <span className="refresh-gift-strip__tag">次の一手を選ぶ</span>
            <h3>「一回話を聞いてみようかな」または「まず事務局に確認させたい」方へ</h3>
            <p>
              まずは60分の初回相談（5,000円・方針メモ付）で1業務を整理するか、下のボタンから事務局・現場担当者へそのまま無料ガイドを共有できます。
            </p>
          </div>
          <div className="refresh-gift-strip__actions">
            <ConsultationButton position="home_notebooklm_consult" />
            <Link className="refresh-gift-strip__textlink" href="/guides/notebooklm-backoffice">
              事務局向けガイドをWebで見る
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ExecShareBar
          placement="home_notebooklm"
          targetGuidePath="/guides/notebooklm-backoffice"
        />
      </div>
    </section>
  );
}
