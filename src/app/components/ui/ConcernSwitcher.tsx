"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarClock,
  Copy,
  FolderSearch,
  Mic,
  Sparkles,
  Sprout,
  Workflow,
} from "lucide-react";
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
    concernHeading: "同じ内容を何度も入力",
    concernCopy: "記録・請求・集計の打ち直し",
    comboIcon: "mic",
    comboLabel: "音声→記録",
    comboHeading: "録音＋AIで下書き",
    comboCopy: "録音から下書き作成。人は確認だけ。",
    tools: [
      { label: "PLAUD Note", lineIcon: "mic" },
      { label: "Gemini", brandIcon: "/icons/brand/gemini.svg" },
    ],
    caseIndustry: "福祉の現場",
    caseOutcome: "記録の詰まり箇所を整理",
  },
  {
    id: "calendar",
    scene: "月末",
    concernHeading: "月末に作業が集中",
    concernCopy: "数字合わせに時間がかかる",
    comboIcon: "workflow",
    comboLabel: "定型を自動化",
    comboHeading: "定型作業を自動化",
    comboCopy: "決まった転記を自動化。例外は人が確認。",
    tools: [
      { label: "Google Workspace", brandIcon: "/icons/brand/google-workspace.svg" },
      { label: "ノーコードツール", lineIcon: "workflow" },
    ],
    caseIndustry: "レジャー施設",
    caseOutcome: "受付〜精算を一貫化",
  },
  {
    id: "folder",
    scene: "引き継ぎ",
    concernHeading: "資料が見つからない",
    concernCopy: "担当が休むと業務が止まる",
    comboIcon: "book",
    comboLabel: "資料から検索",
    comboHeading: "資料＋AIで即回答",
    comboCopy: "社内資料から根拠つきで即回答。",
    tools: [
      { label: "NotebookLM", brandIcon: "/icons/brand/notebooklm.svg" },
      { label: "Gemini", brandIcon: "/icons/brand/gemini.svg" },
    ],
    caseIndustry: "建設業",
    caseOutcome: "業務見直しと育成を並行",
  },
  {
    id: "sprout",
    scene: "定着",
    concernHeading: "AIが定着しない",
    concernCopy: "使う場面が決まっていない",
    comboIcon: "sparkles",
    comboLabel: "今ある道具で",
    comboHeading: "慣れた道具のままAI",
    comboCopy: "Excelや会計ソフトの中でそのまま活用。",
    tools: [
      { label: "Google Workspace", brandIcon: "/icons/brand/google-workspace.svg" },
      { label: "MoneyForward", brandIcon: "/icons/brand/moneyforward.svg" },
      { label: "Excel", brandIcon: "/icons/brand/excel.svg" },
    ],
    caseIndustry: "医療・介護の現場",
    caseOutcome: "業務に合うAI活用を整理",
  },
];

function renderTabIcon(id: ConcernId) {
  switch (id) {
    case "copy":
      return <Copy size={17} aria-hidden="true" />;
    case "calendar":
      return <CalendarClock size={17} aria-hidden="true" />;
    case "folder":
      return <FolderSearch size={17} aria-hidden="true" />;
    case "sprout":
      return <Sprout size={17} aria-hidden="true" />;
  }
}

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
              {renderTabIcon(item.id)}
              <span>{item.scene}</span>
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
          <p className="refresh-switcher__eyebrow">課題</p>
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
          <p className="refresh-trend__tool" aria-label="使用する道具の組み合わせ">
            {active.tools.map((t, i) => (
              <span key={t.label} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                {i > 0 ? <span className="refresh-tool-plus" aria-hidden="true">+</span> : null}
                <span className="refresh-tool-pill">
                  {t.brandIcon ? (
                    <Image className="refresh-trend__tool-icon" src={t.brandIcon} alt="" width={16} height={16} />
                  ) : t.lineIcon === "mic" ? (
                    <Mic className="refresh-trend__tool-icon refresh-trend__tool-icon--lucide" size={14} aria-hidden="true" />
                  ) : (
                    <Workflow className="refresh-trend__tool-icon refresh-trend__tool-icon--lucide" size={14} aria-hidden="true" />
                  )}
                  <span>{t.label}</span>
                </span>
              </span>
            ))}
          </p>
          <div className="refresh-switcher__example">
            <span className="refresh-switcher__example-label">事例｜{active.caseIndustry}</span>
            <p>{active.caseOutcome}</p>
          </div>
          <div className="refresh-switcher__cta">
            <ConsultationButton
              position={`home_switcher_${active.id}`}
              prefillMessage={concernPrefills[active.id]}
            />
            {active.id === "folder" ? (
              <Link className="refresh-switcher__guide-link" href="/guides/notebooklm-backoffice">
                NotebookLMガイド
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
