"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Share2 } from "lucide-react";
import { trackEvent } from "../../lib/analytics";

interface Props {
  text: string;
  shareUrl: string;
  postId: string;
  postTitle: string;
  category: string;
  guestName: string;
}

export default function GuestShareSnippet({
  text,
  shareUrl,
  postId,
  postTitle,
  category,
  guestName,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    trackEvent("share_click", {
      page_type: "media_post",
      post_id: postId,
      post_title: postTitle,
      category,
      position: "guest_share_snippet",
      share_type: "copy",
      guest_name: guestName,
    });

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const encodedMessage = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(shareUrl);
  const xIntentText = encodeURIComponent(text.replace(shareUrl, "").trim());

  return (
    <div className="guest-share-card">
      <div className="guest-share-card__head">
        <p className="guest-feature-eyebrow">SHARE KIT FOR GUEST &amp; LISTENERS</p>
        <h3>そのままSNSやLINEで紹介できます</h3>
        <p>
          ご出演いただいたゲストさまも、応援したいリスナーの方も。文章とリンクを1タップでコピーしてご活用いただけます。
        </p>
      </div>

      <div className="guest-share-card__preview" aria-label="紹介文プレビュー">
        <p>{text}</p>
      </div>

      <div className="guest-share-card__actions">
        <button
          type="button"
          onClick={handleCopy}
          className="guest-share-card__btn guest-share-card__btn--primary"
        >
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied ? "コピーしました" : "紹介文とURLをコピー"}
        </button>

        <a
          href={`https://twitter.com/intent/tweet?text=${xIntentText}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="guest-share-card__btn"
          onClick={() => {
            trackEvent("share_click", {
              page_type: "media_post",
              post_id: postId,
              post_title: postTitle,
              category,
              position: "guest_share_snippet",
              share_type: "x",
              guest_name: guestName,
            });
          }}
        >
          <Share2 size={15} aria-hidden="true" />
          Xで投稿する
        </a>

        <a
          href={`https://line.me/R/msg/text?${encodedMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="guest-share-card__btn"
          onClick={() => {
            trackEvent("share_click", {
              page_type: "media_post",
              post_id: postId,
              post_title: postTitle,
              category,
              position: "guest_share_snippet",
              share_type: "line",
              guest_name: guestName,
            });
          }}
        >
          <ExternalLink size={15} aria-hidden="true" />
          LINEで送る
        </a>
      </div>
    </div>
  );
}
