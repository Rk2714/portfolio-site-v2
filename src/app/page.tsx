import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Radio } from "lucide-react";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import HomeMotion from "./components/HomeMotion";
import BusinessInquiry from "./components/ui/BusinessInquiry";
import Button from "./components/ui/Button";
import ConcernSwitcher from "./components/ui/ConcernSwitcher";
import ConsultationButton from "./components/ui/ConsultationButton";
import EntrySourceBanner from "./components/ui/EntrySourceBanner";
import ExecShareBar from "./components/ui/ExecShareBar";
import FaqRow from "./components/ui/FaqRow";
import LineActionLink from "./components/ui/LineActionLink";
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
  { title: "請求書作成", before: "15〜20分", prefix: "", value: 5, suffix: "分以内", afterPercent: 29, badge: "3〜4分の1に", detail: "照合と最終確認を含む1枚あたり。" },
  { title: "会計・領収書整理", before: "年間43〜60時間", prefix: "年間", value: 15, suffix: "時間未満", afterPercent: 29, badge: "年間28時間以上削減", detail: "年末の集中作業を月末に分散。" },
  { title: "プレゼン資料作成", before: "ほぼ丸1日", prefix: "約", value: 1, suffix: "時間", afterPercent: 13, badge: "1日がかりが約1時間に", detail: "ひな形を使い、確認と修正まで。" },
];
const cases = [
  { industry: "医療・介護の現場", problem: "現場のスタッフが日々の業務でAIをどう使うか。", outcome: "取り組む業務に合わせてAIの使い方を整理。" },
  { industry: "福祉の現場", problem: "職員が日々の記録にかける手間。", outcome: "記録のどこに手間がかかるかを整理。" },
  { industry: "建設業", problem: "業務の見直しとスタッフの育成。", outcome: "業務の見直しをスタッフ育成と並行して進行。" },
  { industry: "畜産の現場", problem: "入出庫と在庫を把握したい。", outcome: "入出庫をアプリで確認できる形に。" },
  { industry: "レジャー施設", problem: "受付から精算までの流れを整えたい。", outcome: "受付から精算までを扱える仕組みに。" },
  { industry: "物販", problem: "サイトからの予約につながりにくかった。", outcome: "サイトの動線を作ったことで予約が増えた。LLMO対応のサイトづくりをしたら、AI検索から来た人もいた。" },
];
const questions = [
  ["何を相談するか、まだまとまっていなくても大丈夫ですか？", "普段の仕事で気になっていることをお聞かせください。困りごとを一つ選び、次の一手を方針メモにまとめます。"],
  ["初回相談の後に必ず申し込む必要がありますか？", "初回相談だけで終了できます。方針メモを持ち帰って、事業所内でご検討いただけます。"],
];
const bookingSteps = [
  ["LINEまたは法人フォーム", "「初回相談」と送信"],
  ["60分の初回相談", "オンラインまたは訪問"],
  ["方針メモをお渡し", "相談のみで終了も可"],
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
                <p className="refresh-home-hero__intro" data-hero-item>人を増やさず、裏方の詰まりをほどく。記録・請求・引き継ぎから1業務を選び、本業の拡大に時間を取り戻します。</p>
                <ul className="refresh-hero-pills" aria-label="導入しやすい3つの特徴" data-hero-item>
                  <li>高額システム不要（今ある道具のまま）</li>
                  <li>まず1業務から小さく検証</li>
                  <li>法人伴走はまず1か月から</li>
                </ul>
                <div className="refresh-actions" data-hero-item>
                  <ConsultationButton position="home_hero" />
                  <Button href="#process" variant="secondary">料金と進め方を見る<ArrowDown size={16} aria-hidden="true" /></Button>
                </div>
                <a href="#yohaku-check" className="refresh-hero-sublink" data-hero-item>
                  30秒でうちの「詰まり＆伸びしろ」を診断する ↓
                </a>
              </div>
            </div>
          </section>

          <section className="refresh-section refresh-tint refresh-metrics-section" aria-labelledby="metrics-title">
            <div className="refresh-shell" data-reveal>
              <h2 className="refresh-heading refresh-heading--small" id="metrics-title">自社測定の結果</h2>
              <p className="refresh-section__lead refresh-section__lead--small">請求書づくりや領収書の整理にかかる時間を、自社で測りました。</p>
              <div className="refresh-metrics">
                {stats.map(({ title, before, prefix, value, suffix, afterPercent, detail }) => (
                  <article className="refresh-metric" key={title}>
                    <h3 className="refresh-metric__title">{title}</h3>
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
              <p className="refresh-section__lead">気になる困りごとを選ぶと、現場でよく使う組み合わせを表示します。</p>
              <ConcernSwitcher />
              <p className="refresh-section__note">組み合わせの例は、現場の困りごとに合わせて選べます。対応できる範囲は、初回相談で一緒に確認します。</p>
            </div>
          </section>

          <NotebookLmSpotlight />

          <section id="yohaku-check" className="refresh-section" aria-labelledby="yohaku-check-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="yohaku-check-title">
                30秒・うちの事業所の「詰まり＆伸びしろ」診断
              </SectionHeading>
              <p className="refresh-section__lead">
                「どこから仕組み化すると効果が出やすいか」「費用と進め方の目安」が3タップでわかります。そのまま相談にも、事務局への共有にも使えます。
              </p>
              <BackofficeMarginCheck placement="home" />
            </div>
          </section>

          <ToolList />

          <section className="refresh-section refresh-tint" aria-labelledby="dev-support-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="dev-support-title">開発も、教えながら一緒に進めます。</SectionHeading>
              <p className="refresh-section__lead">現場の人が分かる言葉で、教えながら一緒に作ります。大きく作らず、使う所から小さく始めます。</p>
              <div className="refresh-card refresh-dev-time">
                <p className="refresh-dev-time__eyebrow">Yazirusiの考え方</p>
                <h3>ツール作りに100時間かけない</h3>
                <p>100時間の作業に、完璧なツールを作ろうとすると50〜100時間かかってしまう。だから10時間でミニマムなものを作ってスタートします。</p>
                <p className="refresh-dev-time__legend"><span className="refresh-dev-time__swatch refresh-dev-time__swatch--tool" />ツール作り<span className="refresh-dev-time__swatch refresh-dev-time__swatch--work" />実際の作業</p>
                <div className="refresh-dev-time__row refresh-dev-time__row--trap">
                  <p className="refresh-dev-time__row-head"><span>やりがちな形</span><strong>合計 150〜200時間</strong></p>
                  <div className="refresh-dev-time__bar"><span className="refresh-dev-time__seg refresh-dev-time__seg--trap-tool" style={{ width: "50%" }} /><span className="refresh-dev-time__seg refresh-dev-time__seg--trap-work" style={{ width: "50%" }} /></div>
                  <p className="refresh-dev-time__row-caption">ツール構築 50〜100時間 ＋ 作業 100時間 ＝ 作業は100時間のまま</p>
                </div>
                <div className="refresh-dev-time__row refresh-dev-time__row--way">
                  <p className="refresh-dev-time__row-head"><span>Yazirusiのやり方</span><strong>合計 100時間</strong></p>
                  <div className="refresh-dev-time__bar-wrap"><div className="refresh-dev-time__bar"><span className="refresh-dev-time__seg refresh-dev-time__seg--way-tool" style={{ width: "10%" }} /><span className="refresh-dev-time__seg refresh-dev-time__seg--way-work" style={{ width: "90%" }} /></div><span className="refresh-dev-time__save">50〜100時間浮く</span></div>
                  <p className="refresh-dev-time__row-caption">ツール構築 10時間 ＋ 作業 90時間 ＝ 作業が10時間縮む</p>
                </div>
                <p className="refresh-dev-time__loop">作る（10時間） → 使う → 直す を小さく回す</p>
                <p className="refresh-dev-time__note">みんなで改善と実行を繰り返すほど、作業が速くなる。（たとえば、100時間の仕事の場合）</p>
              </div>
              <p className="refresh-section__note">アプリ開発・納品は、内容を確認して個別にお見積もりします。</p>
            </div>
          </section>

          <section id="process" className="refresh-section" aria-labelledby="pricing-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="pricing-title">進め方と料金</SectionHeading>
              <ProcessDiagram />
              <div id="pricing" className="refresh-grid refresh-grid--two">
                <PriceCard title="初回AI活用相談" price={yen(firstSession.price)} terms={`${firstSession.minutes}分／税込`}>
                  <p>困りごとを一つ選び、改善の方向と次の一手を方針メモにまとめます。</p>
                  <div className="refresh-price__cta">
                    <ConsultationButton position="home_pricing" />
                  </div>
                </PriceCard>
                <PriceCard id="business" title="法人伴走" price="月10万円" terms="税抜（税込110,000円）・週1回2時間×月4回（基本）" featured>
                  <p>現場またはオンラインで、チームの業務改善と定着を支援します。まず1か月から。月末レポート・LINE相談付き。請求書払い・見積書発行に対応。</p>
                  <p>ご相談に応じて、2週に1回（月5万円・税抜）や月1回（月2万5千円・税抜）の訪問にも対応します。</p>
                  <div className="refresh-price__cta">
                    <LineActionLink className="refresh-button refresh-button--secondary" prefillMessage={LINE_PREFILL_MESSAGES.businessAccompaniment} eventName="contact_cta_click" eventParams={{ page_type: "home", position: "pricing_business", cta_target: "line_business_accompaniment" }}>法人伴走について相談する<ArrowUpRight size={16} aria-hidden="true" /></LineActionLink>
                  </div>
                </PriceCard>
              </div>
              <div className="refresh-staircase-strip" aria-label="1段ずつ進む支援の流れ">
                <p className="refresh-staircase-strip__title">経営者と現場の双方の目線で、無理なく1段ずつ</p>
                <ol className="refresh-staircase-strip__list">
                  <li>
                    <strong>1. 無料ガイド・30秒診断</strong>
                    <span>まずバックオフィス向けのNotebookLMガイドやチェックリストを試す（<Link href="/guides">一覧を見る</Link>）</span>
                  </li>
                  <li>
                    <strong>2. 少人数研修 or 初回相談</strong>
                    <span><Link href="/training">2〜5名のAI・PC研修</Link>（90分 27,500円〜）または初回相談（60分・5,000円）で方向を整理</span>
                  </li>
                  <li className="is-main">
                    <strong>3. 法人伴走（本命）</strong>
                    <span>月2万5千円／5万円／10万円（税抜）で、チームのバックオフィスと現場の定着まで伴走</span>
                  </li>
                </ol>
              </div>
              <ExecShareBar
                placement="home_pricing"
                targetGuidePath="/guides/policy-memo-accompaniment"
                heading="事務局・管理職へ「方針メモ見本と法人伴走ガイド」を共有する"
                description="「まず社内でも検討してみよう」というときに、そのままLINEやメールで渡せます。"
              />
              <details className="refresh-disclosure refresh-memo-disclosure">
                <summary>初回相談でお渡しする「方針メモ」の見本を見る（サンプル例）</summary>
                <div className="refresh-disclosure__body">
                  <PolicyMemoSample compact />
                </div>
              </details>
              <p className="refresh-section__note">実践・開発サポート（90分・10,000円・税込）、AI・PC研修（2名から）、お支払い条件は<Link href="/pricing">料金ページ</Link>、60分の流れは<Link href="/consultation">初回相談ページ</Link>をご覧ください。</p>
            </div>
          </section>

          <section id="case-study" className="refresh-section refresh-tint" aria-labelledby="cases-title">
            <div className="refresh-shell" data-reveal>
              <h2 className="refresh-heading" id="cases-title">対応事例（匿名）</h2>
              <ul className="refresh-case-list">
                {cases.map((item) => (
                  <li className="refresh-case-list__item" key={item.industry}>
                    <span className="refresh-case-list__industry">{item.industry}</span>
                    <p className="refresh-case-list__problem">{item.problem}</p>
                    <p className="refresh-case-list__outcome">{item.outcome}</p>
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
                  <p className="refresh-profile__lead">看護師として約15年の現場経験と、国家資格キャリアコンサルタントとして人の定着を支えてきた経験を土台に、AIと今ある道具で現場の事務を整えます。</p>
                  <p className="refresh-profile__backing"><span>現場を知る裏付け</span>看護師（約15年）・国家資格キャリアコンサルタント／{siteContacts.location}</p>
                  <p className="refresh-profile__radio">
                    <Radio size={16} aria-hidden="true" />
                    <span>沖縄FM21『いえろーかっし〜』のラジオパーソナリティも担当しています。</span>
                    <Link href="/radio">番組アーカイブを見る →</Link>
                  </p>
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
                  {bookingSteps.map(([heading, copy], i) => (
                    <li className="refresh-booking-steps__item" key={heading}>
                      <span className="refresh-step">STEP {i + 1}</span>
                      <strong>{heading}</strong>
                      <p>{copy}</p>
                    </li>
                  ))}
                </ol>
                <div className="refresh-booking__actions">
                  <ConsultationButton position="home_booking" />
                  <BusinessInquiry />
                </div>
                <p className="refresh-section__note">初回相談の内容や60分の流れは<Link href="/consultation">初回AI活用相談のページ</Link>、LINEでの申し込み方は<Link href="/line">LINE案内のページ</Link>をご覧ください。</p>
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
