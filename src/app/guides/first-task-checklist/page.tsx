import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckSquare } from "lucide-react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import ConsultationButton from "../../components/ui/ConsultationButton";
import EntrySourceBanner from "../../components/ui/EntrySourceBanner";
import LineActionLink from "../../components/ui/LineActionLink";
import { LINE_PREFILL_MESSAGES } from "../../../lib/line/config";
import { SITE_URL } from "../../../lib/site-config";
import "../../homepage-refresh.css";
import "../guides.css";

const title = "バックオフィスが楽になる「最初の1業務」選びチェックリスト";
const description =
  "中小企業の総務・経理・事務から、医療・介護・福祉の裏方業務まで。AIや整理の仕組みを無理なく試せて負担が減りやすい「最初の1業務」を選ぶ5つの基準と3つの安全ライン。";

export const metadata: Metadata = {
  title: { absolute: `${title}｜Yazirusi 無料ガイド` },
  description,
  keywords: ["バックオフィス", "業務改善", "チェックリスト", "中小企業", "医療介護"],
  alternates: { canonical: "/guides/first-task-checklist" },
  openGraph: {
    title: `${title}｜Yazirusi`,
    description,
    url: "/guides/first-task-checklist",
    type: "article",
    locale: "ja_JP",
    siteName: "Yazirusi",
    images: [{ url: "/images/og-yazirusi.jpg", width: 1200, height: 630, alt: title }],
  },
};

const criteria = [
  ["毎週・毎月くり返している", "年に1回だけの特別な仕事より、週に1回・月に1回と必ず発生する業務の方が変化を実感しやすく、振り返りも簡単です。"],
  ["毎回「探す・打ち直す・まとめる」が入る", "資料を探す、同じ内容を別の表へ転記する、メモを報告書に直すなど、判断よりも手間が重い作業から始めると効果が分かりやすいです。"],
  ["間違えても人が確認してすぐ戻せる", "最初から自動送信・自動請求にする必要はありません。下書き作成や確認補助のように、最後に人が目で見て判断できる業務が安心です。"],
  ["個人情報なし（または仮名）で試せる", "最初から機密データを扱わず、公開ルール・架空データ・匿名メモだけで流れを確認できる業務を選ぶと、社内の安心感が上がります。"],
  ["1人の担当者が抱え込んでいる", "「その人が休むと止まる」業務から整えると、現場の負担も経営者の不安も同時に軽くなります。"],
] as const;

const examples = [
  ["中小企業（総務・人事）", "社内規程・手順書への質問対応", "NotebookLMで「勉強ノート帳」＋図解を作成", "低（公開・社内ルールのみ）"],
  ["中小企業（会議・営業事務）", "定例会議の議事録と報告資料づくり", "NotebookLM整理→Gemini→スライド・文書で編集", "低（実名を伏せて試行可）"],
  ["中小企業（経理・事務）", "請求書・領収書の整理と月初集計", "Google Workspace＋定型手順の整理", "中（最後に人が数値確認）"],
  ["医療・介護・福祉（訪問看護ステーション・施設）", "申し送り・会議録の要約と記録下書き", "録音＋AIで下書きを作成し、人が確認・修正", "注意（個人情報は入れない）"],
  ["医療・介護・福祉（管理者・事務長）", "シフト条件の整理・配置ルール確認", "仮名・記号ルールをNotebookLMで整理し検討補助", "低（最終確定は管理者）"],
] as const;

export default function FirstTaskChecklistPage() {
  return (
    <div className="guides-page">
      <Navigation />
      <main>
        <Suspense fallback={null}>
          <EntrySourceBanner shellClassName="home-shell" />
        </Suspense>
        <section className="guides-hero" aria-labelledby="guide-title">
          <div className="home-shell">
            <nav className="guides-breadcrumb" aria-label="パンくずリスト">
              <Link href="/">ホーム</Link>
              <span aria-hidden="true">/</span>
              <Link href="/guides">無料ガイド</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">最初の1業務チェックリスト</span>
            </nav>
            <p className="guides-eyebrow">
              <CheckSquare size={14} aria-hidden="true" />
              無料ガイド 02｜はじめ方チェックリスト
            </p>
            <h1 id="guide-title">バックオフィスが楽になる「最初の1業務」選びチェックリスト</h1>
            <p className="guides-lead">
              業務改善やAI活用がつまずきやすいのは、「最初から大きな仕組みを作ろうとすること」です。当てはまる項目が多い1業務から始めると、現場の人も経営者も納得して続けやすくなります。
            </p>
            <div className="guides-meta-row">
              <span className="guides-meta-pill">目安 約3分</span>
              <span className="guides-meta-pill">LINE合言葉「チェック」</span>
              <span className="guides-meta-pill">社内打合せでの利用OK</span>
            </div>
          </div>
        </section>

        <section className="guides-section guides-section--surface" aria-labelledby="criteria-title">
          <div className="home-shell">
            <h2 className="guides-h2" id="criteria-title">最初の1業務を選ぶ、5つのチェック項目</h2>
            <p className="guides-section__lead">
              候補の業務を2〜3個書き出して、3つ以上あてはまるものから試してみてください。
            </p>
            <ul className="guides-checklist">
              {criteria.map(([heading, body], index) => (
                <li key={heading}>
                  <span className="guides-checklist__check" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <strong>{heading}</strong>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="guides-section" aria-labelledby="examples-title">
          <div className="home-shell">
            <h2 className="guides-h2" id="examples-title">業種別：最初に選ばれやすい業務の例</h2>
            <p className="guides-section__lead">
              一般企業のバックオフィスでも、医療・介護・福祉の現場事務でも、やることは「探す・打ち直す・まとめる」の整理から始まります。
            </p>
            <div className="guides-table-wrap">
              <table className="guides-table">
                <thead>
                  <tr>
                    <th scope="col">現場の例</th>
                    <th scope="col">対象になりやすい業務</th>
                    <th scope="col">試しやすい組み合わせ</th>
                    <th scope="col">試し始めのハードル</th>
                  </tr>
                </thead>
                <tbody>
                  {examples.map(([sector, task, combo, risk]) => (
                    <tr key={`${sector}-${task}`}>
                      <td><strong>{sector}</strong></td>
                      <td>{task}</td>
                      <td>{combo}</td>
                      <td>{risk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="guides-section guides-section--surface" aria-labelledby="guardrails-title">
          <div className="home-shell">
            <h2 className="guides-h2" id="guardrails-title">試す前に決めておく、3つの安全ライン</h2>
            <p className="guides-section__lead">
              小さく試して現場が振り回されないために、開始前に次の3つだけ決めておきます。
            </p>
            <div className="guides-three-grid">
              <article className="guides-info-card">
                <span className="guides-info-card__num">ライン 01</span>
                <h3>対象は「1業務だけ」に絞る</h3>
                <p>途中で「あれもこれも」と広げず、まず1つの作業を回してから次の業務へ進みます。</p>
              </article>
              <article className="guides-info-card">
                <span className="guides-info-card__num">ライン 02</span>
                <h3>試す期間・上限時間を決める</h3>
                <p>「2週間だけ試す」「準備に2時間以上かけない」と区切ることで、完璧主義で止まるのを防ぎます。</p>
              </article>
              <article className="guides-info-card">
                <span className="guides-info-card__num">ライン 03</span>
                <h3>確認方法とやめる基準を決める</h3>
                <p>「人が最後にどこを見るか」「もし合わなければ元の手順に戻す」を先に共有しておくと、スタッフの不安が減ります。</p>
              </article>
            </div>
          </div>
        </section>

        <section className="guides-section guides-section--tint">
          <div className="home-shell">
            <div className="guides-cta-box">
              <h2>候補が2つあって迷うときは、一緒に整理できます。</h2>
              <p>
                社内の状況に合わせて「どれから試すと無理がないか」を1枚の方針メモにまとめます。まずは無料ガイド03の見本だけでも覗いてみてください。
              </p>
              <div className="guides-cta-actions">
                <ConsultationButton position="guide_checklist_consult" />
                <LineActionLink
                  className="refresh-button refresh-button--secondary"
                  prefillMessage={LINE_PREFILL_MESSAGES.giftPolicyMemo}
                  eventName="contact_cta_click"
                  eventParams={{ page_type: "guide_detail", position: "guide_checklist_next_gift", cta_target: "line_gift_policymemo" }}
                >
                  ガイド03「方針メモ」を受け取る
                  <ArrowUpRight size={16} aria-hidden="true" />
                </LineActionLink>
              </div>
              <div className="guides-related-links">
                <Link href="/guides/notebooklm-backoffice">01 NotebookLM 3つの使い方を読む →</Link>
                <Link href="/guides/policy-memo-accompaniment">03 方針メモ見本＆法人伴走ガイドを読む →</Link>
                <Link href="/guides">無料ガイド一覧へ戻る →</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            description,
            url: `${SITE_URL}/guides/first-task-checklist`,
            author: { "@type": "Person", name: "金城竜弥" },
            publisher: { "@type": "Organization", name: "Yazirusi", url: SITE_URL },
            inLanguage: "ja-JP",
          }).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
