import { FileText } from "lucide-react";

const memoBlocks = [
  {
    num: "01",
    label: "いま一番詰まっている所",
    body: "日々の記録を紙・Excel・請求ソフトへ何度も打ち直しており、月末に集計が集中している。",
  },
  {
    num: "02",
    label: "まず試す最小の一手",
    body: "面談・申し送りの録音＋Geminiで記録の下書きを作り、人が確認して整える手順を1週間だけ試す。",
  },
  {
    num: "03",
    label: "いまやらなくていいこと",
    body: "高額な専用システムの導入や、全スタッフ・全業務への一斉切り替え。",
  },
  {
    num: "04",
    label: "次の選択肢（必要な場合のみ）",
    body: "① このメモだけで社内運用する　② 90分実践で一緒に設定（10,000円・税込）　③ チーム定着なら法人伴走（月1回〜）",
  },
];

export default function PolicyMemoSample({ compact = false }: { compact?: boolean }) {
  return (
    <figure
      className={`refresh-memo-sample${compact ? " refresh-memo-sample--compact" : ""}`}
      aria-label="初回AI活用相談でお渡しする方針メモのサンプル見本（架空の想定ケース）"
    >
      <div className="refresh-memo-sample__head">
        <span className="refresh-memo-sample__tag">
          <FileText size={14} aria-hidden="true" />
          サンプル見本（架空例・個人情報なし）
        </span>
        <h3>初回AI活用相談 方針メモ</h3>
        <dl className="refresh-memo-sample__meta">
          <div>
            <dt>対象</dt>
            <dd>小規模事業所（想定例）</dd>
          </div>
          <div>
            <dt>テーマ</dt>
            <dd>日々の記録と月末集計</dd>
          </div>
          <div>
            <dt>所要</dt>
            <dd>60分</dd>
          </div>
        </dl>
      </div>

      <div className="refresh-memo-sample__grid">
        {memoBlocks.map((block) => (
          <div className="refresh-memo-sample__item" key={block.num}>
            <p className="refresh-memo-sample__label">
              <span>{block.num}</span>
              {block.label}
            </p>
            <p className="refresh-memo-sample__body">{block.body}</p>
          </div>
        ))}
      </div>

      <figcaption className="refresh-memo-sample__foot">
        ※ 実際の相談では、お伺いした業務に合わせて1枚に整理してお渡しします。相談だけで終了しても問題ありません。
      </figcaption>
    </figure>
  );
}
