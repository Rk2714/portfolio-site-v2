"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail } from "lucide-react";
import { getPageType, trackEvent } from "../../../lib/analytics";
import { siteContacts } from "../../../lib/site-data";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function BusinessInquiry() {
  const pathname = usePathname();
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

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
        <span>法人向けフォームで相談する</span>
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
          <p>
            フォームから送信できます。24時間以内に日程と支払い方法を連絡します。患者・利用者などの個人情報の記載はお控えください。
          </p>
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
          <label>
            困りごと
            <textarea
              name="issue"
              rows={4}
              maxLength={1000}
              required
              disabled={status === "submitting"}
            />
          </label>
          <label>
            希望日時
            <input
              name="preferredDate"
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
