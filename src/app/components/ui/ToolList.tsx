import SectionHeading from "./SectionHeading";

// 対応ツール：実績があるものだけを載せる（2026-12-12本人決定）。
// 得意3つ（Gemini／Google Workspace／ChatGPT）を先に目立たせる。
// ノーコード系（n8n・Zapierなど）は習得済みだが実績で分けるため、
// ツール名ではなく「相談も受け付けています」の一文に留める。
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
        </div>
        <p className="refresh-tools-list__note">業務自動化（n8n・Zapierなどノーコード）の相談も受け付けています。</p>
      </div>
    </section>
  );
}
