import { SITE_URL } from "../site-config";
import { SUPPORT_PRODUCTS, SUPPORT_SERVICES, supportProduct } from "../support-catalog";
import { TRAINING_OFFERS } from "../training-data";
import { getBookingCalendarUrl } from "./config";
import {
  buildDiagnosisStartMessages,
  cardHeroImage,
  handleDiagnosisPostback,
  type LineFlexMessage,
  type LineMessage,
  type LineQuickReplyItem,
  type LineTextMessage,
  type OwnerNotification,
} from "./diagnosis";
import {
  buildGiftCatalogCard,
  buildGiftDetailMessages,
  getGiftById,
  handleGiftPostback,
  isGiftCatalogKeyword,
  matchGiftByKeyword,
} from "./gifts";

export type {
  LineFlexMessage,
  LineMessage,
  LineQuickReplyItem,
  LineTextMessage,
  OwnerNotification,
};

export interface LineWebhookEvent {
  type: string;
  replyToken?: string;
  timestamp?: number;
  source?: {
    type?: string;
    userId?: string;
  };
  message?: {
    type?: string;
    id?: string;
    text?: string;
  };
  postback?: {
    data?: string;
  };
}

export interface LineEventResult {
  intent: string;
  replies: LineMessage[];
  notifyOwner: OwnerNotification | null;
  upgradeLegacyMenu?: "main" | "member";
}

const BRAND_GREEN = "#174F34";
const BRAND_TINT = "#E3EFE6";
const BRAND_INK = "#202C31";
const BRAND_MUTED = "#52616A";
const BRAND_BORDER = "#CFD8DA";

const LEGACY_LME_ACTION_MAP: Record<
  string,
  { mappedData: string; upgradeLegacyMenu: "main" | "member" }
> = {
  "758706:21962981": { mappedData: "menu=initial_consultation", upgradeLegacyMenu: "main" },
  "758706:21962983": { mappedData: "menu=pricing", upgradeLegacyMenu: "main" },
  "758706:21962985": { mappedData: "menu=training", upgradeLegacyMenu: "main" },
  "758706:21962989": { mappedData: "menu=member_schedule", upgradeLegacyMenu: "member" },
  "758706:21962991": { mappedData: "diag=start", upgradeLegacyMenu: "main" },
  "758706:21962993": { mappedData: "menu=media_info", upgradeLegacyMenu: "main" },
  "758708:21406617": { mappedData: "menu=member_schedule", upgradeLegacyMenu: "member" },
  "758708:21406627": { mappedData: "menu=member_balance", upgradeLegacyMenu: "member" },
  "758708:21406640": { mappedData: "menu=member_question", upgradeLegacyMenu: "member" },
  "758708:21406656": { mappedData: "menu=media_info", upgradeLegacyMenu: "main" },
};

const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

function formatJstTimestamp(date: Date): string {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function normalizeText(value: string): string {
  return value.replace(/\r\n/g, "\n").trim();
}

function toFullUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function resolveLegacyLmePostback(
  data: string,
): { mappedData: string; upgradeLegacyMenu: "main" | "member" } | null {
  if (!data.includes("fromRichMenuId=")) {
    return null;
  }
  const params = new URLSearchParams(data);
  const fromId = params.get("fromRichMenuId");
  const actionId = params.get("action_id");
  if (!fromId || !actionId) {
    return null;
  }
  return LEGACY_LME_ACTION_MAP[`${fromId}:${actionId}`] ?? null;
}

function buildQuickReply(): { items: LineQuickReplyItem[] } {
  return {
    items: [
      {
        type: "action",
        action: {
          type: "postback",
          label: "30秒お悩み診断",
          data: "diag=start",
          displayText: "30秒お悩み診断をはじめます",
        },
      },
      {
        type: "action",
        action: {
          type: "postback",
          label: "無料お土産(NotebookLM)",
          data: "gift=catalog",
          displayText: "無料ガイド（お土産）を見たいです",
        },
      },
      {
        type: "action",
        action: {
          type: "postback",
          label: "初回相談(60分・5千円)",
          data: "menu=initial_consultation",
          displayText: "初回相談を申し込みたいです",
        },
      },
      {
        type: "action",
        action: {
          type: "postback",
          label: "料金・法人伴走",
          data: "menu=pricing",
          displayText: "料金・法人伴走を見たいです",
        },
      },
      {
        type: "action",
        action: {
          type: "postback",
          label: "AI・PC研修",
          data: "menu=training",
          displayText: "AI・PC研修について知りたいです",
        },
      },
      {
        type: "action",
        action: {
          type: "postback",
          label: "購入済みの方",
          data: "menu=member_schedule",
          displayText: "購入済みプランの日程を相談・変更したいです",
        },
      },
    ],
  };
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

function secondaryUriButton(label: string, uri: string) {
  return {
    type: "button",
    style: "secondary",
    color: BRAND_TINT,
    height: "sm",
    action: { type: "uri", label, uri },
  };
}

function postbackButton(
  label: string,
  data: string,
  displayText: string,
  style: "primary" | "secondary",
) {
  return {
    type: "button",
    style,
    color: style === "primary" ? BRAND_GREEN : BRAND_TINT,
    height: "sm",
    action: { type: "postback", label, data, displayText },
  };
}

function buildPackLines(service: "consultation" | "practice"): string {
  return SUPPORT_PRODUCTS.filter((p) => p.service === service)
    .map((p) => `${p.pack}回 ${yen(p.price)}（期限${p.expiryMonths}か月）`)
    .join(" / ");
}

function buildWelcomeCard(): LineFlexMessage {
  return {
    type: "flex",
    altText: "Yazirusi 公式LINEへようこそ｜押し売り・一斉配信はありません",
    contents: {
      type: "bubble",
      hero: cardHeroImage("welcome.jpg"),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          {
            type: "text",
            text: "まずは、気になる入口を一つお選びください。",
            color: BRAND_INK,
            size: "md",
            weight: "bold",
            wrap: true,
          },
          {
            type: "text",
            text: "毎日の自動配信や営業メッセージは送りません。迷う方は「30秒お悩み診断」か「無料お土産」からどうぞ。",
            size: "xs",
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
          postbackButton(
            "30秒お悩み診断を試す",
            "diag=start",
            "30秒お悩み診断をはじめます",
            "primary",
          ),
          postbackButton(
            "無料お土産を見る（NotebookLM等）",
            "gift=catalog",
            "無料ガイド（お土産）を見たいです",
            "secondary",
          ),
          postbackButton(
            "初回相談を見る（60分・5千円）",
            "menu=initial_consultation",
            "初回相談を申し込みたいです",
            "secondary",
          ),
          postbackButton(
            "購入済みの方（日程・残回数）",
            "menu=member_schedule",
            "購入済みプランの日程を相談・変更したいです",
            "secondary",
          ),
        ],
      },
    },
    quickReply: buildQuickReply(),
  };
}

function buildInitialConsultationCard(bookingUrl: string | null): LineFlexMessage {
  const first = supportProduct("consultation", 1);
  const footerContents = bookingUrl
    ? [
        primaryUriButton("空き枠を見て仮予約（60分）", bookingUrl),
        secondaryUriButton("60分の流れ・方針メモ見本", toFullUrl("/consultation")),
      ]
    : [
        primaryUriButton("60分の流れ・見本を見る", toFullUrl("/consultation")),
        secondaryUriButton("方針メモの見本を見る", toFullUrl("/consultation#memo-sample")),
      ];

  const bookingNote = bookingUrl
    ? "\n※カレンダーは仮予約です。お支払い確認後に本確定します。"
    : "";

  return {
    type: "flex",
    altText: `初回AI活用相談（${first.minutes}分・${yen(first.price)}・税込）のご案内`,
    contents: {
      type: "bubble",
      hero: cardHeroImage("consultation.jpg"),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          {
            type: "text",
            text: `初回AI活用相談｜${first.minutes}分・${yen(first.price)}（税込）`,
            color: BRAND_GREEN,
            size: "xs",
            weight: "bold",
            wrap: true,
          },
          {
            type: "text",
            text: "記録・請求・集計などの困りごとから一つ選び、60分で次の一手を一枚の方針メモに整理します。",
            size: "sm",
            color: BRAND_INK,
            wrap: true,
          },
          { type: "separator", margin: "sm", color: BRAND_BORDER },
          {
            type: "text",
            text: `・オンライン全国対応（訪問も相談可）\n・相談だけで終わっても大丈夫です\n・お支払い｜事前振込（法人は請求書払い・Stripe対応）${bookingNote}`,
            size: "xs",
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
        contents: footerContents,
      },
    },
  };
}

function buildMemberScheduleCard(bookingUrl: string | null): LineFlexMessage {
  const calendarNote = bookingUrl
    ? "\n※カレンダーは60分枠の空き確認用です。残回数・期限を確認のうえ金城から確定をご連絡します。変更・取消や90分枠はトークでお知らせください。"
    : "";

  return {
    type: "flex",
    altText: "購入済みプランの日程相談・変更のご案内",
    contents: {
      type: "bubble",
      hero: cardHeroImage("member.jpg"),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          {
            type: "text",
            text: "ご購入時の時間・料金・期限はそのまま維持されます（新しく購入し直す必要はありません）。",
            size: "sm",
            color: BRAND_INK,
            wrap: true,
          },
          { type: "separator", margin: "sm", color: BRAND_BORDER },
          {
            type: "text",
            text: `・前日までの変更・キャンセルは無料\n・ご購入時のお名前とご希望日時をトークでお送りください${calendarNote}`,
            size: "xs",
            color: BRAND_MUTED,
            wrap: true,
          },
        ],
      },
      ...(bookingUrl
        ? {
            footer: {
              type: "box",
              layout: "vertical",
              spacing: "sm",
              paddingAll: "md",
              contents: [primaryUriButton("60分の空き枠を見る", bookingUrl)],
            },
          }
        : {}),
    },
  };
}

function buildBookingChoiceCard(): LineFlexMessage {
  const first = supportProduct("consultation", 1);
  return {
    type: "flex",
    altText: "ご予約のご確認｜初めての方か、すでにご購入済みの方かをお選びください",
    contents: {
      type: "bubble",
      hero: cardHeroImage("welcome.jpg"),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          { type: "text", text: "ご予約のご案内", color: BRAND_GREEN, size: "xs", weight: "bold" },
          {
            type: "text",
            text: "どちらのご相談ですか？",
            color: BRAND_INK,
            size: "md",
            weight: "bold",
          },
          {
            type: "text",
            text: "すでにご購入済みの方の条件（時間・料金・期限）はそのまま維持されます。該当するボタンをタップしてください。",
            size: "xs",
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
          postbackButton(
            `初めての方（${first.minutes}分・5千円）`,
            "menu=initial_consultation",
            "初回相談を申し込みたいです",
            "primary",
          ),
          postbackButton(
            "購入済みの方（次回日程相談）",
            "menu=member_schedule",
            "購入済みプランの日程を相談・変更したいです",
            "secondary",
          ),
        ],
      },
    },
  };
}

function buildPricingCarousel(): LineFlexMessage {
  const consultation = SUPPORT_SERVICES.consultation;
  const practice = SUPPORT_SERVICES.practice;
  const consult1 = supportProduct("consultation", 1);
  const practice1 = supportProduct("practice", 1);

  return {
    type: "flex",
    altText: `料金・支援内容（AI活用相談 ${yen(consult1.price)}〜／実践サポート ${yen(practice1.price)}〜／法人伴走）`,
    contents: {
      type: "carousel",
      contents: [
        {
          type: "bubble",
          size: "kilo",
          hero: cardHeroImage("consultation.jpg"),
          body: {
            type: "box",
            layout: "vertical",
            spacing: "sm",
            paddingAll: "md",
            contents: [
              { type: "text", text: "方針を整理する", color: BRAND_GREEN, size: "xs", weight: "bold" },
              { type: "text", text: consultation.name, color: BRAND_INK, size: "lg", weight: "bold" },
              {
                type: "text",
                text: `${consultation.minutes}分 ${yen(consult1.price)}（税込）〜`,
                size: "sm",
                weight: "bold",
                color: BRAND_GREEN,
              },
              { type: "text", text: buildPackLines("consultation"), size: "xs", color: BRAND_MUTED, wrap: true },
            ],
          },
          footer: {
            type: "box",
            layout: "vertical",
            contents: [primaryUriButton("料金ページを見る", toFullUrl("/pricing#plans"))],
          },
        },
        {
          type: "bubble",
          size: "kilo",
          hero: cardHeroImage("diag-sprout.jpg"),
          body: {
            type: "box",
            layout: "vertical",
            spacing: "sm",
            paddingAll: "md",
            contents: [
              { type: "text", text: "一緒に手を動かす", color: BRAND_GREEN, size: "xs", weight: "bold" },
              { type: "text", text: practice.name, color: BRAND_INK, size: "lg", weight: "bold" },
              {
                type: "text",
                text: `${practice.minutes}分 ${yen(practice1.price)}（税込）〜`,
                size: "sm",
                weight: "bold",
                color: BRAND_GREEN,
              },
              { type: "text", text: buildPackLines("practice"), size: "xs", color: BRAND_MUTED, wrap: true },
            ],
          },
          footer: {
            type: "box",
            layout: "vertical",
            contents: [primaryUriButton("料金ページを見る", toFullUrl("/pricing#plans"))],
          },
        },
        {
          type: "bubble",
          size: "kilo",
          hero: cardHeroImage("business.jpg"),
          body: {
            type: "box",
            layout: "vertical",
            spacing: "sm",
            paddingAll: "md",
            contents: [
              { type: "text", text: "チーム定着向け", color: BRAND_GREEN, size: "xs", weight: "bold" },
              { type: "text", text: "法人伴走", color: BRAND_INK, size: "lg", weight: "bold" },
              { type: "text", text: "月10万円（税抜）〜", size: "sm", weight: "bold", color: BRAND_GREEN },
              {
                type: "text",
                text: "基本は週1回2時間×月4回。2週に1回（月5万円・税抜）や月1回（月2万5千円・税抜）にも対応。",
                size: "xs",
                color: BRAND_MUTED,
                wrap: true,
              },
            ],
          },
          footer: {
            type: "box",
            layout: "vertical",
            contents: [primaryUriButton("詳細・相談へ", toFullUrl("/pricing#accompaniment-title"))],
          },
        },
      ],
    },
  };
}

function buildBusinessCard(): LineFlexMessage {
  return {
    type: "flex",
    altText: "法人伴走プランのご案内（月10万円・5万円・2万5千円／税抜）",
    contents: {
      type: "bubble",
      hero: cardHeroImage("business.jpg"),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          {
            type: "text",
            text: "・基本（週1回2時間×月4回）｜月10万円（税抜／税込110,000円）\n・2週に1回｜月5万円（税抜／税込55,000円）\n・月1回｜月2万5千円（税抜／税込27,500円）",
            size: "xs",
            color: BRAND_INK,
            wrap: true,
          },
          { type: "separator", margin: "sm", color: BRAND_BORDER },
          {
            type: "text",
            text: "現場訪問またはオンライン・月末レポート付き・まず1か月から。請求書払い・見積書発行に対応します。",
            size: "xs",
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
          primaryUriButton("法人向けフォームで相談", toFullUrl("/consultation#contact")),
          secondaryUriButton("料金・支援内容を見る", toFullUrl("/pricing#accompaniment-title")),
        ],
      },
    },
  };
}

function buildTrainingCard(): LineFlexMessage {
  const offerLines = TRAINING_OFFERS.map(
    (offer) => `・${offer.name}（${offer.minutes}分）｜${yen(offer.price)}`,
  ).join("\n");

  return {
    type: "flex",
    altText: "2名からのAI・PC研修のご案内（5名まで同一料金）",
    contents: {
      type: "bubble",
      hero: cardHeroImage("training.jpg"),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          { type: "text", text: offerLines, size: "xs", color: BRAND_INK, wrap: true },
          { type: "separator", margin: "sm", color: BRAND_BORDER },
          {
            type: "text",
            text: "オンライン・訪問に対応（6名以上は個別見積）。事前打合せ30分・配布資料・当日の質疑を含みます。訪問交通費や制作分野は別途ご案内します。",
            size: "xs",
            color: BRAND_MUTED,
            wrap: true,
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        paddingAll: "md",
        contents: [primaryUriButton("研修ページを見る", toFullUrl("/training"))],
      },
    },
  };
}

function buildMediaCard(): LineFlexMessage {
  return {
    type: "flex",
    altText: "Yazirusi 事例・方針メモ見本・FM21ラジオアーカイブのご案内",
    contents: {
      type: "bubble",
      hero: cardHeroImage("media.jpg"),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          {
            type: "text",
            text: "医療・介護現場の業務改善パートナー。看護師経験 約15年の現場視点で、記録・連絡・情報共有・AI活用を整えています。",
            size: "sm",
            color: BRAND_INK,
            wrap: true,
          },
          {
            type: "text",
            text: "方針メモの見本、匿名事例、FM21「いえろーかっし～」の放送アーカイブをご覧いただけます。",
            size: "xs",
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
          primaryUriButton("方針メモの見本を見る", toFullUrl("/consultation#memo-sample")),
          postbackButton(
            "無料お土産を見る（NotebookLM等）",
            "gift=catalog",
            "無料ガイド（お土産）を見たいです",
            "secondary",
          ),
          secondaryUriButton("ホームページ・事例を見る", toFullUrl("/")),
          secondaryUriButton("FM21ラジオを聴く", toFullUrl("/radio")),
        ],
      },
    },
  };
}

function buildFollowMessages(): LineMessage[] {
  return [
    {
      type: "text",
      text: [
        "ご登録ありがとうございます。Yazirusi代表の金城です。",
        "一斉配信や売り込みはありません。必要なときにだけお使いください。",
        "※患者様・利用者様などの個人情報は記載しないでください。",
      ].join("\n"),
    },
    buildWelcomeCard(),
  ];
}

function makeOwnerNotification(params: {
  priority?: "high" | "normal";
  intent: string;
  subject: string;
  summary: string;
  receivedText?: string;
  userId?: string;
  receivedAtJst: string;
  replyDraft: string;
}): OwnerNotification {
  return {
    priority: params.priority ?? "normal",
    intent: params.intent,
    subject: params.subject,
    summary: params.summary,
    receivedText: params.receivedText,
    userId: params.userId,
    receivedAtJst: params.receivedAtJst,
    replyDraft: params.replyDraft,
  };
}

function routePostbackData(
  data: string,
  context: { userId?: string; receivedAtJst: string; bookingUrl: string | null },
): LineEventResult {
  const diagResult = handleDiagnosisPostback(data, context);
  if (diagResult) {
    return diagResult;
  }

  const giftResult = handleGiftPostback(data);
  if (giftResult) {
    return giftResult;
  }

  if (data === "menu=switch_to_member") {
    return { intent: "menu_switch_member", replies: [], notifyOwner: null };
  }
  if (data === "menu=switch_to_main") {
    return { intent: "menu_switch_main", replies: [], notifyOwner: null };
  }
  if (data === "menu=initial_consultation") {
    const tokenInstruction = context.bookingUrl
      ? "カレンダーから60分の空き枠で仮予約いただくか、そのままこのトークへ希望日時（2〜3候補）をお送りください。"
      : "このトークへ、気になる業務や困りごと・希望日時（2〜3候補）・オンライン／訪問をお送りください。";
    return {
      intent: "menu_initial_consultation",
      replies: [
        buildInitialConsultationCard(context.bookingUrl),
        {
          type: "text",
          text: [
            "初回AI活用相談のお申し込み方法です。",
            tokenInstruction,
            "",
            "※この時点では予約は確定していません。金城が確認後、日程とお支払い方法をご案内します。",
          ].join("\n"),
        },
      ],
      notifyOwner: null,
    };
  }
  if (data === "menu=pricing") {
    return {
      intent: "menu_pricing",
      replies: [buildPricingCarousel()],
      notifyOwner: null,
    };
  }
  if (data === "menu=business") {
    return {
      intent: "menu_business",
      replies: [
        buildBusinessCard(),
        {
          type: "text",
          text: "法人伴走のご相談は、事業所名・ご希望の頻度（週1回／2週に1回／月1回／未定）・主な困りごとをこのトークへお送りください。金城から日程をご案内します。",
        },
      ],
      notifyOwner: null,
    };
  }
  if (data === "menu=training") {
    return {
      intent: "menu_training",
      replies: [
        buildTrainingCard(),
        {
          type: "text",
          text: "研修をご検討中の方は、参加人数・希望時期・オンライン／訪問・扱いたい仕事やツールをお知らせください。未定の項目はそのままで大丈夫です。",
        },
      ],
      notifyOwner: null,
    };
  }
  if (data === "menu=media_info") {
    return {
      intent: "menu_media_info",
      replies: [buildMediaCard()],
      notifyOwner: null,
    };
  }
  if (data === "menu=member_schedule") {
    return {
      intent: "menu_member_schedule",
      replies: [
        buildMemberScheduleCard(context.bookingUrl),
        {
          type: "text",
          text: "・ご購入時のお名前\n・ご希望の日時（変更の場合は元の予約日時も）\n\n確認後に金城からご連絡します。この時点では変更・予約は確定していません。",
        },
      ],
      notifyOwner: null,
    };
  }
  if (data === "menu=member_balance") {
    return {
      intent: "menu_member_balance",
      replies: [
        {
          type: "text",
          text: [
            "残回数・利用期限の確認を承ります。",
            "誤案内を防ぐため、お申し込み記録と照合のうえ金城から正確にお伝えします。",
            "",
            "ご購入時のお名前（法人の場合は事業所名とご担当者名）をこのトークへお送りください。",
          ].join("\n"),
        },
      ],
      notifyOwner: null,
    };
  }
  if (data === "menu=member_question") {
    return {
      intent: "menu_member_question",
      replies: [
        {
          type: "text",
          text: [
            "ご質問・困りごとをそのままこのトークへお送りください。",
            "内容を確認し、金城からご返信いたします。",
            "",
            "※患者様・利用者様などの個人情報は記載しないでください。",
          ].join("\n"),
        },
      ],
      notifyOwner: null,
    };
  }

  return { intent: "postback_unknown", replies: [], notifyOwner: null };
}

export function handleLineEvent(event: LineWebhookEvent, now: Date = new Date()): LineEventResult {
  const receivedAtJst = formatJstTimestamp(now);
  const userId = event.source?.userId;
  const bookingUrl = getBookingCalendarUrl();
  const context = { userId, receivedAtJst, bookingUrl };

  if (event.type === "follow") {
    return {
      intent: "follow",
      replies: buildFollowMessages(),
      notifyOwner: makeOwnerNotification({
        intent: "follow",
        subject: "【公式LINE】新しい友だち追加がありました",
        summary: "公式LINE（@914fukjd）に友だち追加があり、実写ウェルカムカードと30秒診断導線を自動返信しました。",
        userId,
        receivedAtJst,
        replyDraft: "追加メッセージや診断完了通知が届いた際に、LINE公式チャットから個別にご返信ください。",
      }),
    };
  }

  if (event.type === "postback") {
    const rawData = normalizeText(event.postback?.data ?? "");
    const legacy = resolveLegacyLmePostback(rawData);
    if (legacy) {
      const mapped = routePostbackData(legacy.mappedData, context);
      return {
        ...mapped,
        upgradeLegacyMenu: legacy.upgradeLegacyMenu,
      };
    }
    return routePostbackData(rawData, context);
  }

  if (event.type === "message" && event.message?.type === "text") {
    const text = normalizeText(event.message.text ?? "");
    if (!text) {
      return { intent: "text_empty", replies: [], notifyOwner: null };
    }

    // 1. 日程変更・キャンセル（最優先：完了と誤認させない）
    if (/(日程変更|予約変更|キャンセル|取消)/.test(text)) {
      return {
        intent: "schedule_change_or_cancel",
        replies: [
          {
            type: "text",
            text: [
              "日程変更・取消のご相談を受け付けました。",
              "対象の予約日時と、ご希望の変更内容をお知らせください。",
              "",
              "※この自動返信では、変更や取消は完了していません。確認後に金城からご連絡します。",
            ].join("\n"),
          },
        ],
        notifyOwner: makeOwnerNotification({
          priority: "high",
          intent: "schedule_change_or_cancel",
          subject: "【公式LINE｜要対応】日程変更・キャンセルのご連絡",
          summary: "日程変更・キャンセル関連のメッセージを受信しました。自動返信では未完了の旨を案内済みです。",
          receivedText: text,
          userId,
          receivedAtJst,
          replyDraft:
            "ご連絡ありがとうございます。対象の予約を確認いたしました。変更・取消の手続きを進めて改めてご案内しますので、ご希望の候補日時があればお知らせください。",
        }),
      };
    }

    // 2. HP料金ページからの相談文
    if (text.startsWith("有料プランについて相談したいです")) {
      return {
        intent: "pricing_inquiry",
        replies: [
          {
            type: "text",
            text: [
              "個別プランのご相談を受け付けました。",
              "お選びいただいた支援内容と日程を確認して、金城からご案内します。",
              "",
              "※まだお申し込みや予約・お支払いは確定していません。追加で伝えておきたいことがあれば、このトークへお送りください。",
            ].join("\n"),
          },
        ],
        notifyOwner: makeOwnerNotification({
          intent: "pricing_inquiry",
          subject: "【公式LINE】個別プランのご相談",
          summary: "料金ページから選択済みプランの相談文が届きました。受付確認を自動返信済みです。",
          receivedText: text,
          userId,
          receivedAtJst,
          replyDraft:
            "ご相談ありがとうございます。ご希望のプラン内容を確認しました。ご都合のよい日時を2〜3候補いただけますと、日程とお支払い方法をご案内いたします。",
        }),
      };
    }

    // 3. HP研修ページからの相談文・研修キーワード
    if (
      text.startsWith("AI・PC研修について相談したいです") ||
      text === "研修" ||
      text === "AI・PC研修"
    ) {
      return {
        intent: "training_inquiry",
        replies: [
          {
            type: "text",
            text: [
              "AI・PC研修のご相談を受け付けました。",
              "参加人数・希望時期・オンライン／訪問・扱いたい仕事やツールを確認して、金城からご案内します。",
              "未定の項目は、そのままで大丈夫です。",
              "",
              "※このメッセージで予約やお支払いは発生しません。",
            ].join("\n"),
          },
          buildTrainingCard(),
        ],
        notifyOwner: makeOwnerNotification({
          intent: "training_inquiry",
          subject: "【公式LINE】AI・PC研修のご相談",
          summary: "研修に関する相談が届きました。受付案内と研修カードを自動返信済みです。",
          receivedText: text,
          userId,
          receivedAtJst,
          replyDraft:
            "研修のご相談ありがとうございます。人数・ご希望時期・実施形式を確認のうえ、内容のたたき台とお見積りをご案内します。差し支えなければ普段お使いのツールも教えてください。",
        }),
      };
    }

    // 4. 法人伴走相談
    if (text.startsWith("法人伴走について相談したいです") || text === "法人伴走") {
      return {
        intent: "business_inquiry",
        replies: [
          {
            type: "text",
            text: [
              "法人伴走のご相談を受け付けました。",
              "事業所名・ご希望の頻度（週1回／2週に1回／月1回／未定）・主な困りごとを確認して、金城から日程をご案内します。",
              "",
              "※まだお申し込みや契約は確定していません。",
            ].join("\n"),
          },
          buildBusinessCard(),
        ],
        notifyOwner: makeOwnerNotification({
          intent: "business_inquiry",
          subject: "【公式LINE】法人伴走のご相談",
          summary: "法人伴走の相談が届きました。受付案内と法人伴走カードを自動返信済みです。",
          receivedText: text,
          userId,
          receivedAtJst,
          replyDraft:
            "法人伴走のご相談ありがとうございます。ご状況を伺うお打ち合わせ（オンラインまたはご訪問）の日程候補を2〜3つお知らせいただけますでしょうか。",
        }),
      };
    }

    // 5. 購入済み相談
    if (
      text.startsWith("購入済みプラン") ||
      text === "購入済み" ||
      text === "残回数"
    ) {
      return {
        intent: "existing_customer_inquiry",
        replies: [
          {
            type: "text",
            text: [
              "ご購入済みプランについてのご連絡を受け付けました。",
              "購入時の時間・料金・期限はそのまま維持されます。新しく購入し直す必要はありません。",
              "",
              "ご購入時のお名前、今回取り組みたいこと、ご希望日時が未記載でしたらお送りください。記録を確認して金城からご返信します。",
            ].join("\n"),
          },
        ],
        notifyOwner: makeOwnerNotification({
          intent: "existing_customer_inquiry",
          subject: "【公式LINE】購入済みプランのご相談・確認",
          summary: "購入済みのお客様から連絡が届きました。記録照合のうえ手動返信が必要です。",
          receivedText: text,
          userId,
          receivedAtJst,
          replyDraft:
            "ご連絡ありがとうございます。ご購入記録を確認いたしました。残回数・期限およびご希望の日程についてご案内いたします（ここに照合結果を入力）。",
        }),
      };
    }

    // 6. 単発「予約」の2択ガード（既存顧客と初回相談を混同させない）
    if (text === "予約") {
      return {
        intent: "booking_choice",
        replies: [buildBookingChoiceCard()],
        notifyOwner: makeOwnerNotification({
          intent: "booking_choice",
          subject: "【公式LINE】「予約」のメッセージが届きました",
          summary: "既存のお客様か初回の方かを区別するため、「初めての方／購入済みの方」の2択カードを自動返信しました。",
          receivedText: text,
          userId,
          receivedAtJst,
          replyDraft: "先方の選択をお待ちいただくか、既存のお客様と分かる場合は直接次回日程をご案内ください。",
        }),
      };
    }

    // 7. 初回相談
    if (text.startsWith("初回相談") || text === "初回AI活用相談") {
      const first = supportProduct("consultation", 1);
      return {
        intent: "initial_consultation_inquiry",
        replies: [
          {
            type: "text",
            text: [
              `初回AI活用相談（${first.minutes}分・${yen(first.price)}税込／方針メモ付）のお問い合わせを受け付けました。`,
              bookingUrl
                ? "下のカードの「空き枠を見て仮予約（60分）」から日時を選んでいただくか、このまま希望日時（2〜3候補）をお送りください。"
                : "気になる業務や困りごと・ご希望日時（2〜3候補）・オンライン／訪問が未記載でしたらお知らせください。",
              "",
              "※まだ予約は確定していません。金城が確認後、日程とお支払い方法をご案内します。",
            ].join("\n"),
          },
          buildInitialConsultationCard(bookingUrl),
        ],
        notifyOwner: makeOwnerNotification({
          intent: "initial_consultation_inquiry",
          subject: "【公式LINE】初回AI活用相談のお申し込み・相談",
          summary: "初回AI活用相談の問い合わせが届きました。受付確認と案内カードを自動返信済みです。",
          receivedText: text,
          userId,
          receivedAtJst,
          replyDraft:
            "初回AI活用相談のお問い合わせありがとうございます。いただいた候補から日程を確認し、確定日時とお支払い方法（事前振込／法人は請求書・Stripeも可）をご案内します。",
        }),
      };
    }

    // 8. 30秒お悩み診断キーワード
    if (text === "診断" || text === "お悩み診断" || text === "30秒お悩み診断") {
      return {
        intent: "diagnosis_start",
        replies: buildDiagnosisStartMessages(),
        notifyOwner: null,
      };
    }

    // 9. 料金確認（閲覧のみ・通知なし）
    if (text === "料金" || text === "メニュー" || text === "プラン") {
      return {
        intent: "pricing_browse",
        replies: [buildPricingCarousel()],
        notifyOwner: null,
      };
    }

    // 10. ラジオ・事例案内（閲覧のみ・通知なし）
    if (text === "ラジオ" || text.toUpperCase() === "FM21" || text === "事例") {
      return {
        intent: "radio_browse",
        replies: [buildMediaCard()],
        notifyOwner: null,
      };
    }

    // 10b. 無料お土産ライブラリ（一覧・キーワード配布、通知なし・配信通数0）
    if (isGiftCatalogKeyword(text)) {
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

    const matchedGift = matchGiftByKeyword(text);
    if (matchedGift) {
      return {
        intent: "gift_delivery",
        replies: buildGiftDetailMessages(matchedGift),
        notifyOwner: null,
      };
    }

    // 10c. Webの30秒余白チェック結果からの引き継ぎ（無料お土産カード返信＋オーナー通知）
    if (text.startsWith("Webの30秒余白チェック")) {
      const matchedFromCheck = text.includes("「方針メモ」")
        ? getGiftById("policy-memo-accompaniment")
        : text.includes("「チェック」")
          ? getGiftById("first-task-checklist")
          : text.includes("「ノート」")
            ? getGiftById("notebooklm-backoffice")
            : text.includes("方針メモ見本")
              ? getGiftById("policy-memo-accompaniment")
              : text.includes("チェックリスト")
                ? getGiftById("first-task-checklist")
                : text.includes("NotebookLM") || text.includes("勉強ノート")
                  ? getGiftById("notebooklm-backoffice")
                  : null;

      const replyCardMessages = matchedFromCheck
        ? buildGiftDetailMessages(matchedFromCheck)
        : [buildGiftCatalogCard()];

      return {
        intent: "yohaku_check_handoff",
        replies: [
          {
            type: "text",
            text: matchedFromCheck
              ? `30秒余白チェックのお試しありがとうございます。ご状況に合いそうな無料ガイド「${matchedFromCheck.shortLabel}」をお届けします。このままガイドだけお持ち帰りいただいても大丈夫です。もっと詳しく整理したいときだけ、お気軽に返信してください。`
              : "30秒余白チェックのお試しありがとうございます。バックオフィスが楽になる無料ガイド三つをお届けします。横にスライドして気になるものをご覧ください。そのまま受け取りだけで終わっても大丈夫です。",
          },
          ...replyCardMessages,
        ],
        notifyOwner: makeOwnerNotification({
          intent: "yohaku_check_handoff",
          subject: "【公式LINE】Web「30秒余白チェック」からのご連絡",
          summary:
            "Webの30秒・バックオフィス余白チェックの結果がLINEへ引き継がれました。該当の無料ガイドカードを自動返信済みです。",
          receivedText: text,
          userId,
          receivedAtJst,
          replyDraft:
            "30秒余白チェックの結果をお送りいただきありがとうございます。まずはお届けした無料ガイドをご覧いただき、もし「うちの場合はどう試すとよさそうか」が気になればいつでもお声がけください。",
        }),
      };
    }

    // 11. その他の自由メッセージ：自動返信せず、オーナー通知のみ（標準チャットで自然に会話する）
    return {
      intent: "free_text",
      replies: [],
      notifyOwner: makeOwnerNotification({
        intent: "free_text",
        subject: "【公式LINE｜要確認】新しいメッセージが届きました",
        summary: "自由メッセージのため自動返信は行っていません。LINE公式チャットから確認・返信してください。",
        receivedText: text,
        userId,
        receivedAtJst,
        replyDraft:
          "メッセージありがとうございます。内容を確認しました。（ここに個別の返信内容を入力してください）",
      }),
    };
  }

  return { intent: "ignored", replies: [], notifyOwner: null };
}
