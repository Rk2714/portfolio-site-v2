import Link from "next/link";
import { LINE_PREFILL_MESSAGES } from "../../lib/line/config";
import LineActionLink from "./ui/LineActionLink";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="home-shell site-footer__inner">
        <div>
          <strong>Yazirusi</strong>
          <p>金城竜弥 / RYUYA KINJO</p>
          <p>医療・介護現場の業務改善パートナー / Yazirusi 代表</p>
        </div>
        <nav aria-label="フッターナビゲーション">
          <Link href="/#about">事業者情報</Link>
          <Link href="/privacy">情報の取り扱い</Link>
          <Link href="/tokushoho">特定商取引法に基づく表記</Link>
          <Link href="/privacy">プライバシーポリシー</Link>
          <Link href="/pricing">料金・支援内容</Link>
          <Link href="/training">AI・PC研修（2名から）</Link>
          <Link href="/guides">無料ガイド（お土産）</Link>
          <Link href="/radio">ラジオ番組</Link>
          <Link href="/consultation">初回相談（60分・5,000円）</Link>
          <Link href="/line">LINEでの申し込み方</Link>
          <LineActionLink
            prefillMessage={LINE_PREFILL_MESSAGES.existingCustomer}
            eventName="contact_cta_click"
            eventParams={{ position: "footer_existing", cta_target: "line_existing_customer" }}
          >
            購入済みの方：LINEで日程を相談
          </LineActionLink>
        </nav>
        <p className="site-footer__copyright">
          &copy; {new Date().getFullYear()} Ryuya Kinjo
        </p>
      </div>
    </footer>
  );
}
