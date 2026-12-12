"use client";

import type { FormEvent } from "react";
import { siteContacts } from "../../../lib/site-data";

export default function BusinessInquiry() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent("初回AI活用相談（法人）");
    const body = encodeURIComponent(`事業所名：${fields.get("organization")}\n返信先：${fields.get("email")}\n\n相談内容：\n${fields.get("message")}`);
    window.location.href = `mailto:${siteContacts.email}?subject=${subject}&body=${body}`;
  }

  return (
    <details className="refresh-inquiry">
      <summary>法人向けフォーム</summary>
      <form onSubmit={openDraft}>
        <p>入力内容をメールの下書きに開きます。確認してから送信してください。患者・利用者などの個人情報の記載はお控えください。</p>
        <label>事業所名<input name="organization" autoComplete="organization" maxLength={100} required /></label>
        <label>返信先メールアドレス<input type="email" name="email" autoComplete="email" maxLength={254} required /></label>
        <label>相談内容<textarea name="message" rows={4} maxLength={500} required /></label>
        <button className="refresh-button refresh-button--secondary" type="submit">メールの下書きを開く</button>
        <p>メールが開かない場合の連絡先 <a href={`mailto:${siteContacts.email}`}>{siteContacts.email}</a></p>
      </form>
    </details>
  );
}
