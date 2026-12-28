import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenCheck, CalendarClock, FileStack } from "lucide-react";
import { LINE_PREFILL_MESSAGES } from "../../../lib/line/config";
import LineActionLink from "./LineActionLink";
import SectionHeading from "./SectionHeading";

const patterns = [
  {
    number: "01",
    icon: BookOpenCheck,
    badge: "4工程 → 2工程",
    title: "就業規則・社内マニュアルを「勉強ノート帳」に",
    description:
      "バラバラなPDFや社内規定をNotebookLMに入れるだけで、新人スタッフでもすぐ振り返れる要約・図解・マインドマップに整理。根拠のある箇所へすぐ辿れます。",
    tools: "NotebookLM（資料・ルール整理）",
    scene: "総務・採用・新人オンボーディング",
  },
  {
    number: "02",
    icon: FileStack,
    badge: "転記なしの一本道",
    title: "会議録・情報収集から、資料と表の編集まで",
    description:
      "議事録や集めた資料をNotebookLMで整理し、Geminiとつないで下書きを作成。そのままGoogleドキュメント・スプレッドシート・スライドで仕上げます。",
    tools: "NotebookLM ＋ Gemini ＋ Google Workspace",
    scene: "定例会議・報告資料・社内共有",
  },
  {
    number: "03",
    icon: CalendarClock,
    badge: "考え始めの土台に",
    title: "シフト検討・現場ルール確認の下準備",
    description:
      "勤務条件や希望休のルールをノートに整理し、偏りや見落としの確認を補助します。最終判断と確定は必ず人が行う、現場に無理のない使い方です。",
    tools: "NotebookLM ＋ スプレッドシート",
    scene: "バックオフィス・シフト調整・医療介護福祉",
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
        <p className="refresh-notebooklm__eyebrow">バックオフィスで反響の大きい使い方</p>
        <SectionHeading id="notebooklm-title">
          NotebookLM × Googleの道具で、
          <span className="refresh-hero__phrase">バックオフィスを楽にする。</span>
        </SectionHeading>
        <p className="refresh-section__lead">
          経営者も現場スタッフも、どちらも楽になる仕組みを。沖縄の中小企業や医療・介護・福祉の裏方事務で、特に反応がよかった3つの実戦パターンです。
        </p>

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

        <div className="refresh-gift-strip" role="region" aria-label="無料ガイドと30秒お悩み診断">
          <div className="refresh-gift-strip__copy">
            <span className="refresh-gift-strip__tag">相談はまだ早い方へ｜無料お土産</span>
            <h3>まず無料で「NotebookLM 3つの使い方」を読む</h3>
            <p>
              公式LINEで <strong>「ノート」</strong> と送ると、図解つきガイドをすぐ受け取れます。一斉配信や売り込みはありません。
            </p>
          </div>
          <div className="refresh-gift-strip__actions">
            <LineActionLink
              className="refresh-button refresh-button--primary"
              prefillMessage={LINE_PREFILL_MESSAGES.giftNotebookLm}
              eventName="contact_cta_click"
              eventParams={{ page_type: "home", position: "home_notebooklm_gift", cta_target: "line_gift_notebooklm" }}
            >
              LINEで無料ガイドを受け取る
              <ArrowUpRight size={16} aria-hidden="true" />
            </LineActionLink>
            <LineActionLink
              className="refresh-button refresh-button--secondary"
              prefillMessage={LINE_PREFILL_MESSAGES.diagnosis}
              eventName="contact_cta_click"
              eventParams={{ page_type: "home", position: "home_notebooklm_diag", cta_target: "line_diagnosis" }}
            >
              30秒お悩み診断を試す
              <ArrowUpRight size={16} aria-hidden="true" />
            </LineActionLink>
            <Link className="refresh-gift-strip__textlink" href="/guides/notebooklm-backoffice">
              Webでそのまま読む
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
