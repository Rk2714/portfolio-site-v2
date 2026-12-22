import { NextResponse } from "next/server";
import { siteContacts } from "../../../lib/site-data";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM_EMAIL = "Yazirusi お問い合わせ <onboarding@resend.dev>";

function cleanSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

function cleanMultiLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "送信データの形式が正しくありません。" },
        { status: 400 },
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "送信データの読み取りに失敗しました。" },
      { status: 400 },
    );
  }

  const organization = cleanSingleLine(body.organization, 100);
  const contactName = cleanSingleLine(body.contactName, 100);
  const issue = cleanMultiLine(body.issue, 1000);
  const preferredDate = cleanSingleLine(body.preferredDate, 200);
  const email = cleanSingleLine(body.email, 254);

  if (!organization || !contactName || !issue || !preferredDate || !email) {
    return NextResponse.json(
      { error: "必須項目をすべて入力してください。" },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "メールアドレスの形式をご確認ください。" },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      {
        error: `ただいまフォーム送信の準備中です。お手数ですが ${siteContacts.email} までメールでお問い合わせください。`,
      },
      { status: 503 },
    );
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const text = [
    "法人向けフォームからお問い合わせがありました。",
    "",
    `事業所名：${organization}`,
    `担当者名：${contactName}`,
    `連絡先メールアドレス：${email}`,
    `希望日時：${preferredDate}`,
    "",
    "困りごと：",
    issue,
  ].join("\n");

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
        reply_to: email,
        subject: `【法人向け相談】${organization}（${contactName} 様）`,
        text,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("Resend API error:", response.status, errorText);
      return NextResponse.json(
        {
          error: `送信に失敗しました。時間をおいてお試しいただくか、${siteContacts.email} までメールでご連絡ください。`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to send inquiry via Resend:", error);
    return NextResponse.json(
      {
        error: `送信中に通信エラーが発生しました。${siteContacts.email} までメールでご連絡ください。`,
      },
      { status: 502 },
    );
  }
}
