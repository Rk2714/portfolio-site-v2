import Link from "next/link";
import { siteContacts } from "../../lib/site-data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="home-shell site-footer__inner">
        <div>
          <strong>Yazirusi</strong>
          <p>金城竜弥 / RYUYA KINJO</p>
          <p>代表／AI導入・業務改善コンサルタント</p>
        </div>
        <nav aria-label="フッターナビゲーション">
          <Link href="/#about">事業者情報</Link>
          <Link href="/privacy">情報の取り扱い</Link>
          <Link href="/tokushoho">特定商取引法に基づく表記</Link>
          <Link href="/privacy">プライバシーポリシー</Link>
          <Link href="/pricing">料金・支援内容</Link>
          <Link href="/training">AI・PC研修（2名から）</Link>
          <Link href="/radio">ラジオ番組</Link>
          <Link href="/consultation">初回相談（60分・5,000円）</Link>
          <Link href="/line">LINEでの申し込み方</Link>
          <a href={siteContacts.lineOfficial} target="_blank" rel="noopener noreferrer">購入済みの方：LINEで日程を相談</a>
        </nav>
        <p className="site-footer__copyright">
          &copy; {new Date().getFullYear()} Ryuya Kinjo
        </p>
      </div>
    </footer>
  );
}
