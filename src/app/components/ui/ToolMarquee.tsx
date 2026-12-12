const tools = ["ChatGPT", "Google Workspace", "LINE公式アカウント", "Excel・スプレッドシート", "会計ソフト"];

export default function ToolMarquee() {
  return (
    <section className="refresh-tools" aria-labelledby="tools-title">
      <div className="refresh-shell refresh-tools__inner">
        <h2 id="tools-title">対応ツール<span>（仮）</span></h2>
        <div className="refresh-tools__window">
          <div className="refresh-tools__track">
            <ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            <ul aria-hidden="true">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
