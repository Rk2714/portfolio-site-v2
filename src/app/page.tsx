import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  CalendarRange,
  CheckCircle2,
  FileCheck2,
  FileText,
  GraduationCap,
  HandHeart,
  HardHat,
  HeartPulse,
  Layers,
  MapPin,
  Presentation,
  Radio,
  Receipt,
  Repeat,
  ServerOff,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  Store,
  Ticket,
  Video,
  Warehouse,
  Wrench,
} from "lucide-react";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import HomeMotion from "./components/HomeMotion";
import BusinessInquiry from "./components/ui/BusinessInquiry";
import Button from "./components/ui/Button";
import ConcernSwitcher from "./components/ui/ConcernSwitcher";
import ConsultationButton from "./components/ui/ConsultationButton";
import EntrySourceBanner from "./components/ui/EntrySourceBanner";
import FaqRow from "./components/ui/FaqRow";
import LineActionLink from "./components/ui/LineActionLink";
import LineBrandIcon from "./components/ui/LineBrandIcon";
import BackofficeMarginCheck from "./components/ui/BackofficeMarginCheck";
import NotebookLmSpotlight from "./components/ui/NotebookLmSpotlight";
import PolicyMemoSample from "./components/ui/PolicyMemoSample";
import PriceCard from "./components/ui/PriceCard";
import SectionHeading from "./components/ui/SectionHeading";
import StickyCta from "./components/ui/StickyCta";
import ToolList from "./components/ui/ToolList";
import { BeforeAfterChart, ProcessDiagram } from "./components/ui/Visuals";
import { careerTimeline, siteContacts, siteProfile } from "../lib/site-data";
import { SITE_URL } from "../lib/site-config";
import { LINE_PREFILL_MESSAGES } from "../lib/line/config";
import { supportProduct } from "../lib/support-catalog";
import workingPhoto from "../../public/images/kinjo-working.webp";
import profilePhoto from "../../public/images/headshot.webp";
import "./homepage-refresh.css";

const title = "沖縄のAI導入・業務改善｜Yazirusi";
const description = "現場は頑張っているのに事務が追いつかない。沖縄の小さな事業所向けに、記録・請求・集計などの事務をAIと今ある道具で改善します。初回AI活用相談は60分5,000円（税込）、次の一手をまとめた方針メモ付き。";
const firstSession = supportProduct("consultation", 1);
const yen = (amount: number) => `${amount.toLocaleString("ja-JP")}円`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["沖縄", "AI導入", "業務改善", "小さな事業所", "事務改善", "AI活用相談", "Yazirusi"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    locale: "ja_JP",
    siteName: "Yazirusi",
    images: [{ url: "/images/og-yazirusi.jpg", width: 1200, height: 630, alt: "Yazirusi代表 金城竜弥" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-yazirusi.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Yazirusi",
      alternateName: "Yazirusi（沖縄のAI導入・業務改善）",
      url: SITE_URL,
      inLanguage: "ja-JP",
      publisher: { "@id": `${SITE_URL}/#service` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: siteProfile.name,
      url: SITE_URL,
      image: `${SITE_URL}/images/headshot.webp`,
      jobTitle: siteProfile.title,
      description: "沖縄の小さな事業所のAI導入と業務改善を支援するYazirusi代表。看護師として約15年の現場経験と、国家資格キャリアコンサルタントとして人の定着を支えてきた経験を土台に、AIを現場の仕事に落とし込みます。",
      worksFor: { "@id": `${SITE_URL}/#service` },
      knowsAbout: ["AI導入", "業務改善", "記録・請求・集計の事務改善", "医療・介護現場の運用"],
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", credentialCategory: "国家資格", name: "看護師" },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "国家資格", name: "キャリアコンサルタント" },
      ],
      sameAs: [siteContacts.instagram],
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${SITE_URL}/#service`,
      name: "Yazirusi",
      url: SITE_URL,
      description,
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: ["沖縄県", "日本"],
      address: { "@type": "PostalAddress", addressLocality: "中城村", addressRegion: "沖縄県", addressCountry: "JP" },
      email: siteContacts.email,
      image: `${SITE_URL}/images/kinjo-working.webp`,
      makesOffer: [
        {
          "@type": "Offer",
          priceCurrency: "JPY",
          price: firstSession.price,
          url: `${SITE_URL}/#contact`,
          itemOffered: { "@type": "Service", name: "初回AI活用相談", description: "60分の相談と方針メモ。5,000円（税込）。" },
        },
        {
          "@type": "Offer",
          priceCurrency: "JPY",
          price: supportProduct("practice", 1).price,
          url: `${SITE_URL}/pricing`,
          itemOffered: { "@type": "Service", name: "実践・開発サポート", description: "90分の実践・開発サポート。10,000円（税込）。" },
        },
        {
          "@type": "Offer",
          priceCurrency: "JPY",
          price: 100000,
          url: `${SITE_URL}/#pricing`,
          itemOffered: { "@type": "Service", name: "法人伴走", description: "週1回2時間×月4回、月10万円（税抜／税込110,000円）をベースに、ご相談に応じて2週に1回（月5万円・税抜）や月1回（月2万5千円・税抜）の訪問にも対応。現場またはオンライン。まず1か月から。" },
        },
      ],
    },
  ],
};

const stats = [
  { title: "請求書作成", Icon: FileText, before: "15〜20分", prefix: "", value: 5, suffix: "分以内", afterPercent: 29, badge: "3〜4分の1に", detail: "照合・確認込み" },
  { title: "領収書整理", Icon: Receipt, before: "年間43〜60時間", prefix: "年間", value: 15, suffix: "時間未満", afterPercent: 29, badge: "年間28時間以上削減", detail: "月末に分散" },
  { title: "資料作成", Icon: Presentation, before: "ほぼ丸1日", prefix: "約", value: 1, suffix: "時間", afterPercent: 13, badge: "1日がかりが約1時間に", detail: "ひな形＋確認" },
];
const cases = [
  { industry: "医療・介護", Icon: HeartPulse, problem: "日々のAI活用法", outcome: "業務に合う使い方を整理" },
  { industry: "福祉", Icon: HandHeart, problem: "日々の記録の手間", outcome: "記録の詰まり箇所を整理" },
  { industry: "建設", Icon: HardHat, problem: "業務見直しと育成", outcome: "改善とスタッフ育成を並行" },
  { industry: "畜産", Icon: Warehouse, problem: "入出庫・在庫の把握", outcome: "アプリで入出庫を確認可能に" },
  { industry: "レジャー施設", Icon: Ticket, problem: "受付〜精算の流れ", outcome: "一貫して扱える仕組みに" },
  { industry: "物販", Icon: Store, problem: "Web予約の伸び悩み", outcome: "動線・AI検索対応で予約増" },
];
const questions = [
  ["何を相談するか、まだまとまっていなくても大丈夫ですか？", "普段の仕事で気になっていることをお聞かせください。困りごとを一つ選び、次の一手を方針メモにまとめます。"],
  ["初回相談の後に必ず申し込む必要がありますか？", "初回相談だけで終了できます。方針メモを持ち帰って、事業所内でご検討いただけます。"],
];
const bookingSteps = [
  { heading: "LINEまたはフォーム", copy: "「初回相談」と送信", icon: "line" as const },
  { heading: "60分の初回相談", copy: "訪問・オンライン", icon: "video" as const },
  { heading: "方針メモをお渡し", copy: "相談のみ終了も可", icon: "memo" as const },
];

export default function Home() {
  return (
    <div className="refresh-site">
      <Navigation />
      <HomeMotion>
        <main className="refresh-main">
          <Suspense fallback={null}>
            <EntrySourceBanner />
          </Suspense>
          <section className="refresh-home-hero" id="home-hero" aria-labelledby="home-title">
            <div className="refresh-home-hero__media">
              <Image src={workingPhoto} alt="仕事中のYazirusi代表 金城竜弥" sizes="100vw" fill fetchPriority="high" loading="eager" data-hero-portrait />
            </div>
            <div className="refresh-shell refresh-home-hero__content">
              <div className="refresh-home-hero__copy">
                <h1 id="home-title"><span data-hero-line><span className="refresh-hero__phrase">現場は頑張って</span><span className="refresh-hero__phrase">いるのに、</span></span><span data-hero-line><span className="refresh-hero__phrase">事務が</span><span className="refresh-hero__phrase">追いつかない。</span></span></h1>
                <p className="refresh-home-hero__intro" data-hero-item>人を増やさず、裏方を軽くする。</p>
                <ul className="refresh-hero-pills" aria-label="導入しやすい4つの特徴" data-hero-item>
                  <li><ServerOff size={14} aria-hidden="true" />高額システム不要</li>
                  <li><GraduationCap size={14} aria-hidden="true" />経営者のAI習得も可</li>
                  <li><Layers size={14} aria-hidden="true" />1業務から</li>
                  <li><CalendarRange size={14} aria-hidden="true" />伴走1か月〜</li>
                </ul>
                <div className="refresh-actions" data-hero-item>
                  <ConsultationButton position="home_hero" />
                  <Button href="#process" variant="secondary">料金を見る<ArrowDown size={16} aria-hidden="true" /></Button>
                </div>
              </div>
            </div>
          </section>

          <section className="refresh-section refresh-tint refresh-metrics-section" aria-labelledby="metrics-title">
            <div className="refresh-shell" data-reveal>
              <h2 className="refresh-heading refresh-heading--small" id="metrics-title">自社測定の結果</h2>
              <div className="refresh-metrics">
                {stats.map(({ title, Icon, before, prefix, value, suffix, afterPercent, detail }) => (
                  <article className="refresh-metric" key={title}>
                    <h3 className="refresh-metric__title">
                      <span className="refresh-metric__icon" aria-hidden="true"><Icon size={17} /></span>
                      <span>{title}</span>
                    </h3>
                    <p className="refresh-metric__value">
                      {prefix && <span className="refresh-metric__unit">{prefix}</span>}
                      <span className="refresh-metric__num">{value}</span>
                      <span className="refresh-metric__unit">{suffix}</span>
                    </p>
                    <BeforeAfterChart beforeLabel={before} afterLabel={`${prefix}${value}${suffix}`} afterPercent={afterPercent} />
                    <p className="refresh-metric__detail">{detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="refresh-section" aria-labelledby="concerns-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="concerns-title"><span className="refresh-hero__phrase">困りごとから見る、</span><span className="refresh-hero__phrase">AIの組み合わせ</span></SectionHeading>
              <ConcernSwitcher />
            </div>
          </section>

          <NotebookLmSpotlight />

          <section id="yohaku-check" className="refresh-section" aria-labelledby="yohaku-check-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="yohaku-check-title">
                30秒「詰まり＆伸びしろ」診断
              </SectionHeading>
              <BackofficeMarginCheck placement="home" />
            </div>
          </section>

          <ToolList />

          <section className="refresh-section refresh-tint" aria-labelledby="dev-support-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="dev-support-title">開発も、教えながら一緒に進めます。</SectionHeading>
              <p className="refresh-section__lead">使う所から小さく始めます。</p>
              <div className="refresh-card refresh-dev-time">
                <p className="refresh-dev-time__eyebrow"><Wrench size={14} aria-hidden="true" />開発の考え方</p>
                <h3>ツール作りに100時間かけない</h3>
                <p className="refresh-dev-time__legend"><span className="refresh-dev-time__swatch refresh-dev-time__swatch--tool" />ツール作り<span className="refresh-dev-time__swatch refresh-dev-time__swatch--work" />実際の作業</p>
                <div className="refresh-dev-time__row refresh-dev-time__row--trap">
                  <p className="refresh-dev-time__row-head"><span>やりがちな形</span><strong>150〜200時間</strong></p>
                  <div className="refresh-dev-time__bar"><span className="refresh-dev-time__seg refresh-dev-time__seg--trap-tool" style={{ width: "50%" }} /><span className="refresh-dev-time__seg refresh-dev-time__seg--trap-work" style={{ width: "50%" }} /></div>
                  <p className="refresh-dev-time__row-caption">構築 50〜100h ＋ 作業 100h</p>
                </div>
                <div className="refresh-dev-time__row refresh-dev-time__row--way">
                  <p className="refresh-dev-time__row-head"><span>Yazirusi</span><strong>100時間</strong></p>
                  <div className="refresh-dev-time__bar-wrap"><div className="refresh-dev-time__bar"><span className="refresh-dev-time__seg refresh-dev-time__seg--way-tool" style={{ width: "10%" }} /><span className="refresh-dev-time__seg refresh-dev-time__seg--way-work" style={{ width: "90%" }} /></div><span className="refresh-dev-time__save">50〜100時間浮く</span></div>
                  <p className="refresh-dev-time__row-caption">構築 10h ＋ 作業 90h</p>
                </div>
                <p className="refresh-dev-time__loop"><Repeat size={15} aria-hidden="true" /><span>10hで作る → 使う → 直す</span></p>
              </div>
              <p className="refresh-section__note">※アプリ開発は内容確認後に個別お見積もり</p>
            </div>
          </section>

          <section id="process" className="refresh-section" aria-labelledby="pricing-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="pricing-title">進め方と料金</SectionHeading>
              <ProcessDiagram />
              <div id="pricing" className="refresh-grid refresh-grid--two">
                <PriceCard title="初回AI活用相談" price={yen(firstSession.price)} terms={`${firstSession.minutes}分／税込`}>
                  <ul className="refresh-price__chips" aria-label="初回相談の特徴">
                    <li><FileCheck2 size={14} aria-hidden="true" />方針メモ付</li>
                    <li><Video size={14} aria-hidden="true" />訪問・オンライン</li>
                    <li><CheckCircle2 size={14} aria-hidden="true" />相談のみ終了可</li>
                    <li><GraduationCap size={14} aria-hidden="true" />経営者ご本人の実践可</li>
                  </ul>
                  <div className="refresh-price__cta">
                    <ConsultationButton position="home_pricing" />
                  </div>
                </PriceCard>
                <PriceCard id="business" title="法人伴走" price="月10万円" terms="税抜（税込110,000円）・週1回×月4回" featured>
                  <ul className="refresh-price__chips refresh-price__chips--dark" aria-label="法人伴走の特徴">
                    <li><CalendarRange size={14} aria-hidden="true" />1か月〜</li>
                    <li><Receipt size={14} aria-hidden="true" />請求書払い可</li>
                    <li><Video size={14} aria-hidden="true" />訪問・オンライン</li>
                    <li><GraduationCap size={14} aria-hidden="true" />経営者＋現場の育成</li>
                  </ul>
                  <ul className="refresh-price__tiers" aria-label="頻度別の料金目安（税抜）">
                    <li><span>週1回</span><strong>月10万</strong></li>
                    <li><span>隔週</span><strong>月5万</strong></li>
                    <li><span>月1回</span><strong>月2.5万</strong></li>
                  </ul>
                  <p className="refresh-price__tier-note">※税抜・頻度や範囲は柔軟に調整可</p>
                  <div className="refresh-price__cta">
                    <LineActionLink className="refresh-button refresh-button--secondary" prefillMessage={LINE_PREFILL_MESSAGES.businessAccompaniment} eventName="contact_cta_click" eventParams={{ page_type: "home", position: "pricing_business", cta_target: "line_business_accompaniment" }}>
                      <LineBrandIcon variant="plain" size={18} />
                      <span>法人伴走を相談</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </LineActionLink>
                  </div>
                </PriceCard>
              </div>
              <p className="refresh-flex-note">
                <SlidersHorizontal size={16} aria-hidden="true" />
                <span>
                  <strong>ご予算・規模・進め方は柔軟に対応します。</strong>
                  記載の料金は目安です。回数や範囲はご状況に合わせて調整できます。
                </span>
              </p>
              <div className="refresh-exec-skill" aria-label="経営者・管理者ご本人向けのAIスキル習得支援">
                <div className="refresh-exec-skill__body">
                  <div className="refresh-exec-skill__head">
                    <span className="refresh-exec-skill__badge">
                      <GraduationCap size={15} aria-hidden="true" />
                      経営者・管理者ご本人向け
                    </span>
                    <strong>経営者自身のAIスキル習得も、1対1で伴走します。</strong>
                  </div>
                  <ul className="refresh-exec-skill__chips">
                    <li><Briefcase size={14} aria-hidden="true" />判断・方針整理の壁打ち</li>
                    <li><Presentation size={14} aria-hidden="true" />資料・議事録・メールの時短</li>
                    <li><Sparkles size={14} aria-hidden="true" />自分で使える型を習得</li>
                  </ul>
                </div>
                <Link className="refresh-exec-skill__link" href="/pricing">
                  個別・研修の料金を見る →
                </Link>
              </div>
              <details className="refresh-disclosure refresh-memo-disclosure">
                <summary>「方針メモ」の見本を見る</summary>
                <div className="refresh-disclosure__body">
                  <PolicyMemoSample compact />
                </div>
              </details>
              <p className="refresh-section__note">実践サポート・研修は<Link href="/pricing">料金一覧</Link>／60分の流れは<Link href="/consultation">初回相談へ</Link></p>
            </div>
          </section>

          <section id="case-study" className="refresh-section refresh-tint" aria-labelledby="cases-title">
            <div className="refresh-shell" data-reveal>
              <h2 className="refresh-heading" id="cases-title">対応事例（匿名）</h2>
              <ul className="refresh-case-list">
                {cases.map(({ industry, Icon, problem, outcome }) => (
                  <li className="refresh-case-list__item" key={industry}>
                    <span className="refresh-case-list__icon" aria-hidden="true"><Icon size={18} /></span>
                    <div className="refresh-case-list__body">
                      <span className="refresh-case-list__industry">{industry}</span>
                      <p className="refresh-case-list__problem">{problem}</p>
                      <p className="refresh-case-list__outcome">{outcome}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="about" className="refresh-section" aria-labelledby="about-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="about-title">代表プロフィール</SectionHeading>
              <div className="refresh-profile-compact">
                <Image src={profilePhoto} alt="金城竜弥のプロフィール写真" sizes="(max-width: 760px) 140px, 200px" />
                <div>
                  <h3>{siteProfile.name}</h3>
                  <p className="refresh-profile__title">{siteProfile.title}</p>
                  <ul className="refresh-profile__chips" aria-label="保有資格・拠点・活動">
                    <li><Stethoscope size={14} aria-hidden="true" />看護師 約15年</li>
                    <li><Award size={14} aria-hidden="true" />国家資格キャリアコンサルタント</li>
                    <li><MapPin size={14} aria-hidden="true" />{siteContacts.location}</li>
                    <li>
                      <Link className="refresh-profile__chip-link" href="/radio">
                        <Radio size={14} aria-hidden="true" />
                        <span>FM21『いえろーかっし〜』 →</span>
                      </Link>
                    </li>
                  </ul>
                  <p className="refresh-profile__lead">現場経験と人の定着支援を土台に、今ある道具とAIで裏方を整えます。</p>
                  <details className="refresh-disclosure refresh-profile__details">
                    <summary>経歴・会社概要を見る</summary>
                    <div className="refresh-disclosure__body refresh-profile__details-grid">
                      <div>
                        <h4 className="refresh-profile__history">経歴</h4>
                        <ol className="refresh-timeline">
                          {careerTimeline.map(({ year, title, subtitle }) => (
                            <li key={title}><span>{year}</span><div><strong>{title}</strong><p>{subtitle}</p></div></li>
                          ))}
                        </ol>
                      </div>
                      <table className="refresh-company">
                        <caption>会社概要</caption>
                        <tbody>
                          <tr><th scope="row">屋号</th><td>Yazirusi</td></tr>
                          <tr><th scope="row">代表</th><td>{siteProfile.name}</td></tr>
                          <tr><th scope="row">所在地</th><td>{siteContacts.location}</td></tr>
                          <tr><th scope="row">開業</th><td>2024年11月</td></tr>
                          <tr><th scope="row">事業内容</th><td>AI導入・業務改善支援、AI・PC研修、アプリ開発</td></tr>
                          <tr><th scope="row">連絡先</th><td><a href={`mailto:${siteContacts.email}`}>{siteContacts.email}</a></td></tr>
                        </tbody>
                      </table>
                    </div>
                  </details>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="refresh-section refresh-tint refresh-booking" aria-labelledby="booking-title">
            <div className="refresh-shell" data-reveal>
              <div id="faq">
                <h2 className="refresh-heading refresh-heading--small" id="faq-title">よくある質問</h2>
                <div className="refresh-faq-list">
                  {questions.map(([question, answer]) => <FaqRow key={question} question={question} answer={answer} />)}
                </div>
              </div>
              <div className="refresh-booking__panel">
                <h2 className="refresh-heading" id="booking-title">申し込みの流れ</h2>
                <ol className="refresh-booking-steps">
                  {bookingSteps.map(({ heading, copy, icon }, i) => (
                    <li className="refresh-booking-steps__item" key={heading}>
                      <div className="refresh-booking-steps__head">
                        <span className="refresh-booking-steps__icon" aria-hidden="true">
                          {icon === "line" ? (
                            <LineBrandIcon variant="plain" size={18} />
                          ) : icon === "video" ? (
                            <Video size={18} />
                          ) : (
                            <FileCheck2 size={18} />
                          )}
                        </span>
                        <span className="refresh-step">STEP {i + 1}</span>
                      </div>
                      <strong>{heading}</strong>
                      <p>{copy}</p>
                    </li>
                  ))}
                </ol>
                <div className="refresh-booking__actions">
                  <ConsultationButton position="home_booking" />
                  <BusinessInquiry />
                </div>
                <p className="refresh-section__note">詳しくは<Link href="/consultation">初回相談</Link>・<Link href="/line">LINE案内</Link></p>
              </div>
            </div>
          </section>
        </main>
      </HomeMotion>
      <Footer />
      <StickyCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "FAQPage",
            "@id": `${SITE_URL}/#faq`,
            mainEntity: questions.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [{ "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL }],
          },
        ],
      }).replace(/</g, "\\u003c") }} />
    </div>
  );
}
