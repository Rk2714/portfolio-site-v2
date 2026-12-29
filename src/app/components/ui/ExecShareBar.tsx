"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { trackEvent } from "../../../lib/analytics";
import { SHARE_SITE_URL } from "../../../lib/site-config";
import LineBrandIcon from "./LineBrandIcon";

export interface ExecShareBarProps {
  placement: "home_notebooklm" | "home_pricing" | "yohaku_result";
  targetGuidePath?: string;
  heading?: string;
  description?: string;
  compact?: boolean;
}

const DEFAULT_HEADING = "事務局へ「見てみて」と送る";

export default function ExecShareBar({
  placement,
  targetGuidePath = "/guides/notebooklm-backoffice",
  heading = DEFAULT_HEADING,
  description,
  compact = false,
}: ExecShareBarProps) {
  const [copied, setCopied] = useState(false);

  const normalizedPath = targetGuidePath.startsWith("/") ? targetGuidePath : `/${targetGuidePath}`;
  const shareUrl = `${SHARE_SITE_URL}${normalizedPath}?from=exec_share`;
  const shareMessage = [
    "お疲れさまです。今ある道具とNotebookLMで、事務や引き継ぎを小さく楽にする支援をしている沖縄のYazirusiさんのページです。",
    "大きなシステム入替なしで試せるみたいなので、うちの業務で使えそうか一度見てもらえますか？",
    shareUrl,
  ].join("\n");

  const lineShareUrl = `https://line.me/R/share?text=${encodeURIComponent(shareMessage)}`;
  const mailSubject = "【共有】今ある道具で事務・引き継ぎを整える例（Yazirusi）";
  const mailShareUrl = `mailto:?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(shareMessage)}`;

  function trackShare(shareType: "exec_share_line" | "exec_share_mail" | "exec_share_copy") {
    trackEvent("share_click", {
      page_type: "home",
      position: placement,
      share_type: shareType,
    });
  }

  async function handleCopy() {
    trackShare("exec_share_copy");
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareMessage);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = shareMessage;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  return (
    <aside
      className={`exec-share${compact ? " exec-share--compact" : ""}`}
      aria-label="事務局・担当者への共有ボタン"
    >
      <div className="exec-share__copy">
        {!compact && (
          <p className="exec-share__eyebrow">
            <Send size={14} aria-hidden="true" />
            社内共有用
          </p>
        )}
        <h4 className="exec-share__heading">
          {compact && <Send size={15} aria-hidden="true" />}
          <span>{heading}</span>
        </h4>
        {description && <p className="exec-share__desc">{description}</p>}
      </div>
      <div className="exec-share__actions">
        <a
          href={lineShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LINEで事務局へ送る"
          className="exec-share__btn exec-share__btn--line"
          onClick={() => trackShare("exec_share_line")}
        >
          <LineBrandIcon variant="inverse" size={18} />
          <span>LINE</span>
        </a>
        <a
          href={mailShareUrl}
          aria-label="メールで事務局へ送る"
          className="exec-share__btn exec-share__btn--mail"
          onClick={() => trackShare("exec_share_mail")}
        >
          <Mail size={16} aria-hidden="true" />
          <span>メール</span>
        </a>
        <button
          type="button"
          aria-label="紹介文とURLをコピー"
          className="exec-share__btn exec-share__btn--copy"
          onClick={handleCopy}
          aria-live="polite"
        >
          {copied ? (
            <>
              <Check size={16} aria-hidden="true" />
              <span>済</span>
            </>
          ) : (
            <>
              <Copy size={16} aria-hidden="true" />
              <span>コピー</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
