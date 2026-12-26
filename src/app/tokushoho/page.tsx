import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { siteContacts } from "../../lib/site-data";
import { SUPPORT_PRODUCTS, SUPPORT_SERVICES } from "../../lib/support-catalog";
import { TRAINING_OFFERS } from "../../lib/training-data";
import "../homepage-refresh.css";

const title = "特定商取引法に基づく表記";
const description = "Yazirusi（代表 金城竜弥）の特定商取引法に基づく表記です。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tokushoho" },
  openGraph: {
    title: `${title}｜Yazirusi`,
    description,
    url: "/tokushoho",
    type: "website",
    locale: "ja_JP",
    siteName: "Yazirusi",
  },
};

function formatPackPrices(service: "consultation" | "practice") {
  const meta = SUPPORT_SERVICES[service];
  const items = SUPPORT_PRODUCTS.filter((p) => p.service === service).map(
    (p) => `${p.pack}回 ${p.price.toLocaleString("ja-JP")}円`,
  );
  return `${meta.name}（${meta.minutes}分・税込）：${items.join("／")}`;
}

export default function TokushohoPage() {
  return (
    <div className="refresh-site">
      <Navigation />
      <main className="refresh-main">
        <section className="refresh-section refresh-legal" aria-labelledby="tokushoho-title">
          <div className="refresh-shell refresh-legal__inner" data-reveal>
            <p className="refresh-badge">表記情報</p>
            <h1 id="tokushoho-title" className="refresh-legal__title">
              特定商取引法に基づく表記
            </h1>
            <p className="refresh-legal__lead">
              Yazirusi が提供する各サービスについて、特定商取引法に基づき以下のとおり表記します。
            </p>

            <table className="refresh-legal__table">
              <tbody>
                <tr>
                  <th scope="row">販売業者</th>
                  <td>Yazirusi（代表 金城竜弥）</td>
                </tr>
                <tr>
                  <th scope="row">所在地</th>
                  <td>請求があれば遅滞なく開示します</td>
                </tr>
                <tr>
                  <th scope="row">電話番号</th>
                  <td>請求があれば遅滞なく開示します</td>
                </tr>
                <tr>
                  <th scope="row">メールアドレス</th>
                  <td>
                    <a href={`mailto:${siteContacts.email}`}>{siteContacts.email}</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">営業時間</th>
                  <td>9:00〜18:00</td>
                </tr>
                <tr>
                  <th scope="row">販売価格</th>
                  <td>
                    <ul className="refresh-legal__list">
                      <li>{formatPackPrices("consultation")}</li>
                      <li>{formatPackPrices("practice")}</li>
                      <li>法人伴走：基本 月10万円（税抜）／税込110,000円（週1回2時間×月4回）。ご相談に応じて2週に1回 月5万円（税抜）／税込55,000円、月1回 月2万5千円（税抜）／税込27,500円にも対応</li>
                      {TRAINING_OFFERS.map((offer) => (
                        <li key={offer.id}>
                          {offer.name}（{offer.minutes}分・2〜5名／1組・税込・スタート記念価格）：
                          {offer.price.toLocaleString("ja-JP")}円
                        </li>
                      ))}
                    </ul>
                    <p className="refresh-legal__note">
                      各プランの詳細は<Link href="/pricing">料金・支援内容</Link>
                      をご確認ください。訪問交通費等は別途ご案内します。
                    </p>
                  </td>
                </tr>
                <tr>
                  <th scope="row">支払方法</th>
                  <td>事前振込（銀行振込）。法人は請求書払い・Stripe 決済に対応</td>
                </tr>
                <tr>
                  <th scope="row">支払時期</th>
                  <td>事前振込（相談の前）</td>
                </tr>
                <tr>
                  <th scope="row">サービス提供時期</th>
                  <td>日程調整のうえ相談を実施。方針メモは相談後にお渡しします</td>
                </tr>
                <tr>
                  <th scope="row">キャンセル</th>
                  <td>前日までのキャンセルは無料です。当日はご連絡ください。</td>
                </tr>
                <tr>
                  <th scope="row">インボイス</th>
                  <td>適格請求書発行事業者ではありません（登録なし）</td>
                </tr>
              </tbody>
            </table>

            <p className="refresh-legal__back">
              <Link href="/">ホームへ戻る</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/privacy">プライバシーポリシー</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
