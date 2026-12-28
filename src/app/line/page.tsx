import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import BusinessInquiry from "../components/ui/BusinessInquiry";
import ConsultationButton from "../components/ui/ConsultationButton";
import LineActionLink from "../components/ui/LineActionLink";
import SectionHeading from "../components/ui/SectionHeading";
import StickyCta from "../components/ui/StickyCta";
import { siteContacts } from "../../lib/site-data";
import { LINE_PREFILL_MESSAGES } from "../../lib/line/config";
import { SITE_URL } from "../../lib/site-config";
import "../homepage-refresh.css";

const title = "LINEでの申し込み方";
const description =
  "初回AI活用相談（60分・5,000円）は、Yazirusiの公式LINEからお申し込みいただけます。「初回相談」と送るだけ。日程と支払い方法をご案内します。";

export const metadata: Metadata = {
  title: { absolute: `${title}｜Yazirusi` },
  description,
  keywords: ["LINE", "初回相談", "申し込み", "Yazirusi"],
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
  ["公式LINEを開く", "下のボタンからYazirusiの公式LINEを開きます。"],
  ["「初回相談」と送る", "送る言葉は「初回相談」だけ。迷う方は、LINE内の「30秒お悩み診断」から試すこともできます。"],
  ["日程と支払い方法のご案内", "ご希望の日時を伺い、日時と参加リンクをご案内します。お支払いは事前振込です。"],
  ["60分の初回相談", "オンラインでお話を伺います。訪問をご希望の場合はお申し込み時にご相談ください。"],
  ["方針メモをお渡し", "話した内容と次の一手をまとめた方針メモをお渡しします。相談だけで終わっても大丈夫です。"],
];

export default function LinePage() {
  return (
    <div className="refresh-site">
      <Navigation />
      <main className="refresh-main">
        <section id="page-hero" className="refresh-hero refresh-hero--page refresh-shell" aria-labelledby="line-title">
          <div>
            <h1 id="line-title"><span data-hero-line>LINEで「初回相談」と</span><span data-hero-line>送るだけ。</span></h1>
            <p className="refresh-hero__intro" data-hero-item>初回AI活用相談は60分・5,000円（税込）。「初回相談」と送っていただければ、日程と支払い方法をご案内します。</p>
            <div data-hero-item>
              <div className="refresh-actions">
                <ConsultationButton position="line_hero" />
              </div>
              <p className="refresh-hero__note">方針メモ付き。一斉配信・売り込みはなく、相談だけで終わっても大丈夫です。</p>
            </div>
          </div>
          <div className="refresh-word" role="note" aria-label="LINEで送る言葉">
            <p>送る言葉</p>
            <p>「初回相談」</p>
            <p>迷う方は「30秒お悩み診断」もどうぞ。</p>
          </div>
        </section>

        <section className="refresh-section refresh-tint" aria-labelledby="steps-title">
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

        <section id="contact" className="refresh-section refresh-booking" aria-labelledby="notes-title">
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
                prefillMessage={LINE_PREFILL_MESSAGES.initialConsultation}
                eventName="contact_cta_click"
                eventParams={{ position: "line_bottom", cta_target: "line_initial_consultation" }}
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
