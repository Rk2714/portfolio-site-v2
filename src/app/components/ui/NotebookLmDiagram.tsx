import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  BookOpenCheck,
  Building2,
  Clock3,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  UserX,
  UsersRound,
} from "lucide-react";

interface NotebookLmDiagramProps {
  variant?: "compact" | "detailed";
}

export default function NotebookLmDiagram({ variant = "compact" }: NotebookLmDiagramProps) {
  return (
    <figure
      className={`nlm-diagram${variant === "detailed" ? " nlm-diagram--detailed" : ""}`}
      aria-label="詰まる裏方を今ある道具で仕組み化し、拡大の余白をつくるビフォーアフター図解"
    >
      <figcaption className="nlm-diagram__caption">
        <span>3秒図解</span>
        <strong>裏方が整うと、拡大の余白が生まれる。</strong>
      </figcaption>

      <div className="nlm-diagram__flow">
        {/* BEFORE */}
        <div className="nlm-diagram__col nlm-diagram__col--before">
          <div className="nlm-diagram__col-head">
            <span className="nlm-diagram__pill nlm-diagram__pill--before">BEFORE</span>
            <h3>詰まる裏方</h3>
          </div>
          <ul className="nlm-diagram__stack">
            <li className="nlm-diagram__item nlm-diagram__item--before nlm-diagram__item--compact">
              <span className="nlm-diagram__item-icon" aria-hidden="true">
                <UserX size={20} />
              </span>
              <strong>属人化で止まる</strong>
            </li>
            <li className="nlm-diagram__item nlm-diagram__item--before nlm-diagram__item--compact">
              <span className="nlm-diagram__item-icon" aria-hidden="true">
                <Clock3 size={20} />
              </span>
              <strong>資料・集計に追われる</strong>
            </li>
            <li className="nlm-diagram__item nlm-diagram__item--before nlm-diagram__item--compact">
              <span className="nlm-diagram__item-icon" aria-hidden="true">
                <UsersRound size={20} />
              </span>
              <strong>人が増えず広げにくい</strong>
            </li>
          </ul>
        </div>

        {/* CONNECTOR 1 */}
        <div className="nlm-diagram__connector" aria-hidden="true">
          <ArrowRight className="nlm-diagram__arrow--desktop" size={24} />
          <ArrowDown className="nlm-diagram__arrow--mobile" size={22} />
        </div>

        {/* CENTER HUB */}
        <div className="nlm-diagram__hub">
          <span className="nlm-diagram__pill nlm-diagram__pill--hub">高額システム不要</span>
          <div className="nlm-diagram__hub-icons" aria-hidden="true">
            <span className="nlm-diagram__brand-badge">
              <Image src="/icons/brand/notebooklm.svg" alt="" width={26} height={26} />
            </span>
            <span className="nlm-diagram__plus">+</span>
            <span className="nlm-diagram__brand-badge">
              <Image src="/icons/brand/gemini.svg" alt="" width={26} height={26} />
            </span>
          </div>
          <h3>今ある道具で仕組み化</h3>
          <ul className="nlm-diagram__guardrails">
            <li>
              <ShieldCheck size={14} aria-hidden="true" />
              <span>個人情報ゼロ</span>
            </li>
            <li>
              <MessageSquareQuote size={14} aria-hidden="true" />
              <span>引用元つき</span>
            </li>
            <li>
              <UserCheck size={14} aria-hidden="true" />
              <span>確認は人</span>
            </li>
          </ul>
        </div>

        {/* CONNECTOR 2 */}
        <div className="nlm-diagram__connector" aria-hidden="true">
          <ArrowRight className="nlm-diagram__arrow--desktop" size={24} />
          <ArrowDown className="nlm-diagram__arrow--mobile" size={22} />
        </div>

        {/* AFTER */}
        <div className="nlm-diagram__col nlm-diagram__col--after">
          <div className="nlm-diagram__col-head">
            <span className="nlm-diagram__pill nlm-diagram__pill--after">AFTER</span>
            <h3>広がる裏方</h3>
          </div>
          <ul className="nlm-diagram__stack">
            <li className="nlm-diagram__item nlm-diagram__item--after nlm-diagram__item--compact">
              <span className="nlm-diagram__item-icon nlm-diagram__item-icon--after" aria-hidden="true">
                <BookOpenCheck size={20} />
              </span>
              <strong>止まらないナレッジ</strong>
            </li>
            <li className="nlm-diagram__item nlm-diagram__item--after nlm-diagram__item--compact">
              <span className="nlm-diagram__item-icon nlm-diagram__item-icon--after" aria-hidden="true">
                <TrendingUp size={20} />
              </span>
              <strong>本業と拡大に集中</strong>
            </li>
            <li className="nlm-diagram__item nlm-diagram__item--after nlm-diagram__item--compact">
              <span className="nlm-diagram__item-icon nlm-diagram__item-icon--after" aria-hidden="true">
                <Building2 size={20} />
              </span>
              <strong>次チームへ横展開</strong>
            </li>
          </ul>
          <div className="nlm-diagram__workspace-note">
            <Image src="/icons/brand/google-workspace.svg" alt="" width={18} height={18} />
            <span>Googleのまま開始</span>
          </div>
        </div>
      </div>

      {variant === "detailed" && (
        <div className="nlm-diagram__sample" aria-label="架空の就業規則を使った質問と回答のイメージ">
          <div className="nlm-diagram__sample-head">
            <span className="nlm-diagram__sample-badge">
              <Sparkles size={13} aria-hidden="true" />
              架空ルールでの画面イメージ
            </span>
            <span className="nlm-diagram__sample-note">※実際の社内情報ではなく、イメージ用のサンプルです</span>
          </div>
          <div className="nlm-diagram__sample-grid">
            <div className="nlm-diagram__bubble nlm-diagram__bubble--q">
              <span className="nlm-diagram__bubble-label">質問（スタッフ）</span>
              <p>「有給申請の締切と、例外ルールを3行で教えてください。」</p>
            </div>
            <div className="nlm-diagram__bubble nlm-diagram__bubble--a">
              <span className="nlm-diagram__bubble-label">NotebookLM の整理例（引用元つき）</span>
              <ol>
                <li>
                  <span>毎月20日までに社内フォームから提出します。</span>
                  <mark>[就業規則 p.14]</mark>
                </li>
                <li>
                  <span>当日の体調不良は、始業前に連絡すれば事後申請できます。</span>
                  <mark>[就業規則 p.15]</mark>
                </li>
                <li>
                  <span>人員配置に関わる例外や最終承認は、管理者が確認します。</span>
                  <mark>[運用メモ p.3]</mark>
                </li>
              </ol>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
