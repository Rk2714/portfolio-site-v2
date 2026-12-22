import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { siteContacts } from "../../lib/site-data";
import "../homepage-refresh.css";

const title = "プライバシーポリシー";
const description = "Yazirusi（代表 金城竜弥）における個人情報の取り扱いについて定めます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `${title}｜Yazirusi`,
    description,
    url: "/privacy",
    type: "website",
    locale: "ja_JP",
    siteName: "Yazirusi",
  },
};

export default function PrivacyPage() {
  return (
    <div className="refresh-site">
      <Navigation />
      <main className="refresh-main">
        <section className="refresh-section refresh-legal" aria-labelledby="privacy-title">
          <div className="refresh-shell refresh-legal__inner" data-reveal>
            <p className="refresh-badge">情報の取り扱い</p>
            <h1 id="privacy-title" className="refresh-legal__title">
              プライバシーポリシー
            </h1>
            <p className="refresh-legal__lead">
              Yazirusi（代表 金城竜弥）は、お預かりする個人情報を適切に取り扱います。
            </p>

            <div className="refresh-legal__sections">
              <section>
                <h2>1. 取得する情報と利用目的</h2>
                <p>
                  お問い合わせフォーム、メール、公式LINE、およびアクセス解析（GA4）を通じて取得した情報は、以下の目的で利用します。
                </p>
                <ul className="refresh-legal__list">
                  <li>お問い合わせへの連絡・返信</li>
                  <li>相談や支援の日程調整</li>
                  <li>サービスの提供および改善</li>
                </ul>
              </section>

              <section>
                <h2>2. 第三者への提供</h2>
                <p>
                  取得した個人情報は、本人の同意なく第三者に提供しません（法令に基づく場合を除く）。
                </p>
              </section>

              <section>
                <h2>3. お問い合わせ先</h2>
                <p>
                  個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください。
                </p>
                <p className="refresh-legal__contact">
                  Yazirusi（代表 金城竜弥）
                  <br />
                  メール：<a href={`mailto:${siteContacts.email}`}>{siteContacts.email}</a>
                </p>
              </section>
            </div>

            <p className="refresh-legal__back">
              <Link href="/">ホームへ戻る</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/tokushoho">特定商取引法に基づく表記</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
