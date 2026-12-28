import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import BusinessInquiry from "../../components/ui/BusinessInquiry";
import EntrySourceBanner from "../../components/ui/EntrySourceBanner";
import LineActionLink from "../../components/ui/LineActionLink";
import PolicyMemoSample from "../../components/ui/PolicyMemoSample";
import { LINE_PREFILL_MESSAGES } from "../../../lib/line/config";
import { SITE_URL } from "../../../lib/site-config";
import "../../homepage-refresh.css";
import "../guides.css";

const title = "社内共有にも使える 初回方針メモ見本と法人伴走ガイド";
const description =
  "社長・管理者への社内共有にもそのまま使える「初回方針メモ」の見本と、無料ガイドから少人数研修・法人伴走（月2万5千円〜10万円・税抜）へ無理なく進む階段をまとめました。";

export const metadata: Metadata = {
  title: { absolute: `${title}｜Yazirusi 無料ガイド` },
  description,
  keywords: ["方針メモ", "法人伴走", "稟議", "社内共有", "Yazirusi"],
  alternates: { canonical: "/guides/policy-memo-accompaniment" },
  openGraph: {
    title: `${title}｜Yazirusi`,
    description,
    url: "/guides/policy-memo-accompaniment",
    type: "article",
    locale: "ja_JP",
    siteName: "Yazirusi",
    images: [{ url: "/images/og-yazirusi.jpg", width: 1200, height: 630, alt: title }],
  },
};

export default function PolicyMemoGuidePage() {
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
              <span aria-current="page">方針メモ見本と法人伴走ガイド</span>
            </nav>
            <p className="guides-eyebrow">
              <FileText size={14} aria-hidden="true" />
              無料ガイド 03｜社内共有・進め方
            </p>
            <h1 id="guide-title">社内共有にも使える 初回方針メモ見本と法人伴走ガイド</h1>
            <p className="guides-lead">
              「上司や社長に説明したいけれど、何から相談するか言葉にできない」というときに、そのまま共有いただける見本と、無理のない進め方・料金の選び方をまとめました。
            </p>
            <div className="guides-meta-row">
              <span className="guides-meta-pill">目安 約3分</span>
              <span className="guides-meta-pill">LINE合言葉「方針メモ」</span>
              <span className="guides-meta-pill">まず1か月から相談可</span>
            </div>
          </div>
        </section>

        <section className="guides-section guides-section--surface" aria-labelledby="memo-title">
          <div className="home-shell">
            <h2 className="guides-h2" id="memo-title">初回AI活用相談でお渡しする「方針メモ」の見本</h2>
            <p className="guides-section__lead">
              60分の相談内容と「次の一手」「今はやらなくていいこと」を1枚に整理してお渡しします。このメモだけで社内で進めていただいても大丈夫です。
            </p>
            <PolicyMemoSample />
          </div>
        </section>

        <section className="guides-section" aria-labelledby="staircase-title">
          <div className="home-shell">
            <h2 className="guides-h2" id="staircase-title">1段ずつ進める、Yazirusiの支援ステップ</h2>
            <p className="guides-section__lead">
              いきなり大きな契約はおすすめしていません。今の段階に合わせて、必要な一段だけを選べます。
            </p>
            <div className="guides-staircase">
              <article className="guides-stair">
                <span className="guides-stair__step">STEP 1｜まず試す</span>
                <strong>無料ガイド・30秒診断</strong>
                <p className="guides-stair__price">0円</p>
                <p>NotebookLMの使い方やチェックリストで、自社の候補を1つ見つけます。</p>
              </article>
              <article className="guides-stair">
                <span className="guides-stair__step">STEP 2｜方向を決める</span>
                <strong>初回AI活用相談</strong>
                <p className="guides-stair__price">60分・5,000円（税込）</p>
                <p>1つの困りごとを整理し、方針メモを1枚まとめて持ち帰れます。</p>
              </article>
              <article className="guides-stair">
                <span className="guides-stair__step">STEP 3｜みんなで触る</span>
                <strong>少人数AI・PC研修</strong>
                <p className="guides-stair__price">90分 27,500円／120分 44,000円（税込・2〜5名同額）</p>
                <p>実際の仕事に近い例で、スタッフと一緒に操作と確認手順を体験します。</p>
              </article>
              <article className="guides-stair guides-stair--featured">
                <span className="guides-stair__step">STEP 4｜定着させる</span>
                <strong>法人伴走</strong>
                <p className="guides-stair__price">月2万5千円〜10万円（税抜）</p>
                <p>現場訪問またはオンラインで、毎月の改善と定着を一緒に回します。まず1か月から。</p>
              </article>
            </div>

            <div className="guides-table-wrap" style={{ marginTop: 24 }}>
              <table className="guides-table">
                <thead>
                  <tr>
                    <th scope="col">法人伴走のペース</th>
                    <th scope="col">料金（税抜／税込）</th>
                    <th scope="col">向いている状況の例</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>月1回（2時間）</strong></td>
                    <td>月2万5千円（税抜）／税込27,500円</td>
                    <td>まずは小さな改善を月1件ずつ、社内で無理なく試してみたい</td>
                  </tr>
                  <tr>
                    <td><strong>2週に1回（月2回）</strong></td>
                    <td>月5万円（税抜）／税込55,000円</td>
                    <td>バックオフィスと現場の調整を進めながら、隔週で振り返りたい</td>
                  </tr>
                  <tr>
                    <td><strong>週1回2時間×月4回（基本）</strong></td>
                    <td>月10万円（税抜）／税込110,000円</td>
                    <td>記録・集計・マニュアル整備をチーム全体でしっかり定着させたい</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="guides-sample-note">
              ※ 訪問・オンライン枠内で完結する作業は月額に含みます。枠外での個別開発や持ち帰り作業が必要な場合は、着手前に別途お見積りします。月末レポート・LINE相談付き。
            </p>
          </div>
        </section>

        <section className="guides-section guides-section--surface" aria-labelledby="faq-title">
          <div className="home-shell">
            <h2 className="guides-h2" id="faq-title">社内共有・稟議でよくあるご質問</h2>
            <div className="guides-faq">
              <details>
                <summary>まずは1か月だけ試して、合わなければ終わりにできますか？</summary>
                <p>はい。法人伴走はまず1か月からご相談いただけます。現場に合うかどうかを確認したうえで、継続されるかを決めていただけます。</p>
              </details>
              <details>
                <summary>請求書払い・見積書の発行に対応していますか？</summary>
                <p>はい。法人の方向けに見積書発行・請求書払い（銀行振込）・Stripe決済に対応しています。</p>
              </details>
              <details>
                <summary>患者様・利用者様・顧客の個人情報は扱いますか？</summary>
                <p>原則として、テストや研修・相談では実名や個人情報を扱わず、架空データや記号化した資料を使用します。業務で扱う必要がある場合は、契約・権限・保存場所を事前に確認してから進めます。</p>
              </details>
              <details>
                <summary>単発の少人数研修だけお願いすることもできますか？</summary>
                <p>はい。2名から5名まで同一料金の単発研修（90分／120分）だけでもお受けしています。必要に応じてその後に法人伴走へ進まれる形でも大丈夫です。</p>
              </details>
            </div>
          </div>
        </section>

        <section className="guides-section guides-section--tint">
          <div className="home-shell">
            <div className="guides-cta-box">
              <h2>社内での検討用に、気になる点だけ先にお聞かせください。</h2>
              <p>
                LINEでも、法人向けフォーム（メール）でもご相談いただけます。見積書や進め方の確認だけでも大丈夫です。
              </p>
              <div className="guides-cta-actions">
                <LineActionLink
                  className="refresh-button refresh-button--primary"
                  prefillMessage={LINE_PREFILL_MESSAGES.businessAccompaniment}
                  eventName="contact_cta_click"
                  eventParams={{ page_type: "guide_detail", position: "guide_policymemo_business", cta_target: "line_business_accompaniment" }}
                >
                  法人伴走についてLINEで相談
                  <ArrowUpRight size={16} aria-hidden="true" />
                </LineActionLink>
                <BusinessInquiry />
              </div>
              <div className="guides-related-links">
                <Link href="/pricing">料金・支援内容の全体を見る →</Link>
                <Link href="/guides/notebooklm-backoffice">01 NotebookLM 3つの使い方を読む →</Link>
                <Link href="/guides/first-task-checklist">02「最初の1業務」チェックリストを読む →</Link>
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
            url: `${SITE_URL}/guides/policy-memo-accompaniment`,
            author: { "@type": "Person", name: "金城竜弥" },
            publisher: { "@type": "Organization", name: "Yazirusi", url: SITE_URL },
            inLanguage: "ja-JP",
          }).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
