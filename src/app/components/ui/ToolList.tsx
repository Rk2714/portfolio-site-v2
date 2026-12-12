import SectionHeading from "./SectionHeading";

// 対応ツール：実績があるものだけを載せる（2026-12-12本人決定）。
// 得意3つはこの順番：Gemini／Google Workspace／ChatGPT。
// Google WorkspaceとGPTの組み合わせで実績あり。MoneyForward・NotebookLM・
// 公式LINEは余裕。Google Workspaceに関することは全部大丈夫（カレンダー含む）。
// ノーコード系は本人追加回答（2026-12-12 22:30）：n8n・Zapier・Make・Difyの
// 4つで対応可。ただしサイト表示は相手が分からないためツール名を並べず
// 「ノーコードツール」の表現にする。名前はllms.txtなど裏側にのみ入れる。
// Copilotは「対応可（要相談）」として区別。PLAUD Noteは実績ありとして
// 「録音からの整理」に分けて載せる。
const favoriteTools = ["Gemini", "Google Workspace", "ChatGPT"];
const provenTools = [
  "Claude",
  "NotebookLM",
  "LINE公式アカウント",
  "MoneyForward",
  "Canva",
  "Figma",
  "PowerPoint",
  "Word",
  "Excel（マクロ含む）",
];
const recordingTools = ["PLAUD Note"];
const consultTools = ["Copilot"];

export default function ToolList() {
  return (
    <section className="refresh-section" aria-labelledby="tools-title">
      <div className="refresh-shell" data-reveal>
        <SectionHeading id="tools-title">対応ツール</SectionHeading>
        <p className="refresh-tools-list__lead">今お使いの道具で、手間を減らせる所から進めます。新しい道具を入れる前に、今ある道具でできることを確認します。</p>
        <div className="refresh-tools-list">
          <div>
            <p className="refresh-tools-list__label">特にお手伝いできるもの</p>
            <ul>{favoriteTools.map((tool) => <li className="refresh-chip refresh-chip--favorite" key={tool}>{tool}</li>)}</ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">対応実績のあるもの</p>
            <ul>{provenTools.map((tool) => <li className="refresh-chip" key={tool}>{tool}</li>)}</ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">録音からの整理（実績あり）</p>
            <ul>{recordingTools.map((tool) => <li className="refresh-chip" key={tool}>{tool}</li>)}</ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">業務自動化の相談も可</p>
            <ul><li className="refresh-chip refresh-chip--nocode">ノーコードツール</li></ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">対応可（要相談）</p>
            <ul>{consultTools.map((tool) => <li className="refresh-chip refresh-chip--nocode" key={tool}>{tool}</li>)}</ul>
          </div>
        </div>
        <p className="refresh-tools-list__note">業務自動化ツールでの相談も受け付けています。実績の範囲はお問い合わせください。</p>
      </div>
    </section>
  );
}
