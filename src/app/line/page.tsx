import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import BusinessInquiry from "../components/ui/BusinessInquiry";
import ConsultationButton from "../components/ui/ConsultationButton";
import EntrySourceBanner from "../components/ui/EntrySourceBanner";
import LineActionLink from "../components/ui/LineActionLink";
import SectionHeading from "../components/ui/SectionHeading";
import StickyCta from "../components/ui/StickyCta";
import { siteContacts } from "../../lib/site-data";
import { LINE_PREFILL_MESSAGES } from "../../lib/line/config";
import { LINE_GIFTS } from "../../lib/line/gifts";
import { SITE_URL } from "../../lib/site-config";
import "../homepage-refresh.css";

const title = "公式LINEでできること（無料ガイド・申し込み方）";
const description =
  "Yazirusiの公式LINEでは、バックオフィスが楽になる無料ガイド（NotebookLMなど）や30秒お悩み診断、初回AI活用相談（60分・5,000円）を気軽に使えます。一斉配信や売り込みはありません。";

export const metadata: Metadata = {
  title: { absolute: `${title}｜Yazirusi` },
  description,
  keywords: ["LINE", "NotebookLM", "無料ガイド", "初回相談", "申し込み", "Yazirusi"],
  alternates: { canonical: "/line" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${title}｜Yazirusi`,
    description,
    url: "/line",
    type: "website",
    locale: "ja_JP",
    siteName: "Yazirusi",
    images: [{ url: "/images/og-yazirusi.jpg", width: 1200, height: 630, alt: "Yazirusi代表 金城竜弥" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title}｜Yazirusi`,
    description,
    images: ["/images/og-yazirusi.jpg"],
  },
};

const steps = [
  ["公式LINEを開く", "下のボタンからYazirusiの公式LINEを開きます。名刺交換後の方や、まず見たいだけの方もどうぞ。"],
  ["合言葉を送るか、診断を試す", "無料ガイドなら「ノート」「チェック」「方針メモ」「お土産」、相談なら「初回相談」と送るだけ。迷う方は「30秒お悩み診断」も使えます。"],
  ["日程と支払い方法のご案内（相談時のみ）", "相談をご希望のときだけ、ご希望の日時を伺い、日時と参加リンクをご案内します。お支払いは事前振込です。"],
  ["60分の初回相談", "オンラインでお話を伺います。訪問をご希望の場合はお申し込み時にご相談ください。"],
  ["方針メモをお渡し", "話した内容と次の一手をまとめた方針メモをお渡しします。相談だけで終わっても大丈夫です。"],
];

function giftPrefill(id: string): string {
  if (id === "notebooklm-backoffice") return LINE_PREFILL_MESSAGES.giftNotebookLm;
  if (id === "first-task-checklist") return LINE_PREFILL_MESSAGES.giftChecklist;
  if (id === "policy-memo-accompaniment") return LINE_PREFILL_MESSAGES.giftPolicyMemo;
  return LINE_PREFILL_MESSAGES.giftCatalog;
}

export default function LinePage() {
  return (
    <div className="refresh-site">
      <Navigation />
      <main className="refresh-main">
        <Suspense fallback={null}>
          <EntrySourceBanner />
        </Suspense>
        <section id="page-hero" className="refresh-hero refresh-hero--page refresh-shell" aria-labelledby="line-title">
          <div>
            <h1 id="line-title"><span data-hero-line>まずは無料ガイドから。</span><span data-hero-line>相談は必要なときだけ。</span></h1>
            <p className="refresh-hero__intro" data-hero-item>バックオフィスが楽になるNotebookLMなどの無料ガイド、30秒お悩み診断、初回AI活用相談（60分・5,000円）を公式LINEから使えます。</p>
            <div data-hero-item>
              <div className="refresh-actions">
                <LineActionLink
                  className="refresh-button refresh-button--primary"
                  prefillMessage={LINE_PREFILL_MESSAGES.giftCatalog}
                  eventName="contact_cta_click"
                  eventParams={{ position: "line_hero_gift", cta_target: "line_gift_catalog" }}
                >
                  無料ガイド一覧をLINEで見る<ArrowUpRight size={17} aria-hidden="true" />
                </LineActionLink>
                <ConsultationButton position="line_hero" variant="secondary" />
              </div>
              <p className="refresh-hero__note">方針メモ付き。一斉配信・売り込みはなく、相談だけで終わっても大丈夫です。</p>
            </div>
          </div>
          <div className="refresh-word" role="note" aria-label="LINEで送る言葉">
            <p>送る合言葉</p>
            <p>「お土産」「ノート」</p>
            <p>相談は「初回相談」、迷う方は「30秒お悩み診断」もどうぞ。</p>
          </div>
        </section>

        <section className="refresh-section refresh-tint" aria-labelledby="gifts-title">
          <div className="refresh-shell" data-reveal>
            <SectionHeading id="gifts-title">LINEで受け取れる無料ガイド（お土産）</SectionHeading>
            <p className="refresh-section__lead">相談はまだ早い方も、合言葉を送るだけで図解つきガイドを受け取れます。Webでそのまま開くこともできます。</p>
            <div className="refresh-line-gifts">
              {LINE_GIFTS.map((gift) => (
                <article className="refresh-line-gifts__card" key={gift.id}>
                  <p className="refresh-line-gifts__eyebrow">{gift.order}｜{gift.categoryLabel}</p>
                  <h3>{gift.shortLabel}</h3>
                  <p className="refresh-line-gifts__desc">{gift.summary}</p>
                  <p className="refresh-line-gifts__keyword">合言葉：「{gift.primaryKeyword}」</p>
                  <div className="refresh-line-gifts__actions">
                    <LineActionLink
                      className="refresh-button refresh-button--primary"
                      prefillMessage={giftPrefill(gift.id)}
                      eventName="contact_cta_click"
                      eventParams={{ position: `line_gift_${gift.id}`, cta_target: "line_gift" }}
                    >
                      LINEで受け取る<ArrowUpRight size={16} aria-hidden="true" />
                    </LineActionLink>
                    <Link className="refresh-switcher__guide-link" href={gift.guidePath}>
                      Webでそのまま読む →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <p className="refresh-section__note">全体の一覧や中身は<Link href="/guides">無料ガイド一覧のページ</Link>からもご覧いただけます。</p>
          </div>
        </section>

        <section className="refresh-section" aria-labelledby="steps-title">
          <div className="refresh-shell" data-reveal>
            <SectionHeading id="steps-title">登録後の流れ</SectionHeading>
            <ol className="refresh-step-list">
              {steps.map(([heading, copy], i) => (
                <li className="refresh-step-list__item" key={heading}>
                  <span className="refresh-step">STEP {i + 1}</span>
                  <div>
                    <h3>{heading}</h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="refresh-section__note">初回相談の内容や60分の流れは<Link href="/consultation">初回AI活用相談のページ</Link>をご覧ください。</p>
          </div>
        </section>

        <section id="contact" className="refresh-section refresh-tint refresh-booking" aria-labelledby="notes-title">
          <div className="refresh-shell" data-reveal>
            <SectionHeading id="notes-title">送る前に</SectionHeading>
            <div className="refresh-note-grid refresh-note-grid--three">
              <article>
                <h3>一斉配信や売り込みはありません</h3>
                <p>登録しても毎日の自動配信や営業メッセージは届きません。必要なときにだけご連絡いただけます。相談だけで終わっても大丈夫です。</p>
              </article>
              <article>
                <h3>個人情報は送らないでください</h3>
                <p>患者・利用者などの個人情報はLINEに記載しないでください。業務で扱う必要がある場合は、契約・アクセス権限・保存場所を先に確認してから進めます。</p>
              </article>
              <article>
                <h3>LINEが使えない方へ</h3>
                <p>メールでもご相談いただけます。<a href={`mailto:${siteContacts.email}`}>{siteContacts.email}</a> へ、事業所名と相談内容をお送りください。法人の方は、下のフォームからもお申し込みいただけます。</p>
              </article>
            </div>
            <div className="refresh-booking__actions">
              <LineActionLink
                className="refresh-button refresh-button--primary"
                prefillMessage={LINE_PREFILL_MESSAGES.giftCatalog}
                eventName="contact_cta_click"
                eventParams={{ position: "line_bottom", cta_target: "line_gift_catalog" }}
              >
                公式LINEを開く<ArrowUpRight size={17} aria-hidden="true" />
              </LineActionLink>
              <BusinessInquiry />
            </div>
            <p className="refresh-section__note">所在地は{siteContacts.location}。オンラインでの相談は全国対応です。お支払いは事前振込です。法人は請求書払い（銀行振込）・Stripe決済に対応します。</p>
          </div>
        </section>
      </main>
      <Footer />
      <StickyCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}/line`,
            name: title,
            description,
            url: `${SITE_URL}/line`,
            inLanguage: "ja-JP",
            isPartOf: { "@id": `${SITE_URL}/#website` },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "LINEでの申し込み方", item: `${SITE_URL}/line` },
            ],
          },
        ],
      }).replace(/</g, "\\u003c") }} />
    </div>
  );
}
