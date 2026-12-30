"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import {
  BookOpenCheck,
  Building2,
  ChevronDown,
  Clock3,
  Compass,
  FileSpreadsheet,
  GraduationCap,
  Mail,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { getPageType, trackEvent } from "../../../lib/analytics";
import { siteContacts } from "../../../lib/site-data";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

type IssueTemplate = {
  id: string;
  label: string;
  Icon: typeof GraduationCap;
  body: string;
};

const ISSUE_TEMPLATES: readonly IssueTemplate[] = [
  {
    id: "exec_skill",
    label: "経営者のAI習得",
    Icon: GraduationCap,
    body: [
      "代表・管理者自身がAIを学び、資料作成や判断を効率化したいです。",
      "・よく使う道具：（例：Google、Excel、スマホ）",
      "・まず楽にしたいこと：（例：資料づくり、議事録、方針整理）",
    ].join("\n"),
  },
  {
    id: "manual",
    label: "マニュアル・引き継ぎ",
    Icon: BookOpenCheck,
    body: [
      "就業規則やマニュアルをNotebookLM等で整理し、休んでも止まらない体制をつくりたいです。",
      "・対象人数：約〇名",
      "・困っている点：（例：同じ質問が多い、引き継ぎに時間がかかる）",
    ].join("\n"),
  },
  {
    id: "admin",
    label: "請求・集計・転記",
    Icon: FileSpreadsheet,
    body: [
      "月末の請求・集計・転記作業を減らし、今の人数で現場と事務に余白をつくりたいです。",
      "・対象の作業：（例：請求書、シフト、領収書、記録の転記）",
      "・今の道具：（例：Excel、スプレッドシート、会計ソフト）",
    ].join("\n"),
  },
  {
    id: "undecided",
    label: "何から始めるか相談",
    Icon: Compass,
    body: [
      "まだ具体的な内容は決まっていませんが、うちの事業所でAIが活きそうな業務を一緒に整理したいです。",
      "・業種／人数：（例：訪問看護／約10名、中小企業／約15名）",
      "・ご希望のペースやご予算（未定でOK）：",
      "・気になっていること：",
    ].join("\n"),
  },
] as const;

const DATE_QUICK_CHIPS: readonly { label: string; value: string }[] = [
  { label: "平日午前・オンライン", value: "平日 10:00〜12:00（オンライン）" },
  { label: "平日午後・オンライン", value: "平日 13:00〜17:00（オンライン）" },
  { label: "沖縄訪問・平日", value: "訪問希望（沖縄県内・平日）" },
] as const;

export default function BusinessInquiry() {
  const pathname = usePathname();
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [issue, setIssue] = useState("");
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [preferredDate, setPreferredDate] = useState("");

  function applyTemplate(tpl: IssueTemplate) {
    const trimmed = issue.trim();
    const isPresetBody = ISSUE_TEMPLATES.some((item) => item.body === issue);
    if (!trimmed || isPresetBody) {
      setIssue(tpl.body);
    } else if (!issue.includes(tpl.body)) {
      setIssue(`${issue.trimEnd()}\n\n${tpl.body}`.slice(0, 1000));
    }
    setSelectedTemplateId(tpl.id);
  }

  function clearIssue() {
    setIssue("");
    setSelectedTemplateId(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const pageType = getPageType(pathname);

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organization: fields.get("organization"),
          contactName: fields.get("contactName"),
          issue: fields.get("issue"),
          preferredDate: fields.get("preferredDate"),
          email: fields.get("email"),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setErrorMessage(
          data?.error ||
            `送信に失敗しました。お手数ですが ${siteContacts.email} までご連絡ください。`,
        );
        trackEvent("inquiry_form_submit", {
          page_type: pageType,
          category: "error",
          position: "business_inquiry",
        });
        return;
      }

      form.reset();
      setIssue("");
      setSelectedTemplateId(null);
      setPreferredDate("");
      setStatus("success");
      trackEvent("inquiry_form_submit", {
        page_type: pageType,
        category: "success",
        position: "business_inquiry",
      });
    } catch {
      setStatus("error");
      setErrorMessage(
        `通信に失敗しました。時間をおいてお試しいただくか、${siteContacts.email} までご連絡ください。`,
      );
      trackEvent("inquiry_form_submit", {
        page_type: pageType,
        category: "error",
        position: "business_inquiry",
      });
    }
  }

  return (
    <details
      className="refresh-inquiry"
      onToggle={(event) => {
        if (event.currentTarget.open) {
          trackEvent("inquiry_form_open", {
            page_type: getPageType(pathname),
            position: "business_inquiry",
          });
        }
      }}
    >
      <summary className="refresh-inquiry__trigger">
        <Mail size={17} aria-hidden="true" />
        <span>法人フォームで相談</span>
        <ChevronDown className="refresh-inquiry__chevron" size={16} aria-hidden="true" />
      </summary>
      {status === "success" ? (
        <div className="refresh-inquiry__status refresh-inquiry__status--success" role="status">
          <p className="refresh-inquiry__status-title">お問い合わせを受け付けました。</p>
          <p>24時間以内に日程と支払い方法を連絡します。</p>
          <button
            className="refresh-button refresh-button--secondary"
            type="button"
            onClick={() => setStatus("idle")}
          >
            別の内容を送る
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="refresh-inquiry__ref" aria-label="送る前の参考情報">
            <p className="refresh-inquiry__ref-title">参考情報（料金は目安・柔軟に対応します）</p>
            <ul className="refresh-inquiry__ref-list">
              <li>
                <Clock3 size={14} aria-hidden="true" />
                <span>初回相談：60分 5,000円（税込・方針メモ付／相談のみ終了可）</span>
              </li>
              <li>
                <Building2 size={14} aria-hidden="true" />
                <span>法人伴走：月2.5万・5万・10万円（税抜／1か月〜・請求書払い可）</span>
              </li>
              <li>
                <GraduationCap size={14} aria-hidden="true" />
                <span>経営者個別・少人数研修：代表ご本人の実践〜2〜5名研修（90分 27,500円〜）</span>
              </li>
              <li className="refresh-inquiry__ref-flex">
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span><strong>柔軟に対応：</strong>上記は目安です。ご予算・規模・回数・進め方は状況に合わせて調整します</span>
              </li>
              <li>
                <ShieldCheck size={14} aria-hidden="true" />
                <span>24時間以内に返信／患者・利用者などの個人情報は記入不要</span>
              </li>
            </ul>
          </div>
          <label>
            事業所名
            <input
              name="organization"
              autoComplete="organization"
              maxLength={100}
              required
              disabled={status === "submitting"}
            />
          </label>
          <label>
            担当者名
            <input
              name="contactName"
              autoComplete="name"
              maxLength={100}
              required
              disabled={status === "submitting"}
            />
          </label>
          <div className="refresh-inquiry__templates">
            <div className="refresh-inquiry__tpl-head">
              <label htmlFor="business-inquiry-issue">
                困りごと（下のひな形をタップで自動入力）
              </label>
              {issue ? (
                <button
                  type="button"
                  className="refresh-inquiry__clear"
                  onClick={clearIssue}
                  disabled={status === "submitting"}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  クリア
                </button>
              ) : null}
            </div>
            <div
              className="refresh-inquiry__tpl-grid"
              role="group"
              aria-label="困りごとテンプレート"
            >
              {ISSUE_TEMPLATES.map((tpl) => {
                const active = selectedTemplateId === tpl.id;
                const Icon = tpl.Icon;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    className={`refresh-inquiry__tpl-btn${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    disabled={status === "submitting"}
                    onClick={() => applyTemplate(tpl)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{tpl.label}</span>
                  </button>
                );
              })}
            </div>
            <textarea
              id="business-inquiry-issue"
              name="issue"
              rows={5}
              maxLength={1000}
              required
              value={issue}
              onChange={(event) => {
                const next = event.target.value;
                setIssue(next);
                if (!next.trim()) setSelectedTemplateId(null);
              }}
              placeholder="上のボタンから近いものを選ぶか、気になっている作業を単語だけでもご記入ください"
              disabled={status === "submitting"}
            />
          </div>
          <label>
            希望日時
            <div className="refresh-inquiry__date-chips" role="group" aria-label="希望日時の候補">
              {DATE_QUICK_CHIPS.map((chip) => {
                const active = preferredDate === chip.value;
                return (
                  <button
                    key={chip.value}
                    type="button"
                    className={`refresh-inquiry__date-chip${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    disabled={status === "submitting"}
                    onClick={() => setPreferredDate(chip.value)}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
            <input
              name="preferredDate"
              value={preferredDate}
              onChange={(event) => setPreferredDate(event.target.value)}
              placeholder="例：来週の平日 10:00〜16:00 など"
              maxLength={200}
              required
              disabled={status === "submitting"}
            />
          </label>
          <label>
            連絡先（メールアドレス）
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              required
              disabled={status === "submitting"}
            />
          </label>
          {status === "error" && (
            <p className="refresh-inquiry__status refresh-inquiry__status--error" role="alert">
              {errorMessage}
            </p>
          )}
          <button
            className="refresh-button refresh-button--secondary"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "送信中…" : "送信する"}
          </button>
          <p>
            送信できない場合の連絡先{" "}
            <a href={`mailto:${siteContacts.email}`}>{siteContacts.email}</a>
          </p>
        </form>
      )}
    </details>
  );
}
