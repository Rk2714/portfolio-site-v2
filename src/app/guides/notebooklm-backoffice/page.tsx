import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpenCheck } from "lucide-react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import ConsultationButton from "../../components/ui/ConsultationButton";
import EntrySourceBanner from "../../components/ui/EntrySourceBanner";
import LineActionLink from "../../components/ui/LineActionLink";
import NotebookLmDiagram from "../../components/ui/NotebookLmDiagram";
import { LINE_PREFILL_MESSAGES } from "../../../lib/line/config";
import { SITE_URL } from "../../../lib/site-config";
import "../../homepage-refresh.css";
import "../guides.css";

const title = "バックオフィス向け NotebookLM はじめの3つの使い方";
const description =
  "就業規則・社内マニュアルの勉強ノート帳づくり、会議録からGemini経由でGoogleドキュメント・スプレッドシート・スライドを編集する流れ、シフト検討の下準備まで。現場で反響の大きい3つの使い方を解説します。";

export const metadata: Metadata = {
  title: { absolute: `${title}｜Yazirusi 無料ガイド` },
  description,
  keywords: ["NotebookLM", "就業規則", "社内マニュアル", "会議録", "シフト", "バックオフィス"],
  alternates: { canonical: "/guides/notebooklm-backoffice" },
  openGraph: {
    title: `${title}｜Yazirusi`,
    description,
    url: "/guides/notebooklm-backoffice",
    type: "article",
    locale: "ja_JP",
    siteName: "Yazirusi",
    images: [{ url: "/images/og-yazirusi.jpg", width: 1200, height: 630, alt: title }],
  },
};

export default function NotebookLmGuidePage() {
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
              <span aria-current="page">NotebookLM 3つの使い方</span>
            </nav>
            <p className="guides-eyebrow">
              <BookOpenCheck size={14} aria-hidden="true" />
              無料ガイド 01｜NotebookLM × Googleの道具
            </p>
            <h1 id="guide-title">
              バックオフィス向け
              <br />
              NotebookLM はじめの3つの使い方
            </h1>
            <p className="guides-lead">
              「まずどの仕事から試せばいいか」で迷わないように、中小企業の総務・経理・事務や、医療・介護・福祉の裏方業務で特に反応がよかった3つの流れだけをまとめました。すべて社内でそのまま共有して使えます。
            </p>
            <div className="guides-meta-row">
              <span className="guides-meta-pill">目安 約4分</span>
              <span className="guides-meta-pill">LINE合言葉「ノート」</span>
              <span className="guides-meta-pill">売り込み・一斉配信なし</span>
            </div>
          </div>
        </section>

        <section className="guides-section guides-section--surface" aria-label="3つの実戦パターン">
          <div className="home-shell">
            <NotebookLmDiagram variant="detailed" />
            <article className="guides-pattern">
              <div className="guides-pattern__head">
                <div>
                  <p className="guides-pattern__kicker">使い方 01｜総務・新人教育・引き継ぎ</p>
                  <h3>就業規則・社内マニュアルを「勉強ノート帳」にする</h3>
                </div>
                <span className="guides-step-badge">4工程 → 2工程（手順比較例）</span>
              </div>
              <p>
                分厚い就業規則やPDFマニュアルをNotebookLMにまとめて入れると、質問した内容に対して「どのページの記載に基づく答えか」を示しながら返してくれます。要約やマインドマップ、図解メモを合わせて作れば、新人スタッフが自分で振り返れる「勉強ノート帳」になります。
              </p>
              <div className="guides-before-after">
                <div className="guides-ba-box">
                  <span className="guides-ba-box__label">これまで（4工程の例）</span>
                  <ol>
                    <li>複数のフォルダから最新マニュアルを探す</li>
                    <li>該当箇所を目視で読み直す</li>
                    <li>分からなければ先輩や管理者へ質問する</li>
                    <li>メモを個人のノートへ書き写す</li>
                  </ol>
                </div>
                <div className="guides-ba-box guides-ba-box--after">
                  <span className="guides-ba-box__label">これから（2工程の例）</span>
                  <ol>
                    <li>NotebookLMのノート帳にそのまま質問する</li>
                    <li>引用元の記載を人が目で確認して動く</li>
                  </ol>
                </div>
              </div>
              <div className="guides-prompt-box">
                <p className="guides-prompt-box__label">そのまま試せる質問の例（架空データ向け）</p>
                <ul>
                  <li>「入社1週目の新人でも分かるように、有給申請と経費精算の流れを3ステップで整理してください」</li>
                  <li>「この資料の中で、例外対応が必要なルールだけを箇条書きで抜き出してください」</li>
                  <li>「全体像を把握できるよう、項目ごとのつながりをマインドマップ構成で見せてください」</li>
                </ul>
              </div>
              <p className="guides-sample-note">
                ※ 回答の根拠（引用元）を必ず人が確認します。就業規則や労務の正式判断は社労士・管理者の確認を前提にお使いください。
              </p>
            </article>

            <article className="guides-pattern">
              <div className="guides-pattern__head">
                <div>
                  <p className="guides-pattern__kicker">使い方 02｜会議録・調査・資料づくり</p>
                  <h3>会議録・情報収集から、Gemini経由でドキュメント・表・スライドへ</h3>
                </div>
                <span className="guides-step-badge">転記なしの一本道</span>
              </div>
              <p>
                バラバラな会議メモや集めた参考資料をまずNotebookLMに集約すると、「根拠が散らからない状態」で内容を整理できます。そこへGeminiをつなぎ、下書きをGoogleドキュメント・スプレッドシート・スライドへ流して人が仕上げる流れにすると、同じ内容を打ち直す手間が減ります。
              </p>
              <div className="guides-flow-row" aria-label="会議録から資料編集までの4ステップ">
                <div className="guides-flow-node">
                  <p className="guides-flow-node__step">STEP 1</p>
                  <strong>集める</strong>
                  <p>会議録の文字起こし・関連メモ・公開資料を1つのノートに入れる</p>
                </div>
                <div className="guides-flow-node guides-flow-node--accent">
                  <p className="guides-flow-node__step">STEP 2</p>
                  <strong>整理する（NotebookLM）</strong>
                  <p>決定事項・未決事項・担当者候補を根拠付きで抜き出す</p>
                </div>
                <div className="guides-flow-node">
                  <p className="guides-flow-node__step">STEP 3</p>
                  <strong>下書きにする（Gemini）</strong>
                  <p>報告書・比較表・説明スライドの構成案へ変換する</p>
                </div>
                <div className="guides-flow-node">
                  <p className="guides-flow-node__step">STEP 4</p>
                  <strong>仕上げる（Googleの道具）</strong>
                  <p>ドキュメント・スプレッドシート・スライドで人が整えて共有</p>
                </div>
              </div>
              <div className="guides-prompt-box">
                <p className="guides-prompt-box__label">おすすめの頼み方</p>
                <ul>
                  <li>「先月の定例会議の資料をもとに、経営陣へ5分で報告できるスライド6枚の構成案を作ってください」</li>
                  <li>「未完了の宿題だけを『項目／確認したいこと／期限案』の表にまとめてください」</li>
                </ul>
              </div>
            </article>

            <article className="guides-pattern">
              <div className="guides-pattern__head">
                <div>
                  <p className="guides-pattern__kicker">使い方 03｜シフト検討・人員配置の下準備</p>
                  <h3>勤務条件・現場ルールを踏まえたシフト検討の補助に</h3>
                </div>
                <span className="guides-step-badge">最終判断は人</span>
              </div>
              <p>
                「ベテランと新人の組み合わせ」「この曜日だけ必要な配置」「連勤のルール」など、担当者の頭の中にしかない条件を文字にしてNotebookLMへ整理しておくと、シフトのたたき台を考えるときや引き継ぎ時の確認相手として役立ちます。
              </p>
              <div className="guides-before-after">
                <div className="guides-ba-box">
                  <span className="guides-ba-box__label">入れるもの（匿名・記号でOK）</span>
                  <ul>
                    <li>勤務パターン・必要人数の基本ルール</li>
                    <li>配置上の注意点（例：リーダーを1名入れる）</li>
                    <li>「スタッフA・B」など仮名にした希望条件メモ</li>
                  </ul>
                </div>
                <div className="guides-ba-box guides-ba-box--after">
                  <span className="guides-ba-box__label">出てくると助かること</span>
                  <ul>
                    <li>ルール違反や人員不足が起きやすい日の洗い出し</li>
                    <li>「なぜこの配置か」の説明メモ下書き</li>
                    <li>別の担当者が交代するときに見返す確認ノート</li>
                  </ul>
                </div>
              </div>
              <p className="guides-sample-note">
                ※ シフト作成では実名や個人の体調・私的事情を入れず、必ず仮名・記号に置き換えて使います。最終確定は管理者が行います。
              </p>
            </article>
          </div>
        </section>

        <section className="guides-section" aria-labelledby="safety-title">
          <div className="home-shell">
            <h2 className="guides-h2" id="safety-title">安全に使うための3つの約束</h2>
            <p className="guides-section__lead">
              便利だからといって最初から全部を入れる必要はありません。現場と経営者の双方が安心できるよう、次の3つから始めます。
            </p>
            <div className="guides-three-grid">
              <article className="guides-info-card">
                <span className="guides-info-card__num">約束 01</span>
                <h3>個人情報・実名を入れない</h3>
                <p>患者様・利用者様・顧客の個人情報や実名は入れません。試すときは架空データや公開済み資料、記号化した情報を使います。</p>
              </article>
              <article className="guides-info-card">
                <span className="guides-info-card__num">約束 02</span>
                <h3>根拠リンクを人が確認する</h3>
                <p>AIはときどき読み違いや抜け漏れを起こします。NotebookLMが出した引用元を必ず人が見てから、社内共有や確定作業へ進めます。</p>
              </article>
              <article className="guides-info-card">
                <span className="guides-info-card__num">約束 03</span>
                <h3>最初は1業務だけ小さく試す</h3>
                <p>全社一斉に広げるのではなく、「まずマニュアル1冊」「まず会議1回分」と小さく試して、よかったら次の業務へ広げます。</p>
              </article>
            </div>
          </div>
        </section>

        <section className="guides-section guides-section--tint">
          <div className="home-shell">
            <div className="guides-cta-box">
              <h2>「うちの場合はどの業務から試すとよさそう？」と思ったら</h2>
              <p>
                このガイドだけ持ち帰って自社で試しても大丈夫です。チームで一緒に触ってみたい場合は2名からの少人数AI・PC研修、定着まで進めたい場合は法人伴走、まずは方向性だけ整理したい場合は初回AI活用相談をご利用ください。
              </p>
              <div className="guides-cta-actions">
                <ConsultationButton
                  position="guide_notebooklm_consult"
                  prefillMessage={LINE_PREFILL_MESSAGES.concernFolder}
                />
                <LineActionLink
                  className="refresh-button refresh-button--secondary"
                  prefillMessage={LINE_PREFILL_MESSAGES.giftChecklist}
                  eventName="contact_cta_click"
                  eventParams={{ page_type: "guide_detail", position: "guide_notebooklm_next_gift", cta_target: "line_gift_checklist" }}
                >
                  次の無料ガイド「チェック」を受け取る
                  <ArrowUpRight size={16} aria-hidden="true" />
                </LineActionLink>
              </div>
              <div className="guides-related-links">
                <Link href="/guides/first-task-checklist">02「最初の1業務」チェックリストを読む →</Link>
                <Link href="/guides/policy-memo-accompaniment">03 方針メモ見本＆法人伴走ガイドを読む →</Link>
                <Link href="/training">NotebookLMも学べる少人数研修（2名から）→</Link>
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
            url: `${SITE_URL}/guides/notebooklm-backoffice`,
            author: { "@type": "Person", name: "金城竜弥" },
            publisher: { "@type": "Organization", name: "Yazirusi", url: SITE_URL },
            inLanguage: "ja-JP",
          }).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
