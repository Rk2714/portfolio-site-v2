"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, BookOpenCheck, Mic, Sparkles, Workflow } from "lucide-react";
import { trackEvent } from "../../../lib/analytics";
import { LINE_PREFILL_MESSAGES } from "../../../lib/line/config";
import ConsultationButton from "./ConsultationButton";
import { ConcernIllustration } from "./Visuals";

type ConcernId = "copy" | "calendar" | "folder" | "sprout";
type ComboIcon = "mic" | "workflow" | "book" | "sparkles";
type ComboTool = { label: string; brandIcon?: string; lineIcon?: "mic" | "workflow" };

const concernPrefills: Record<ConcernId, string> = {
  copy: LINE_PREFILL_MESSAGES.concernCopy,
  calendar: LINE_PREFILL_MESSAGES.concernCalendar,
  folder: LINE_PREFILL_MESSAGES.concernFolder,
  sprout: LINE_PREFILL_MESSAGES.concernSprout,
};

type SwitchItem = {
  id: ConcernId;
  scene: string;
  concernHeading: string;
  concernCopy: string;
  comboIcon: ComboIcon;
  comboLabel: string;
  comboHeading: string;
  comboCopy: string;
  tools: ComboTool[];
  caseIndustry: string;
  caseOutcome: string;
};

const switchItems: SwitchItem[] = [
  {
    id: "copy",
    scene: "転記",
    concernHeading: "同じ情報を何度も入力",
    concernCopy: "記録・請求・集計で、同じ内容を打ち直している。",
    comboIcon: "mic",
    comboLabel: "音声から記録",
    comboHeading: "録音＋AIで、記録の下書きづくり",
    comboCopy: "会議や面談の録音とAIを組み合わせ、記録の下書きをつくります。人は内容を確認して整えるだけです。",
    tools: [
      { label: "PLAUD Note", lineIcon: "mic" },
      { label: "Gemini", brandIcon: "/icons/brand/gemini.svg" },
    ],
    caseIndustry: "福祉の現場",
    caseOutcome: "記録のどこに手間がかかるかを整理。",
  },
  {
    id: "calendar",
    scene: "月末",
    concernHeading: "月末の数字が見えにくい",
    concernCopy: "数字をそろえるだけで時間がかかり、作業が月末に集中する。",
    comboIcon: "workflow",
    comboLabel: "定型事務の自動化",
    comboHeading: "定型作業＋自動化",
    comboCopy: "請求・集計・転記など、決まった流れと自動化を組み合わせ、小さな範囲から進めます。例外は人が見ます。",
    tools: [
      { label: "Google Workspace", brandIcon: "/icons/brand/google-workspace.svg" },
      { label: "ノーコードツール", lineIcon: "workflow" },
    ],
    caseIndustry: "レジャー施設",
    caseOutcome: "受付から精算までを扱える仕組みに。",
  },
  {
    id: "folder",
    scene: "引き継ぎ",
    concernHeading: "資料の場所がバラバラ",
    concernCopy: "分かる人が限られ、担当者が休むと探すのに時間がかかる。",
    comboIcon: "book",
    comboLabel: "社内資料から探す",
    comboHeading: "資料＋AIで、根拠のある答え",
    comboCopy: "マニュアルや過去の資料とAIを組み合わせ、根拠を示して答えます。調べ直しの手間が減ります。",
    tools: [
      { label: "NotebookLM", brandIcon: "/icons/brand/notebooklm.svg" },
      { label: "Gemini", brandIcon: "/icons/brand/gemini.svg" },
    ],
    caseIndustry: "建設業",
    caseOutcome: "業務の見直しをスタッフ育成と並行して進行。",
  },
  {
    id: "sprout",
    scene: "定着",
    concernHeading: "AIを仕事に組み込めない",
    concernCopy: "使う場面が決まらず、職員が使い続けられない。",
    comboIcon: "sparkles",
    comboLabel: "今ある道具の中のAI",
    comboHeading: "今ある道具＋AIで、手順のまま使う",
    comboCopy: "スプレッドシートや会計ソフトのAI機能と現場の手順を組み合わせ、慣れた道具のまま使います。",
    tools: [
      { label: "Google Workspace", brandIcon: "/icons/brand/google-workspace.svg" },
      { label: "MoneyForward", brandIcon: "/icons/brand/moneyforward.svg" },
      { label: "Excel", brandIcon: "/icons/brand/excel.svg" },
    ],
    caseIndustry: "医療・介護の現場",
    caseOutcome: "取り組む業務に合わせてAIの使い方を整理。",
  },
];

function renderComboIcon(icon: ComboIcon) {
  switch (icon) {
    case "mic":
      return <Mic size={18} aria-hidden="true" />;
    case "workflow":
      return <Workflow size={18} aria-hidden="true" />;
    case "book":
      return <BookOpenCheck size={18} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles size={18} aria-hidden="true" />;
  }
}

export default function ConcernSwitcher() {
  const [activeId, setActiveId] = useState<ConcernId>("copy");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = switchItems.find((item) => item.id === activeId) ?? switchItems[0];

  function selectConcern(item: SwitchItem) {
    setActiveId(item.id);
    trackEvent("concern_tab_click", {
      page_type: "home",
      category: item.scene,
      position: item.id,
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % switchItems.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + switchItems.length) % switchItems.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = switchItems.length - 1;
    if (nextIndex === -1) return;

    event.preventDefault();
    const nextItem = switchItems[nextIndex];
    selectConcern(nextItem);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="refresh-switcher">
      <div className="refresh-switcher__tabs" role="tablist" aria-label="よくある困りごと">
        {switchItems.map((item, index) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`concern-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`concern-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className="refresh-switcher__tab"
              onClick={() => selectConcern(item)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {item.scene}
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        role="tabpanel"
        id={`concern-panel-${active.id}`}
        aria-labelledby={`concern-tab-${active.id}`}
        className="refresh-switcher__panel"
      >
        <div className="refresh-switcher__problem">
          <ConcernIllustration kind={active.id} label={`${active.scene}の場面`} />
          <p className="refresh-switcher__eyebrow">よくある困りごと</p>
          <h3>{active.concernHeading}</h3>
          <p>{active.concernCopy}</p>
        </div>

        <div className="refresh-switcher__solution">
          <p className="refresh-switcher__eyebrow">
            {renderComboIcon(active.comboIcon)}
            <span>{active.comboLabel}</span>
          </p>
          <h3>{active.comboHeading}</h3>
          <p>{active.comboCopy}</p>
          <p className="refresh-trend__tool">
            組み合わせ：
            {active.tools.map((t, i) => (
              <span key={t.label} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                {i > 0 ? "＋ " : ""}
                {t.brandIcon ? (
                  <Image className="refresh-trend__tool-icon" src={t.brandIcon} alt="" width={16} height={16} />
                ) : t.lineIcon === "mic" ? (
                  <Mic className="refresh-trend__tool-icon refresh-trend__tool-icon--lucide" size={14} aria-hidden="true" />
                ) : (
                  <Workflow className="refresh-trend__tool-icon refresh-trend__tool-icon--lucide" size={14} aria-hidden="true" />
                )}
                {t.label}
              </span>
            ))}
          </p>
          <div className="refresh-switcher__example">
            <span className="refresh-switcher__example-label">関連する対応事例（匿名・{active.caseIndustry}）</span>
            <p>{active.caseOutcome}</p>
          </div>
          <div className="refresh-switcher__cta">
            <ConsultationButton
              position={`home_switcher_${active.id}`}
              prefillMessage={concernPrefills[active.id]}
            />
            {active.id === "folder" ? (
              <Link className="refresh-switcher__guide-link" href="/guides/notebooklm-backoffice">
                NotebookLM 3つの使い方ガイドを見る
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
