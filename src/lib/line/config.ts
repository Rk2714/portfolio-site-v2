import { siteContacts } from "../site-data";

export const LINE_OFFICIAL_ACCOUNT_ID = "@914fukjd";
export const LINE_ADD_FRIEND_URL = siteContacts.lineOfficial;
export const DEFAULT_BOOKING_CALENDAR_URL = "https://calendar.app.google/pR1qA4hqeMkX8kSj7";

/**
 * Returns the 60-min Google Calendar booking URL unless explicitly disabled
 * via LINE_BOOKING_CALENDAR_URL="off" or "none".
 */
export function getBookingCalendarUrl(): string | null {
  const raw = process.env.LINE_BOOKING_CALENDAR_URL?.trim();
  if (!raw) {
    return DEFAULT_BOOKING_CALENDAR_URL;
  }

  const lower = raw.toLowerCase();
  if (lower === "off" || lower === "none") {
    return null;
  }

  return raw.startsWith("https://") ? raw : null;
}

export const LINE_PREFILL_MESSAGES = {
  initialConsultation: [
    "初回相談を申し込みたいです。",
    "",
    "・気になる業務や困りごと：",
    "・希望日時（2〜3候補）：",
    "・オンライン／訪問：",
  ].join("\n"),
  businessAccompaniment: [
    "法人伴走について相談したいです。",
    "",
    "・事業所名：",
    "・希望頻度（週1回／2週に1回／月1回／未定）：",
    "・主な困りごと：",
    "・希望日時：",
  ].join("\n"),
  existingCustomer: [
    "購入済みプランの日程・残回数について相談したいです。",
    "",
    "・ご購入時のお名前：",
    "・ご希望日時／確認したいこと：",
  ].join("\n"),
  customScope: [
    "制作・組織導入の対応範囲について相談したいです。",
    "",
    "・事業所名：",
    "・取り組みたい内容：",
    "・希望時期：",
  ].join("\n"),
  giftCatalog: "無料ガイド（お土産）を見たいです",
  giftFromCard: "名刺から登録しました。無料ガイド（お土産）を見たいです",
  giftFromRadio: "ラジオから登録しました。無料ガイド（お土産）を見たいです",
  giftFromIg: "Instagramから登録しました。無料ガイド（お土産）を見たいです",
  giftFromSeminar: "研修・講演から登録しました。無料ガイド（お土産）を見たいです",
  giftFromExecShare: "社内共有から登録しました。無料ガイド（お土産）を見たいです",
  giftNotebookLm: "ノート",
  giftChecklist: "チェック",
  giftPolicyMemo: "方針メモ",
  diagnosis: "30秒お悩み診断",
  concernCopy: [
    "初回相談を申し込みたいです。",
    "",
    "・テーマ：転記（記録・請求・集計の打ち直しを減らしたい）",
    "・希望日時（2〜3候補）：",
    "・オンライン／訪問：",
  ].join("\n"),
  concernCalendar: [
    "初回相談を申し込みたいです。",
    "",
    "・テーマ：月末の集計・定型事務を楽にしたい",
    "・希望日時（2〜3候補）：",
    "・オンライン／訪問：",
  ].join("\n"),
  concernFolder: [
    "初回相談を申し込みたいです。",
    "",
    "・テーマ：引き継ぎ・社内マニュアル（NotebookLM活用）",
    "・希望日時（2〜3候補）：",
    "・オンライン／訪問：",
  ].join("\n"),
  concernSprout: [
    "初回相談を申し込みたいです。",
    "",
    "・テーマ：AIをチームの普段の仕事へ定着させたい",
    "・希望日時（2〜3候補）：",
    "・オンライン／訪問：",
  ].join("\n"),
} as const;

export function isMobileLineUserAgent(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }

  return (
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

/**
 * LINE documents oaMessage deep-links for iOS/Android apps.
 * Desktop browsers fall back to the official add-friend URL.
 */
export function buildLineOaMessageUrl(message: string, isMobile: boolean): string {
  if (!isMobile) {
    return LINE_ADD_FRIEND_URL;
  }

  return `https://line.me/R/oaMessage/${encodeURIComponent(LINE_OFFICIAL_ACCOUNT_ID)}/?${encodeURIComponent(message)}`;
}
