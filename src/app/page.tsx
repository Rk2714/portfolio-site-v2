import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppWindow, ArrowDown, ArrowRight, ArrowUpRight, BookOpenCheck, Code, Handshake, Mic, Sparkles, Workflow } from "lucide-react";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import HomeMotion from "./components/HomeMotion";
import BusinessInquiry from "./components/ui/BusinessInquiry";
import Button from "./components/ui/Button";
import BeforeAfterVisual from "./components/ui/BeforeAfterVisual";
import CaseCard from "./components/ui/CaseCard";
import ConsultationButton from "./components/ui/ConsultationButton";
import ResultCards from "./components/ui/ResultCards";
import FaqRow from "./components/ui/FaqRow";
import PriceCard from "./components/ui/PriceCard";
import SectionHeading from "./components/ui/SectionHeading";
import StickyCta from "./components/ui/StickyCta";
import ToolList from "./components/ui/ToolList";
import { BeforeAfterChart, ConcernIllustration, ProcessDiagram } from "./components/ui/Visuals";
import { careerTimeline, siteContacts, siteProfile } from "../lib/site-data";
import { SITE_URL } from "../lib/site-config";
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
          itemOffered: { "@type": "Service", name: "法人伴走", description: "週1回2時間×月4回、月10万円（税抜／税込110,000円）。現場またはオンライン。まず1か月から。" },
        },
      ],
    },
  ],
};

const industries = ["医療・介護の現場", "福祉の現場", "建設業", "畜産の現場", "レジャー施設", "物販", "中小サービス業"];
const concerns = [
  ["copy", "転記", "同じ情報を何度も入力", "記録・請求・集計で、同じ内容を打ち直している。"],
  ["calendar", "月末", "月末の数字が見えにくい", "数字をそろえるだけで時間がかかり、作業が月末に集中する。"],
  ["folder", "引き継ぎ", "資料の場所がバラバラ", "分かる人が限られ、担当者が休むと探すのに時間がかかる。"],
  ["sprout", "定着", "AIを仕事に組み込めない", "使う場面が決まらず、職員が使い続けられない。"],
];
type ComboTool = { label: string; brandIcon?: string; lineIcon?: "mic" | "workflow" };
const combos: { icon: typeof Mic; label: string; heading: string; copy: string; tools: ComboTool[] }[] = [
  { icon: Mic, label: "音声から記録", heading: "録音＋AIで、記録の下書きづくり", copy: "会議や面談の録音とAIを組み合わせ、記録の下書きをつくります。人は内容を確認して整えるだけです。", tools: [{ label: "PLAUD Note", lineIcon: "mic" }, { label: "Gemini", brandIcon: "/icons/brand/gemini.svg" }] },
  { icon: BookOpenCheck, label: "社内資料から探す", heading: "資料＋AIで、根拠のある答え", copy: "マニュアルや過去の資料とAIを組み合わせ、根拠を示して答えます。調べ直しの手間が減ります。", tools: [{ label: "NotebookLM", brandIcon: "/icons/brand/notebooklm.svg" }, { label: "Gemini", brandIcon: "/icons/brand/gemini.svg" }] },
  { icon: Workflow, label: "定型事務の自動化", heading: "定型作業＋自動化", copy: "請求・集計・転記など、決まった流れと自動化を組み合わせ、小さな範囲から進めます。例外は人が見ます。", tools: [{ label: "Google Workspace", brandIcon: "/icons/brand/google-workspace.svg" }, { label: "ノーコードツール", lineIcon: "workflow" }] },
  { icon: Sparkles, label: "今ある道具の中のAI", heading: "今ある道具＋AIで、手順のまま使う", copy: "スプレッドシートや会計ソフトのAI機能と現場の手順を組み合わせ、慣れた道具のまま使います。", tools: [{ label: "Google Workspace", brandIcon: "/icons/brand/google-workspace.svg" }, { label: "MoneyForward", brandIcon: "/icons/brand/moneyforward.svg" }, { label: "Excel", brandIcon: "/icons/brand/excel.svg" }] },
];
const nextOptions = [
  ["個別AIセッション", "担当者と一対一で、操作や設定を進める。"],
  ["チーム研修", "2名から。仕事で使う操作をみんなで試す。"],
  ["法人伴走", "業務を見直し、チームで使えるようにする。"],
  ["アプリ開発・納品", "必要な機能を整理して、仕事に合う仕組みをつくる。"],
];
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
const reasons = [
  ["現場と人に合わせる", "看護師として約15年の現場経験とオンライン診療の運営経験があります。国家資格キャリアコンサルタントとして、担当者ごとの経験や役割に合わせ、続けられる手順を一緒に考えます。"],
  ["いきなりシステムを入れない", "まずは普段の作業を見せていただきます。ExcelやGoogle Workspaceなど、今ある道具で転記や確認の手間を減らせるかを一緒に試します。"],
  ["使い勝手を確かめてから提案", "請求書づくりや領収書の整理は、毎月行う仕事です。確かめた手順やつまずきやすい所も含めてお伝えします。"],
];
const questions = [
  ["何を相談するか、まだまとまっていなくても大丈夫ですか？", "普段の仕事で気になっていることをお聞かせください。困りごとを一つ選び、次の一手を方針メモにまとめます。"],
  ["初回相談の後に必ず申し込む必要がありますか？", "初回相談だけで終了できます。方針メモを持ち帰って、事業所内でご検討いただけます。"],
  ["無料相談はありますか？", "通常はありません。初回AI活用相談は60分5,000円（税込）です。講義やキャンペーンなどの特別オファーがあるときに限り、その都度ご案内します。"],
  ["医療・介護の事業所でも頼めますか？", "はい。医療・福祉の現場経験を活かして対応します。建設業、畜産の現場、レジャー施設、物販などの対応事例もあります。"],
  ["個人情報はどのように取り扱いますか？", "原則として個人情報は扱いません。業務で扱う必要がある場合は、契約・アクセス権限・保存場所を先に確認してから進めます。"],
];
const bookingSteps = [
  ["LINEで「初回相談」と送る", "日程と支払い方法をご案内します。法人の方はフォームからもお申し込みいただけます。"],
  ["60分の初回相談", "オンラインでお話を伺います。訪問をご希望の場合はお申し込み時にご相談ください。"],
  ["方針メモをお渡し", "追加支援を希望する方には個別にご提案します。内容と料金を確認してからお申し込みいただけます。"],
];

export default function Home() {
  return (
    <div className="refresh-site">
      <Navigation />
      <HomeMotion>
        <main className="refresh-main">
          <section className="refresh-hero refresh-shell" id="home-hero" aria-labelledby="home-title">
            <div>
              <p className="refresh-badge" data-hero-item>沖縄｜AI導入・業務改善コンサルタント</p>
              <h1 id="home-title"><span data-hero-line><span className="refresh-hero__phrase">現場は頑張って</span><span className="refresh-hero__phrase">いるのに、</span></span><span data-hero-line><span className="refresh-hero__phrase">事務が</span><span className="refresh-hero__phrase">追いつかない。</span></span></h1>
              <p className="refresh-hero__intro" data-hero-item>うまく回っていないと分かっているのに、どこから手をつければいいか分からない。そんな現場の事務を、記録・請求・集計から一つ選んで、60分で整理します。看護師として現場で働いてきた金城が、今のやり方を活かしながら、手間を減らせる所を一緒に考えます。</p>
              <div data-hero-item>
                <div className="refresh-actions">
                  <ConsultationButton position="home_hero" />
                  <Button href="#process" variant="secondary">料金と進め方を見る<ArrowDown size={16} aria-hidden="true" /></Button>
                </div>
                <p className="refresh-hero__note">方針メモ付き。相談だけで終わっても大丈夫です。</p>
                <p className="refresh-hero__credentials">代表 金城竜弥／AI導入・業務改善コンサルタント</p>
              </div>
            </div>
            <div className="refresh-hero__photo">
              <Image src={workingPhoto} alt="仕事中のYazirusi代表 金城竜弥" sizes="(max-width: 760px) 92vw, (max-width: 1200px) 42vw, 490px" fill fetchPriority="high" loading="eager" data-hero-portrait />
            </div>
            <div className="refresh-industries">
              <p>対応している現場</p>
              <ul>{industries.map((industry) => <li className="refresh-chip" key={industry}>{industry}</li>)}</ul>
            </div>
          </section>

          <section className="refresh-section refresh-tint" aria-labelledby="transform-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="transform-title">事務を軽くする</SectionHeading>
              <p className="refresh-section__lead"><span className="nowrap">紙や手入力に頼っていた作業を、</span><span className="nowrap">自動化と連携で軽くします。</span></p>
              <BeforeAfterVisual />
              <h3 className="refresh-subheading" style={{ marginTop: 40 }}>自社で測った結果</h3>
              <ResultCards />
              <p className="refresh-section__note" style={{ marginTop: 16 }}>請求書づくりや領収書の整理にかかる時間を、自社で測りました。</p>
            </div>
          </section>

          <section className="refresh-section" aria-labelledby="concerns-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="concerns-title">よくある相談のきっかけ</SectionHeading>
              <div className="refresh-grid refresh-grid--four">
                {concerns.map(([kind, scene, heading, copy]) => (
                  <article key={scene} className="refresh-card refresh-concern">
                    <ConcernIllustration kind={kind as "copy" | "calendar" | "folder" | "sprout"} label={`${scene}の場面`} />
                    <p>{scene}</p><h3>{heading}</h3><p>{copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <ToolList />

          <section className="refresh-section" aria-labelledby="combos-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="combos-title">組み合わせると、AIがもっと働く。</SectionHeading>
              <p className="refresh-section__lead">道具を組み合わせると、1つずつ使うより事務が軽くなる例です。どれも「人が確認する」前提で、小さく始められます。</p>
              <div className="refresh-grid refresh-grid--four">
                {combos.map(({ icon: Icon, label, heading, copy, tools }) => (
                  <article key={heading} className="refresh-card refresh-trend">
                    <Icon className="refresh-trend__icon" size={28} aria-hidden="true" />
                    <p>{label}</p><h3>{heading}</h3><p>{copy}</p>
                    <p className="refresh-trend__tool">組み合わせ：
                      {tools.map((t, i) => (
                        <span key={t.label} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                          {i > 0 ? "＋ " : ""}
                          {t.brandIcon ? (
                            <Image className="refresh-trend__tool-icon" src={t.brandIcon} alt="" width={16} height={16} />
                          ) : t.lineIcon === "mic" ? (
                            <Mic className="refresh-trend__tool-icon refresh-trend__tool-icon--lucide" size={14} aria-hidden="true" />
                          ) : (
                            <Workflow className="refresh-trend__tool-icon refresh-trend__tool-icon--lucide" size={14} aria-hidden="true" />
                          )}
                          {t.label}
                        </span>
                      ))}
                    </p>
                  </article>
                ))}
              </div>
              <p className="refresh-section__note">組み合わせの例は、現場の困りごとに合わせて選べます。対応できる範囲は、初回相談で一緒に確認します。</p>
            </div>
          </section>

          <section className="refresh-section" aria-labelledby="dev-support-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="dev-support-title">開発も、教えながら一緒に進めます。</SectionHeading>
              <p className="refresh-section__lead">私はエンジニア出身ではありません。だからこそ、現場の人が分かる言葉で、教えながら一緒に作ります。看護師の頃から教育担当をしてきました。教えることが好きで、知識をみんなで共有するのが得意です。講師の経験も活かして、作る過程そのものを一緒に進めます。大きく作らず、使う所から小さく始めます。</p>
              <div className="refresh-grid refresh-grid--three">
                <article className="refresh-card refresh-trend">
                  <AppWindow className="refresh-trend__icon" size={28} aria-hidden="true" />
                  <p>現場で使う小さなアプリ</p><h3>記録や集計、予約の流れを形にする</h3><p>記録や集計、予約の流れなど、現場で毎日使う小さなアプリや仕組みを一緒に作ります。まず困っている所を一つ選んで、形にします。</p>
                </article>
                <article className="refresh-card refresh-trend">
                  <Code className="refresh-trend__icon" size={28} aria-hidden="true" />
                  <p>AIの開発ツールで、速く試す</p><h3>試作品を速く作って、現場で確かめる</h3><p>Claude Code（Claude）、Codex（GPT）、Antigravity（Gemini）といったAIの開発ツールを使って、試作品を速く作ります。どう作っているかも分かる言葉で説明しながら進めるので、現場で確かめてから、少しずつ整えられます。</p>
                </article>
                <article className="refresh-card refresh-trend">
                  <Handshake className="refresh-trend__icon" size={28} aria-hidden="true" />
                  <p>伴走・セッションの延長で</p><h3>まず初回相談で、作るものを決める</h3><p>開発の対応は、法人伴走や個別セッションの延長です。新しい料金はありません。まず初回相談で、作るものと進め方を一緒に決めます。</p>
                </article>
              </div>
              <p className="refresh-section__note">アプリ開発・納品は、内容を確認して個別にお見積もりします。</p>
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
            </div>
          </section>

          <section id="process" className="refresh-section refresh-tint" aria-labelledby="process-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="process-title">初回相談の進め方</SectionHeading>
              <ProcessDiagram />
              <div className="refresh-flow">
                <article className="refresh-card refresh-featured">
                  <h3>初回相談 60分</h3>
                  <p>困りごとを一つ整理し、次の一手を方針メモにまとめます。</p>
                </article>
                <ArrowRight className="refresh-flow__arrow" size={24} aria-hidden="true" />
                <div>
                  <h3 className="refresh-subheading">次の支援が必要な場合</h3>
                  <div className="refresh-grid refresh-grid--two">
                    {nextOptions.map(([heading, copy]) => <article className="refresh-card" key={heading}><h4>{heading}</h4><p>{copy}</p></article>)}
                  </div>
                </div>
              </div>
              <a className="refresh-text-link" href="#pricing">サービスと料金を見る <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </section>

          <section id="pricing" className="refresh-section" aria-labelledby="pricing-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="pricing-title">サービスと料金</SectionHeading>
              <div className="refresh-grid refresh-grid--two">
                <PriceCard title="初回AI活用相談" price={yen(firstSession.price)} terms={`${firstSession.minutes}分／税込`}>
                  <p>困りごとを一つ選び、改善の方向と次の一手を方針メモにまとめます。</p>
                  <div className="refresh-price__cta">
                    <ConsultationButton position="home_pricing" />
                  </div>
                </PriceCard>
                <PriceCard id="business" title="法人伴走" price="月10万円" terms="税抜（税込110,000円）・週1回2時間×月4回" featured>
                  <p>現場またはオンラインで、チームの業務改善と定着を支援します。まず1か月から。</p>
                  <ul className="refresh-price__styles">
                    <li>現場で伴走するスタイル</li>
                    <li>現場スタッフの底上げスタイル</li>
                    <li>セッション・セミナースタイル</li>
                  </ul>
                  <p>月末レポート付き。回と回の間もLINEで相談できます。現場での時間内の設定・開発は料金に含み、持ち帰り作業は別途お見積もりします。</p>
                  <p>請求書払い・見積書の発行に対応</p>
                  <div className="refresh-price__cta">
                    <Button href={siteContacts.lineOfficial} variant="secondary" eventName="contact_cta_click" eventParams={{ page_type: "home", position: "pricing_business", cta_target: "line_business_accompaniment" }}>法人伴走について相談する<ArrowUpRight size={16} aria-hidden="true" /></Button>
                  </div>
                </PriceCard>
              </div>
              <p className="refresh-section__note">実践・開発サポート（90分・10,000円・税込）とAI・PC研修（2〜5名・1回あたり、90分27,500円／120分44,000円・税込）の詳細は<Link href="/pricing">料金ページ</Link>をご覧ください。</p>
              <p className="refresh-section__note">アプリ開発・納品は、要件を確認して個別にお見積もりします。</p>
              <p className="refresh-section__note">お支払いは事前振込です。法人は請求書払い（銀行振込）・Stripe決済に対応します。支払い方法は申込時にご案内します。</p>
            </div>
          </section>

          <section id="case-study" className="refresh-section refresh-tint" aria-labelledby="cases-title">
            <div className="refresh-shell" data-reveal>
              <h2 className="refresh-heading refresh-heading--small" id="cases-title">自社測定の結果</h2>
              <p className="refresh-section__lead refresh-section__lead--small">請求書づくりや領収書の整理にかかる時間を、自社で測りました。</p>
              <div className="refresh-grid refresh-grid--three">
                {stats.map(({ title, before, prefix, value, suffix, afterPercent, badge, detail }) => (
                  <article className="refresh-card refresh-stat" key={title}>
                    <h3>{title}</h3>
                    <p className="refresh-stat__badge">{badge}</p>
                    <BeforeAfterChart beforeLabel={before} afterLabel={`${prefix}${value}${suffix}`} afterPercent={afterPercent} />
                    <p className="refresh-stat__after">{prefix}{value}{suffix}</p>
                    <p>{detail}</p>
                  </article>
                ))}
              </div>
              <h3 className="refresh-subheading refresh-cases-title">対応事例（匿名）</h3>
              <div className="refresh-grid refresh-grid--three">
                {cases.map((item) => <CaseCard key={item.industry} {...item} />)}
              </div>
            </div>
          </section>

          <section className="refresh-section" aria-labelledby="reasons-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="reasons-title">なぜYazirusiか</SectionHeading>
              <div className="refresh-grid refresh-grid--three refresh-reasons">
                {reasons.map(([heading, copy]) => <article key={heading}><h3>{heading}</h3><p>{copy}</p></article>)}
              </div>
            </div>
          </section>

          <section id="about" className="refresh-section refresh-tint" aria-labelledby="about-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="about-title">代表プロフィール・会社概要</SectionHeading>
              <div className="refresh-profile">
                <Image src={profilePhoto} alt="金城竜弥のプロフィール写真" sizes="(max-width: 760px) 180px, 240px" />
                <div>
                  <h3>{siteProfile.name}</h3>
                  <p className="refresh-profile__title">{siteProfile.title}</p>
                  <p className="refresh-profile__lead">沖縄の小さな事業所の事務を、AIと今ある道具で、現場に合う形に整えます。</p>
                  <p className="refresh-profile__bridge">看護師として現場で働き、キャリアコンサルタントとして人の定着を支えてきたからこそ、AIを現場の仕事に落とし込めます。</p>
                  <p className="refresh-profile__backing"><span>現場を知る裏付け</span>看護師・国家資格キャリアコンサルタント</p>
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
            </div>
          </section>

          <section id="faq" className="refresh-section" aria-labelledby="faq-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="faq-title">よくある質問</SectionHeading>
              <div className="refresh-faq-list">
                {questions.map(([question, answer]) => <FaqRow key={question} question={question} answer={answer} />)}
              </div>
            </div>
          </section>

          <section id="contact" className="refresh-section refresh-booking" aria-labelledby="booking-title">
            <div className="refresh-shell" data-reveal>
              <SectionHeading id="booking-title">申し込みの流れ</SectionHeading>
              <ol className="refresh-grid refresh-grid--three">
                {bookingSteps.map(([heading, copy], i) => (
                  <li className={i === 0 ? "refresh-card refresh-featured" : "refresh-card"} key={heading}>
                    <span className="refresh-step">STEP {i + 1}</span>
                    <h3>{heading}</h3><p>{copy}</p>
                  </li>
                ))}
              </ol>
              <div className="refresh-booking__actions">
                <ConsultationButton position="home_booking" />
                <BusinessInquiry />
              </div>
              <p className="refresh-section__note">初回相談の内容や60分の流れは<Link href="/consultation">初回AI活用相談のページ</Link>、LINEでの申し込み方は<Link href="/line">LINE案内のページ</Link>をご覧ください。</p>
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
