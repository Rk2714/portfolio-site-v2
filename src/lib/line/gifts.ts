import { SITE_URL } from "../site-config";
import {
  cardHeroImage,
  type LineFlexMessage,
  type LineMessage,
  type OwnerNotification,
} from "./diagnosis";

export interface LineGift {
  id: string;
  order: string;
  guidePath: string;
  shortLabel: string;
  categoryLabel: string;
  title: string;
  summary: string;
  highlights: readonly [string, string, string];
  heroImage: string;
  primaryKeyword: string;
  keywords: readonly string[];
  estimatedRead: string;
}

/**
 * Extensible catalog of free back-office guides ("無料お土産").
 * Adding a new guide = appending one item here and creating its /guides/<slug> page.
 */
export const LINE_GIFTS: readonly LineGift[] = [
  {
    id: "notebooklm-backoffice",
    order: "01",
    guidePath: "/guides/notebooklm-backoffice",
    shortLabel: "NotebookLM 3つの型",
    categoryLabel: "NotebookLM × Googleの道具",
    title: "バックオフィス向け NotebookLM はじめの三つの使い方",
    summary:
      "就業規則の勉強ノート帳づくり、会議録から資料編集、シフト検討の下準備まで、現場で反響の大きい三つの型をまとめました。",
    highlights: [
      "就業規則・マニュアルを新人の勉強ノート帳や図解・マインドマップにする手順",
      "会議録や情報収集をNotebookLMで整理し、Geminiで文書・表・スライドへつなぐ流れ",
      "勤務条件や現場ルールを踏まえた、シフト検討の下準備と人が確認する安全運用",
    ],
    heroImage: "gift-notebooklm.jpg",
    primaryKeyword: "ノート",
    keywords: ["ノート", "notebooklm", "マニュアル", "就業規則", "シフト", "勉強ノート"],
    estimatedRead: "約4分",
  },
  {
    id: "first-task-checklist",
    order: "02",
    guidePath: "/guides/first-task-checklist",
    shortLabel: "最初の1業務チェック",
    categoryLabel: "はじめ方チェックリスト",
    title: "バックオフィスが楽になる「最初の1業務」選びチェックリスト",
    summary:
      "中小企業の総務・経理・事務から、医療・介護・福祉の裏方業務まで。無理なく試せて負担が減りやすい一件を選ぶ基準です。",
    highlights: [
      "大きく作らず失敗しにくい一件を選ぶための、五つのチェック項目",
      "一般企業の事務と訪問看護ステーション・施設それぞれの具体例一覧",
      "試す前に決めておく三つの安全ライン（対象一件・上限時間・確認方法）",
    ],
    heroImage: "gift-checklist.jpg",
    primaryKeyword: "チェック",
    keywords: ["チェック", "チェックリスト", "事務", "バックオフィス", "最初の1業務"],
    estimatedRead: "約3分",
  },
  {
    id: "policy-memo-accompaniment",
    order: "03",
    guidePath: "/guides/policy-memo-accompaniment",
    shortLabel: "方針メモ＆伴走ガイド",
    categoryLabel: "社内共有・進め方",
    title: "社内共有にも使える 初回方針メモ見本と法人伴走ガイド",
    summary:
      "社長や管理者へそのまま共有できる方針メモの見本と、少人数研修から法人伴走へ無理なく進む階段をまとめました。",
    highlights: [
      "架空ケースでわかる、初回AI活用相談でお渡しする方針メモの実物見本",
      "無料ガイドから、少人数AI・PC研修や法人伴走へ一段ずつ進む流れ",
      "法人伴走（月2万5千円・月5万円・月10万円・税抜）の選び方とよくある確認事項",
    ],
    heroImage: "business.jpg",
    primaryKeyword: "方針メモ",
    keywords: ["方針メモ", "伴走", "稟議", "社内共有", "伴走ガイド"],
    estimatedRead: "約3分",
  },
] as const;

const BRAND_GREEN = "#174F34";
const BRAND_TINT = "#E3EFE6";
const BRAND_INK = "#202C31";
const BRAND_MUTED = "#52616A";
const BRAND_BORDER = "#CFD8DA";

const CATALOG_KEYWORDS = new Set([
  "お土産",
  "おみやげ",
  "特典",
  "無料特典",
  "無料ガイド",
  "ガイド",
  "資料",
  "資料一覧",
  "無料お土産",
]);

function normalizeKeyword(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\s\u3000「」『』"'（）()]/g, "")
    .replace(/(ください|下さい|見たいです|見たい|ほしいです|欲しいです|送ってください|お願いします|教えて)$/u, "")
    .replace(/(ガイド|資料)$/u, (matched, offset: number, full: string) => {
      // Keep standalone "ガイド" / "資料" intact; strip only when attached to a gift keyword.
      return offset > 0 && full.length > matched.length ? "" : matched;
    });
}

function toFullUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function primaryUriButton(label: string, uri: string) {
  return {
    type: "button",
    style: "primary",
    color: BRAND_GREEN,
    height: "sm",
    action: { type: "uri", label, uri },
  };
}

function secondaryPostbackButton(label: string, data: string, displayText: string) {
  return {
    type: "button",
    style: "secondary",
    color: BRAND_TINT,
    height: "sm",
    action: { type: "postback", label, data, displayText },
  };
}

export function getGiftById(id: string | null): LineGift | null {
  if (!id) {
    return null;
  }
  return LINE_GIFTS.find((gift) => gift.id === id) ?? null;
}

export function isGiftCatalogKeyword(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) {
    return false;
  }
  if (
    trimmed.startsWith("無料ガイド（お土産）") ||
    /^.{1,18}から登録しました[。.\s]*無料ガイド（お土産）/.test(trimmed)
  ) {
    return true;
  }
  if (trimmed.length > 16) {
    return false;
  }
  const normalized = normalizeKeyword(trimmed);
  return CATALOG_KEYWORDS.has(normalized);
}

/**
 * Matches only short, exact gift keywords so ordinary consultation messages
 * (e.g. "シフトの件で相談があります") fall through cleanly to free_text.
 */
export function matchGiftByKeyword(text: string): LineGift | null {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > 16) {
    return null;
  }
  const normalized = normalizeKeyword(trimmed);
  if (!normalized) {
    return null;
  }
  for (const gift of LINE_GIFTS) {
    for (const kw of gift.keywords) {
      if (normalized === kw.toLowerCase().replace(/[\s\u3000]/g, "")) {
        return gift;
      }
    }
  }
  return null;
}

export function buildGiftCatalogCard(): LineFlexMessage {
  return {
    type: "flex",
    altText: "無料お土産ライブラリ｜バックオフィスが楽になる三つのガイド",
    contents: {
      type: "carousel",
      contents: LINE_GIFTS.map((gift) => ({
        type: "bubble",
        size: "kilo",
        hero: cardHeroImage(gift.heroImage),
        body: {
          type: "box",
          layout: "vertical",
          spacing: "sm",
          paddingAll: "md",
          contents: [
            {
              type: "text",
              text: `${gift.order}｜${gift.categoryLabel}`,
              color: BRAND_GREEN,
              size: "xs",
              weight: "bold",
              wrap: true,
            },
            {
              type: "text",
              text: gift.shortLabel,
              color: BRAND_INK,
              size: "lg",
              weight: "bold",
              wrap: true,
            },
            {
              type: "text",
              text: gift.summary,
              size: "xs",
              color: BRAND_MUTED,
              wrap: true,
            },
            {
              type: "text",
              text: `目安 ${gift.estimatedRead}｜合言葉「${gift.primaryKeyword}」`,
              size: "xxs",
              color: BRAND_GREEN,
              wrap: true,
            },
          ],
        },
        footer: {
          type: "box",
          layout: "vertical",
          spacing: "sm",
          paddingAll: "md",
          contents: [
            primaryUriButton("ガイドを読む（無料）", toFullUrl(gift.guidePath)),
            secondaryPostbackButton(
              "詳細をトークで見る",
              `gift=item&id=${gift.id}`,
              `${gift.shortLabel}の詳細を見たいです`,
            ),
          ],
        },
      })),
    },
  };
}

export function buildGiftDetailMessages(gift: LineGift): LineMessage[] {
  const flex: LineFlexMessage = {
    type: "flex",
    altText: `${gift.title}｜無料ガイド`,
    contents: {
      type: "bubble",
      hero: cardHeroImage(gift.heroImage),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          {
            type: "text",
            text: `無料ガイド ${gift.order}｜${gift.categoryLabel}`,
            color: BRAND_GREEN,
            size: "xs",
            weight: "bold",
            wrap: true,
          },
          {
            type: "text",
            text: gift.title,
            color: BRAND_INK,
            size: "md",
            weight: "bold",
            wrap: true,
          },
          { type: "separator", margin: "sm", color: BRAND_BORDER },
          {
            type: "text",
            text: gift.highlights.map((line) => `・${line}`).join("\n"),
            size: "xs",
            color: BRAND_MUTED,
            wrap: true,
          },
          {
            type: "text",
            text: "売り込みや自動の追いメッセージは送りません。社内でそのまま共有してお使いいただけます。",
            size: "xxs",
            color: BRAND_MUTED,
            wrap: true,
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "md",
        contents: [
          primaryUriButton("ガイドを読む（無料）", toFullUrl(gift.guidePath)),
          secondaryPostbackButton(
            "ほかのお土産を見る",
            "gift=catalog",
            "無料ガイド（お土産）を見たいです",
          ),
          secondaryPostbackButton(
            "30秒お悩み診断を試す",
            "diag=start",
            "30秒お悩み診断をはじめます",
          ),
        ],
      },
    },
  };

  return [flex];
}

export function handleGiftPostback(data: string): {
  intent: string;
  replies: LineMessage[];
  notifyOwner: OwnerNotification | null;
} | null {
  if (!data.startsWith("gift=")) {
    return null;
  }
  const params = new URLSearchParams(data);
  const action = params.get("gift");

  if (action === "catalog") {
    return {
      intent: "gift_catalog",
      replies: [
        {
          type: "text",
          text: "バックオフィスが楽になる無料ガイドを三つご用意しました。横にスライドして、気になるものをお選びください。お土産の受け取りだけで終わっても大丈夫です。",
        },
        buildGiftCatalogCard(),
      ],
      notifyOwner: null,
    };
  }

  if (action === "item") {
    const gift = getGiftById(params.get("id"));
    if (!gift) {
      return {
        intent: "gift_catalog",
        replies: [buildGiftCatalogCard()],
        notifyOwner: null,
      };
    }
    return {
      intent: "gift_delivery",
      replies: buildGiftDetailMessages(gift),
      notifyOwner: null,
    };
  }

  return null;
}
