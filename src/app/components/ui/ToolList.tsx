import Image from "next/image";
import { Code, Mic, Workflow } from "lucide-react";
import SectionHeading from "./SectionHeading";

// 対応ツール：実績があるものだけを載せる（2026-12-12本人決定）。
// 得意3つはこの順番：Gemini／Google Workspace／ChatGPT。
// Google WorkspaceとGPTの組み合わせで実績あり。MoneyForward・NotebookLM・
// 公式LINEは余裕。Google Workspaceに関することは全部大丈夫（カレンダー含む）。
// ノーコード系は本人追加回答（2026-12-12 22:30）：n8n・Zapier・Make・Difyの
// 4つで対応可。2026-12-16の依頼により個別のツール名とロゴアイコン付きで表示。
// Copilotは「対応可（要相談）」として区別。PLAUD Noteは実績ありとして
// 「録音からの整理」に分けて載せる。
//
// アイコン（2026-12-13本人承認で公式アイコン化）：
// public/icons/brand/ 配下のSVGは、各社の公式ブランドアセットまたは
// Simple Icons（CC0）の公式に近いSVGを、色・形を変えずにそのまま使ったもの。
// 色は変えず、形も崩さず、チップの枠・背景・文字は今のデザインのまま。
// Google Workspaceは専用の三角マークをクリーンなSVGで取得できなかったため、
// Google公式の「G」マークを使っている（Gmailのアイコンを誤って使うことは避けた）。
// PLAUD Noteは公式のマークをクリーンなSVGで取得できなかったため、線画（Mic）のまま。
// ノーコードツールは特定の製品名を出さないため、線画（Workflow）のまま。
// 勝手に似せたロゴは作っていない。
// 開発ツールは2026-12-19本人指示で自動化ツールの付近に追加：
// Claude Code・Codex・Antigravity。現場で使う小さな仕組みづくりに使う。
// 公式アイコンは使わず線画（Code）のまま。詳しくは下の「開発の対応」セクション。
type ToolItem = {
  name: string;
  brandIcon?: string;
  lineIcon?: "mic" | "workflow" | "code";
};

const favoriteTools: ToolItem[] = [
  { name: "Gemini", brandIcon: "/icons/brand/gemini.svg" },
  { name: "Google Workspace", brandIcon: "/icons/brand/google-workspace.svg" },
  { name: "ChatGPT", brandIcon: "/icons/brand/chatgpt.svg" },
];
const provenTools: ToolItem[] = [
  { name: "Claude", brandIcon: "/icons/brand/claude.svg" },
  { name: "NotebookLM", brandIcon: "/icons/brand/notebooklm.svg" },
  { name: "LINE公式アカウント", brandIcon: "/icons/brand/line.svg" },
  { name: "MoneyForward", brandIcon: "/icons/brand/moneyforward.svg" },
  { name: "Canva", brandIcon: "/icons/brand/canva.svg" },
  { name: "Figma", brandIcon: "/icons/brand/figma.svg" },
  { name: "PowerPoint", brandIcon: "/icons/brand/powerpoint.svg" },
  { name: "Word", brandIcon: "/icons/brand/word.svg" },
  { name: "Excel（マクロ含む）", brandIcon: "/icons/brand/excel.svg" },
];
const recordingTools: ToolItem[] = [{ name: "PLAUD Note", lineIcon: "mic" }];
const automationTools: ToolItem[] = [
  { name: "Make", brandIcon: "/icons/brand/make.svg" },
  { name: "Zapier", brandIcon: "/icons/brand/zapier.svg" },
  { name: "n8n", brandIcon: "/icons/brand/n8n.svg" },
  { name: "Dify", brandIcon: "/icons/brand/dify.svg" },
];
const devTools: ToolItem[] = [
  { name: "Claude Code", lineIcon: "code" },
  { name: "Codex", lineIcon: "code" },
  { name: "Antigravity", lineIcon: "code" },
];
const consultTools: ToolItem[] = [{ name: "Copilot", brandIcon: "/icons/brand/copilot.svg" }];

function ToolChip({ tool, tone }: { tool: ToolItem; tone?: string }) {
  return (
    <li className={`refresh-chip${tone ? ` ${tone}` : ""}`}>
      {tool.brandIcon ? (
        <Image className="refresh-chip__icon" src={tool.brandIcon} alt="" width={20} height={20} />
      ) : tool.lineIcon === "mic" ? (
        <Mic className="refresh-chip__icon refresh-chip__icon--lucide" size={16} aria-hidden="true" />
      ) : tool.lineIcon === "code" ? (
        <Code className="refresh-chip__icon refresh-chip__icon--lucide" size={16} aria-hidden="true" />
      ) : (
        <Workflow className="refresh-chip__icon refresh-chip__icon--lucide" size={16} aria-hidden="true" />
      )}
      {tool.name}
    </li>
  );
}

export default function ToolList() {
  return (
    <section className="refresh-section" aria-labelledby="tools-title">
      <div className="refresh-shell" data-reveal>
        <SectionHeading id="tools-title">対応ツール</SectionHeading>
        <p className="refresh-tools-list__lead">今お使いの道具で、手間を減らせる所から進めます。新しい道具を入れる前に、今ある道具でできることを確認します。</p>
        <div className="refresh-tools-list">
          <div>
            <p className="refresh-tools-list__label">特にお手伝いできるもの</p>
            <ul>{favoriteTools.map((tool) => <ToolChip key={tool.name} tool={tool} tone="refresh-chip--favorite" />)}</ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">対応実績のあるもの</p>
            <ul>{provenTools.map((tool) => <ToolChip key={tool.name} tool={tool} />)}</ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">録音からの整理（実績あり）</p>
            <ul>{recordingTools.map((tool) => <ToolChip key={tool.name} tool={tool} />)}</ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">業務自動化・ノーコード</p>
            <ul>{automationTools.map((tool) => <ToolChip key={tool.name} tool={tool} />)}</ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">開発ツール（小さな仕組みづくり）</p>
            <ul>{devTools.map((tool) => <ToolChip key={tool.name} tool={tool} />)}</ul>
          </div>
          <div>
            <p className="refresh-tools-list__label">対応可（要相談）</p>
            <ul>{consultTools.map((tool) => <ToolChip key={tool.name} tool={tool} tone="refresh-chip--nocode" />)}</ul>
          </div>
        </div>
        <p className="refresh-tools-list__note">業務自動化ツールでの相談も受け付けています。実績の範囲はお問い合わせください。</p>
        <p className="refresh-tools-list__note">表示しているロゴは各社の商標です。Yazirusiは各社の公式パートナーではありません。対応できる道具の紹介です。</p>
      </div>
    </section>
  );
}
