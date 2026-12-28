import { siteContacts } from "../site-data";
import type { LineMessage, OwnerNotification } from "./intent";

const LINE_REPLY_ENDPOINT = "https://api.line.me/v2/bot/message/reply";
const LINE_PROFILE_ENDPOINT = "https://api.line.me/v2/bot/profile";
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM_EMAIL = "Yazirusi 公式LINE通知 <onboarding@resend.dev>";

export async function replyLineMessages(
  replyToken: string,
  messages: LineMessage[],
  accessToken: string,
): Promise<boolean> {
  if (!replyToken || messages.length === 0 || !accessToken) {
    return false;
  }

  try {
    const response = await fetch(LINE_REPLY_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        replyToken,
        messages: messages.slice(0, 5),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("LINE reply API error:", response.status, errorText.slice(0, 300));
      return false;
    }

    return true;
  } catch (error) {
    console.error("Failed to call LINE reply API:", error);
    return false;
  }
}

export async function getLineUserProfile(
  userId: string | undefined,
  accessToken: string,
): Promise<{ displayName: string } | null> {
  if (!userId || !accessToken) {
    return null;
  }

  try {
    const response = await fetch(`${LINE_PROFILE_ENDPOINT}/${encodeURIComponent(userId)}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as { displayName?: unknown };
    if (typeof data.displayName === "string" && data.displayName.trim()) {
      return { displayName: data.displayName.trim() };
    }
    return null;
  } catch {
    return null;
  }
}

export async function unlinkUserRichMenu(
  userId: string | undefined,
  accessToken: string,
): Promise<boolean> {
  if (!userId || !accessToken) {
    return false;
  }

  try {
    const response = await fetch(
      `https://api.line.me/v2/bot/user/${encodeURIComponent(userId)}/richmenu`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );

    if (!response.ok && response.status !== 404) {
      console.error("LINE unlink richmenu error:", response.status);
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export async function notifyOwnerViaResend(
  notification: OwnerNotification,
  profileDisplayName?: string | null,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured; skipping LINE owner notification.");
    return false;
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const senderLabel = profileDisplayName
    ? `${profileDisplayName}（LINE表示名）`
    : notification.userId
      ? `LINEユーザーID: ${notification.userId}`
      : "不明";

  const lines = [
    notification.summary,
    "",
    `種別：${notification.intent}`,
    `優先度：${notification.priority === "high" ? "高（早めの確認推奨）" : "通常"}`,
    `受信日時（JST）：${notification.receivedAtJst}`,
    `送信者：${senderLabel}`,
  ];

  if (notification.receivedText) {
    lines.push("", "【受信本文】", notification.receivedText);
  }

  lines.push(
    "",
    "【返信の下書き案（自動送信はされていません）】",
    notification.replyDraft,
    "",
    "※返信はLINE Official Account Manager（またはスマホの公式LINEアプリ）から内容を確認して送信してください。",
  );

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [siteContacts.email],
        subject: notification.subject,
        text: lines.join("\n"),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("Resend LINE notification error:", response.status, errorText.slice(0, 300));
      return false;
    }

    return true;
  } catch (error) {
    console.error("Failed to send LINE owner notification via Resend:", error);
    return false;
  }
}
