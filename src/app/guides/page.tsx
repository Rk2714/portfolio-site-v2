import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import EntrySourceBanner from "../components/ui/EntrySourceBanner";
import BackofficeMarginCheck from "../components/ui/BackofficeMarginCheck";
import LineActionLink from "../components/ui/LineActionLink";
import { LINE_PREFILL_MESSAGES } from "../../lib/line/config";
import { LINE_GIFTS } from "../../lib/line/gifts";
import { SITE_URL } from "../../lib/site-config";
import "../homepage-refresh.css";
import "./guides.css";

const title = "無料ガイド（バックオフィスが楽になるお土産）";
const description =
  "NotebookLMのはじめの3つの使い方、最初の1業務選びチェックリスト、社内共有できる方針メモ見本と法人伴走ガイドを無料で公開しています。売り込みや一斉配信はありません。";

export const metadata: Metadata = {
  title: { absolute: `${title}｜Yazirusi` },
  description,
  keywords: ["NotebookLM", "バックオフィス", "業務改善", "無料ガイド", "Yazirusi"],
  alternates: { canonical: "/guides" },
  openGraph: {
    title: `${title}｜Yazirusi`,
    description,
    url: "/guides",
    type: "website",
    locale: "ja_JP",
    siteName: "Yazirusi",
    images: [{ url: "/images/og-yazirusi.jpg", width: 1200, height: 630, alt: "Yazirusi 無料ガイド一覧" }],
  },
};

function prefillForGift(id: string): string {
  if (id === "notebooklm-backoffice") return LINE_PREFILL_MESSAGES.giftNotebookLm;
  if (id === "first-task-checklist") return LINE_PREFILL_MESSAGES.giftChecklist;
  if (id === "policy-memo-accompaniment") return LINE_PREFILL_MESSAGES.giftPolicyMemo;
  return LINE_PREFILL_MESSAGES.giftCatalog;
}

export default function GuidesIndexPage() {
  return (
    <div className="guides-page">
      <Navigation />
      <main>
        <Suspense fallback={null}>
          <EntrySourceBanner shellClassName="home-shell" />
        </Suspense>
        <section className="guides-hero" aria-labelledby="guides-title">
          <div className="home-shell">
            <nav className="guides-breadcrumb" aria-label="パンくずリスト">
              <Link href="/">ホーム</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">無料ガイド</span>
            </nav>
            <p className="guides-eyebrow">
              <BookOpen size={14} aria-hidden="true" />
              相談はまだ早い方へ｜無料お土産ライブラリ
            </p>
            <h1 id="guides-title">バックオフィスが楽になる、無料ガイド。</h1>
            <p className="guides-lead">
              中小企業の総務・経理・事務から、医療・介護・福祉の裏方業務まで。現場で試して反応のよかった手順とチェック項目をまとめました。Webでそのまま読むことも、公式LINEで受け取ることもできます。
            </p>
            <div className="guides-meta-row">
              <span className="guides-meta-pill">一斉配信・売り込みなし</span>
              <span className="guides-meta-pill">社内共有OK</span>
              <span className="guides-meta-pill">公式LINEで「お土産」と送信でも一覧表示</span>
            </div>
          </div>
        </section>

        <section className="guides-section guides-section--surface" aria-label="無料ガイド一覧">
          <div className="home-shell">
            <div className="guides-catalog-grid">
              {LINE_GIFTS.map((gift) => (
                <article className="guides-catalog-card" key={gift.id}>
                  <p className="guides-catalog-card__num">
                    {gift.order}｜{gift.categoryLabel}（目安 {gift.estimatedRead}）
                  </p>
                  <h2>{gift.title}</h2>
                  <p>{gift.summary}</p>
                  <ul>
                    {gift.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <span className="guides-keyword-chip">
                    LINEの合言葉：「{gift.primaryKeyword}」
                  </span>
                  <div className="guides-catalog-card__actions">
                    <Link className="refresh-button refresh-button--primary" href={gift.guidePath}>
                      Webでそのまま読む
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <LineActionLink
                      className="refresh-button refresh-button--secondary"
                      prefillMessage={prefillForGift(gift.id)}
                      eventName="contact_cta_click"
                      eventParams={{ page_type: "guides", position: `guides_card_${gift.id}`, cta_target: "line_gift" }}
                    >
                      LINEで受け取る（「{gift.primaryKeyword}」）
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </LineActionLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="yohaku-check" className="guides-section guides-section--tint" aria-labelledby="guides-check-title">
          <div className="home-shell">
            <h2 className="guides-h2" id="guides-check-title">うちの事業所はどれから始める？（30秒診断）</h2>
            <p className="guides-section__lead">
              成長のブレーキ・事業所の規模・進め方の希望を3つ選ぶと、最初に着手すべき1テーマと合う無料ガイドがすぐわかります。
            </p>
            <BackofficeMarginCheck placement="guides" />
          </div>
        </section>

        <section className="guides-section">
          <div className="home-shell">
            <div className="guides-cta-box">
              <h2>自分の職場なら何から始めるとよさそうか、30秒で確認できます。</h2>
              <p>
                公式LINEの「30秒お悩み診断」や、無料お土産の受け取りだけで終わっても大丈夫です。必要なときにだけ、少人数AI・PC研修や法人伴走をご検討ください。
              </p>
              <div className="guides-cta-actions">
                <LineActionLink
                  className="refresh-button refresh-button--primary"
                  prefillMessage={LINE_PREFILL_MESSAGES.giftCatalog}
                  eventName="contact_cta_click"
                  eventParams={{ page_type: "guides", position: "guides_bottom_catalog", cta_target: "line_gift_catalog" }}
                >
                  LINEでお土産一覧を開く
                  <ArrowUpRight size={16} aria-hidden="true" />
                </LineActionLink>
                <LineActionLink
                  className="refresh-button refresh-button--secondary"
                  prefillMessage={LINE_PREFILL_MESSAGES.diagnosis}
                  eventName="contact_cta_click"
                  eventParams={{ page_type: "guides", position: "guides_bottom_diag", cta_target: "line_diagnosis" }}
                >
                  30秒お悩み診断を試す
                  <ArrowUpRight size={16} aria-hidden="true" />
                </LineActionLink>
              </div>
              <div className="guides-related-links">
                <Link href="/line">LINEでの受け取り方を見る →</Link>
                <Link href="/training">AI・PC研修（2名から）を見る →</Link>
                <Link href="/pricing">料金・法人伴走を見る →</Link>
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
            "@type": "CollectionPage",
            name: title,
            description,
            url: `${SITE_URL}/guides`,
            inLanguage: "ja-JP",
          }).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
