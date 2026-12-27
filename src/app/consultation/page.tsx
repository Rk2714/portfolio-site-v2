import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import BusinessInquiry from "../components/ui/BusinessInquiry";
import Button from "../components/ui/Button";
import ConsultationButton from "../components/ui/ConsultationButton";
import FaqRow from "../components/ui/FaqRow";
import PolicyMemoSample from "../components/ui/PolicyMemoSample";
import PriceCard from "../components/ui/PriceCard";
import SectionHeading from "../components/ui/SectionHeading";
import StickyCta from "../components/ui/StickyCta";
import { siteContacts } from "../../lib/site-data";
import { SITE_URL } from "../../lib/site-config";
import "../homepage-refresh.css";

const title = "初回AI活用相談（60分・5,000円）";
const description =
  "現場は頑張っているのに事務が追いつかない。そんな現場の事務を、記録・請求・集計から一つ選んで60分で整理します。ヒアリング10分・事例を交えた対話30分・振り返り10分・次の提案10分、方針メモ付き。相談だけで終わっても大丈夫です。";

export const metadata: Metadata = {
  title: { absolute: `${title}｜Yazirusi` },
  description,
  keywords: ["初回相談", "AI活用相談", "沖縄", "業務改善", "Yazirusi"],
  alternates: { canonical: "/consultation" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${title}｜Yazirusi`,
    description,
    url: "/consultation",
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

const timings = [
  ["ヒアリング", "10分", "普段の仕事で気になっていることをお聞かせください。"],
  ["事例を交えた対話", "30分", "似た現場の事例を交えながら、どこに手間がかかっているかを一緒に見ます。"],
  ["振り返り", "10分", "話した内容を整理し、伝わりにくい所がないか確かめます。"],
  ["次の提案", "10分", "次の一手を方針メモにまとめます。追加支援が必要な方には個別にご提案します。"],
];

const bookingSteps = [
  ["LINEまたは法人フォーム", "「初回相談」と送信"],
  ["60分の初回相談", "オンラインまたは訪問"],
  ["方針メモをお渡し", "相談のみで終了も可"],
];

const questions = [
  ["相談だけで終わってもいいですか？", "はい。初回相談だけで終了できます。方針メモを持ち帰って、事業所内でご検討いただけます。"],
  ["無料相談はありますか？", "通常はありません。初回AI活用相談は60分5,000円（税込）です。講義やキャンペーンなどの特別オファーがあるときに限り、その都度ご案内します。"],
  ["個人情報はどのように取り扱いますか？", "原則として個人情報は扱いません。業務で扱う必要がある場合は、契約・アクセス権限・保存場所を先に確認してから進めます。"],
];

export default function ConsultationPage() {
  return (
    <div className="refresh-site">
      <Navigation />
      <main className="refresh-main">
        <section id="page-hero" className="refresh-hero refresh-hero--page refresh-shell" aria-labelledby="consultation-title">
          <div>
            <h1 id="consultation-title">
              <span data-hero-line><span className="refresh-hero__phrase">60分で、</span></span>
              <span data-hero-line><span className="refresh-hero__phrase">次の一手を</span><span className="refresh-hero__phrase">一枚に。</span></span>
            </h1>
            <p className="refresh-hero__intro" data-hero-item>記録・請求・集計から一つ選んで、60分で整理します。方針メモ付きで、相談だけで終わっても大丈夫です。</p>
            <div data-hero-item>
              <div className="refresh-actions">
                <ConsultationButton position="consultation_hero" />
                <Button href="#memo-sample" variant="secondary">方針メモの見本を見る<ArrowDown size={16} aria-hidden="true" /></Button>
              </div>
            </div>
          </div>
          <div>
            <PriceCard title="初回AI活用相談" price="5,000円" terms="60分／税込">
              <p>困りごとを一つ選び、改善の方向と次の一手を方針メモにまとめます。</p>
              <p>お支払いは事前振込です。法人は請求書払い（銀行振込）・Stripe決済に対応します。</p>
            </PriceCard>
          </div>
        </section>

        <section className="refresh-section refresh-tint" aria-labelledby="flow-title">
          <div className="refresh-shell" data-reveal>
            <SectionHeading id="flow-title">60分の流れ</SectionHeading>
            <ol className="refresh-timings-strip">
              {timings.map(([heading, minutes, copy]) => (
                <li className="refresh-timings-strip__item" key={heading}>
                  <p className="refresh-timing">{minutes}</p>
                  <h3>{heading}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
            <p className="refresh-section__note">相談のあと、話した内容と次の一手をまとめた方針メモをお渡しします。</p>
          </div>
        </section>

        <section id="memo-sample" className="refresh-section" aria-labelledby="memo-sample-title">
          <div className="refresh-shell" data-reveal>
            <SectionHeading id="memo-sample-title"><span className="refresh-hero__phrase">お渡しする</span><span className="refresh-hero__phrase">「方針メモ」の見本</span></SectionHeading>
            <p className="refresh-section__lead">相談の最後に、話した内容と次の一手を1枚にまとめてお渡しします。</p>
            <PolicyMemoSample />
          </div>
        </section>

        <section id="contact" className="refresh-section refresh-tint refresh-booking" aria-labelledby="booking-title">
          <div className="refresh-shell" data-reveal>
            <SectionHeading id="booking-title">申し込みの流れ</SectionHeading>
            <ol className="refresh-booking-steps">
              {bookingSteps.map(([heading, copy], i) => (
                <li className="refresh-booking-steps__item" key={heading}>
                  <span className="refresh-step">STEP {i + 1}</span>
                  <strong>{heading}</strong>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
            <div className="refresh-booking__actions">
              <ConsultationButton position="consultation_booking" />
              <BusinessInquiry />
            </div>
            <p className="refresh-section__note">申し込み方は<Link href="/line">LINE案内のページ</Link>にもまとめています。所在地は{siteContacts.location}、オンラインでの相談は全国対応です。</p>
          </div>
        </section>

        <section className="refresh-section" aria-labelledby="faq-title">
          <div className="refresh-shell" data-reveal>
            <SectionHeading id="faq-title">よくある質問</SectionHeading>
            <div className="refresh-faq-list">
              {questions.map(([question, answer]) => <FaqRow key={question} question={question} answer={answer} />)}
            </div>
          </div>
        </section>

        <section className="refresh-section refresh-tint" aria-labelledby="next-title">
          <div className="refresh-shell" data-reveal>
            <SectionHeading id="next-title">相談のあと、続けて支援できます</SectionHeading>
            <p>チーム全体で定着させたい事業所向けに、法人伴走（基本 月10万円・税抜／週1回2時間×月4回。ご相談に応じて2週に1回 月5万円・税抜、月1回 月2万5千円・税抜にも対応）があります。まず1か月から。詳しくは<Link href="/pricing">料金・支援内容</Link>をご覧ください。</p>
            <div className="refresh-booking__actions">
              <ConsultationButton position="consultation_next" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${SITE_URL}/consultation#service`,
            name: "初回AI活用相談",
            description,
            provider: { "@id": `${SITE_URL}/#service` },
            areaServed: "JP",
            offers: {
              "@type": "Offer",
              priceCurrency: "JPY",
              price: 5000,
              priceSpecification: { "@type": "UnitPriceSpecification", price: 5000, priceCurrency: "JPY", valueAddedTaxIncluded: true },
            },
          },
          {
            "@type": "FAQPage",
            "@id": `${SITE_URL}/consultation#faq`,
            mainEntity: questions.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "初回AI活用相談", item: `${SITE_URL}/consultation` },
            ],
          },
        ],
      }).replace(/</g, "\\u003c") }} />
    </div>
  );
}
