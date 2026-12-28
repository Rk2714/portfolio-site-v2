import { SITE_URL } from "../site-config";
import { supportProduct } from "../support-catalog";

export type LineQuickReplyItem = {
  type: "action";
  action: {
    type: "postback";
    label: string;
    data: string;
    displayText: string;
  };
};

export type LineTextMessage = {
  type: "text";
  text: string;
  quickReply?: {
    items: LineQuickReplyItem[];
  };
};

export type LineFlexMessage = {
  type: "flex";
  altText: string;
  contents: Record<string, unknown>;
  quickReply?: {
    items: LineQuickReplyItem[];
  };
};

export type LineMessage = LineTextMessage | LineFlexMessage;

export interface OwnerNotification {
  priority: "high" | "normal";
  intent: string;
  subject: string;
  summary: string;
  receivedText?: string;
  userId?: string;
  receivedAtJst: string;
  replyDraft: string;
}

export type ConcernKey = "copy" | "calendar" | "folder" | "sprout";
export type RoleKey = "biz" | "personal" | "explore";
export type GoalKey = "consult" | "team" | "sample";

const BRAND_GREEN = "#174F34";
const BRAND_TINT = "#E3EFE6";
const BRAND_INK = "#202C31";
const BRAND_MUTED = "#52616A";
const BRAND_BORDER = "#CFD8DA";

const toFullUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

export function cardHeroImage(filename: string) {
  return {
    type: "image",
    url: `${SITE_URL}/images/line/cards/${filename}`,
    size: "full",
    aspectRatio: "20:13",
    aspectMode: "cover",
  };
}

const CONCERNS: Record<
  ConcernKey,
  {
    shortLabel: string;
    fullLabel: string;
    heroImage: string;
    approach: string;
    tools: string;
    summary: string;
    caseIndustry: string;
    caseOutcome: string;
  }
> = {
  copy: {
    shortLabel: "記録・転記の手間",
    fullLabel: "同じ情報を何度も入力・転記している",
    heroImage: "diag-copy.jpg",
    approach: "録音＋AIで、記録の下書きづくり",
    tools: "PLAUD Note ＋ Gemini",
    summary: "会議や面談の録音とAIを組み合わせて下書きをつくり、人は確認して整えるだけにします。",
    caseIndustry: "福祉の現場",
    caseOutcome: "記録のどこに手間がかかるかを整理。",
  },
  calendar: {
    shortLabel: "月末の請求・集計",
    fullLabel: "月末の請求・集計に時間が集中する",
    heroImage: "diag-calendar.jpg",
    approach: "定型作業＋自動化",
    tools: "Google Workspace ＋ ノーコードツール",
    summary: "請求・集計・転記など決まった流れを小さな範囲から整え、例外だけ人が確認します。",
    caseIndustry: "レジャー施設",
    caseOutcome: "受付から精算までを扱える仕組みに。",
  },
  folder: {
    shortLabel: "引き継ぎ・資料探し",
    fullLabel: "資料の場所がバラバラで探すのに時間がかかる",
    heroImage: "diag-folder.jpg",
    approach: "資料＋AIで、根拠のある答え",
    tools: "NotebookLM ＋ Gemini",
    summary: "マニュアルや過去の資料とAIを組み合わせ、根拠を示して調べ直しの手間を減らします。",
    caseIndustry: "建設業",
    caseOutcome: "業務の見直しをスタッフ育成と並行して進行。",
  },
  sprout: {
    shortLabel: "AIの現場定着",
    fullLabel: "AIを仕事に組み込めず定着しない",
    heroImage: "diag-sprout.jpg",
    approach: "今ある道具＋AIで、手順のまま使う",
    tools: "Google Workspace・MoneyForward・Excel",
    summary: "今お使いの道具と現場の手順をそのまま活かし、無理なく続けられる形にします。",
    caseIndustry: "医療・介護の現場",
    caseOutcome: "取り組む業務に合わせてAIの使い方を整理。",
  },
};

const ROLES: Record<RoleKey, string> = {
  biz: "法人・事業所",
  personal: "個人での仕事・学習",
  explore: "まずは情報収集中",
};

const GOALS: Record<GoalKey, string> = {
  consult: "初回相談（60分・5,000円）を検討",
  team: "法人伴走・研修を知りたい",
  sample: "まず事例や方針メモを見たい",
};

function isConcernKey(value: string | null): value is ConcernKey {
  return value === "copy" || value === "calendar" || value === "folder" || value === "sprout";
}

function isRoleKey(value: string | null): value is RoleKey {
  return value === "biz" || value === "personal" || value === "explore";
}

function isGoalKey(value: string | null): value is GoalKey {
  return value === "consult" || value === "team" || value === "sample";
}

function postbackButton(
  label: string,
  data: string,
  displayText: string,
  style: "primary" | "secondary" = "secondary",
) {
  return {
    type: "button",
    style,
    color: style === "primary" ? BRAND_GREEN : BRAND_TINT,
    height: "sm",
    action: { type: "postback", label, data, displayText },
  };
}

function uriButton(label: string, uri: string, style: "primary" | "secondary" = "primary") {
  return {
    type: "button",
    style,
    color: style === "primary" ? BRAND_GREEN : BRAND_TINT,
    height: "sm",
    action: { type: "uri", label, uri },
  };
}

export function buildDiagnosisStartMessages(): LineMessage[] {
  const flex: LineFlexMessage = {
    type: "flex",
    altText: "30秒お悩み診断 Q1｜一番気になる現場のお悩みを選んでください",
    contents: {
      type: "bubble",
      hero: cardHeroImage("diagnosis.jpg"),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          { type: "text", text: "30秒お悩み診断｜1 / 3", color: BRAND_GREEN, size: "xs", weight: "bold" },
          {
            type: "text",
            text: "一番気になるお悩みを選んでください",
            color: BRAND_INK,
            size: "md",
            weight: "bold",
            wrap: true,
          },
          {
            type: "text",
            text: "文字入力は不要です。3回タップするだけで、合う改善の方向性と匿名事例が届きます。",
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
        contents: (Object.entries(CONCERNS) as [ConcernKey, (typeof CONCERNS)[ConcernKey]][]).map(
          ([key, item]) =>
            postbackButton(item.shortLabel, `diag=q2&c=${key}`, `悩み｜${item.shortLabel}`),
        ),
      },
    },
  };

  return [flex];
}

function buildDiagnosisQ2(concern: ConcernKey): LineMessage[] {
  return [
    {
      type: "flex",
      altText: "30秒お悩み診断 Q2｜ご相談の立場を選んでください",
      contents: {
        type: "bubble",
        header: {
          type: "box",
          layout: "vertical",
          backgroundColor: BRAND_GREEN,
          paddingAll: "lg",
          contents: [
            { type: "text", text: "30秒お悩み診断｜2 / 3", color: BRAND_TINT, size: "xs", weight: "bold" },
            {
              type: "text",
              text: "ご相談の立場はどれですか？",
              color: "#ffffff",
              size: "lg",
              weight: "bold",
              margin: "xs",
            },
          ],
        },
        body: {
          type: "box",
          layout: "vertical",
          paddingAll: "lg",
          contents: [
            {
              type: "text",
              text: `選択中｜${CONCERNS[concern].shortLabel}`,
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
          contents: (Object.entries(ROLES) as [RoleKey, string][]).map(([key, label]) =>
            postbackButton(label, `diag=q3&c=${concern}&r=${key}`, `立場｜${label}`),
          ),
        },
      },
    },
  ];
}

function buildDiagnosisQ3(concern: ConcernKey, role: RoleKey): LineMessage[] {
  return [
    {
      type: "flex",
      altText: "30秒お悩み診断 Q3｜いま一番近いご希望を選んでください",
      contents: {
        type: "bubble",
        header: {
          type: "box",
          layout: "vertical",
          backgroundColor: BRAND_GREEN,
          paddingAll: "lg",
          contents: [
            { type: "text", text: "30秒お悩み診断｜3 / 3", color: BRAND_TINT, size: "xs", weight: "bold" },
            {
              type: "text",
              text: "いま一番近いご希望は？",
              color: "#ffffff",
              size: "lg",
              weight: "bold",
              margin: "xs",
            },
          ],
        },
        body: {
          type: "box",
          layout: "vertical",
          paddingAll: "lg",
          contents: [
            {
              type: "text",
              text: `選択中｜${CONCERNS[concern].shortLabel} ／ ${ROLES[role]}`,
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
              "初回相談（60分）を検討",
              `diag=done&c=${concern}&r=${role}&g=consult`,
              "希望｜初回相談（60分）を検討",
            ),
            postbackButton(
              "法人伴走・研修を知りたい",
              `diag=done&c=${concern}&r=${role}&g=team`,
              "希望｜法人伴走・研修を知りたい",
            ),
            postbackButton(
              "事例・方針メモを見たい",
              `diag=done&c=${concern}&r=${role}&g=sample`,
              "希望｜まず事例や方針メモを見たい",
            ),
          ],
        },
      },
    },
  ];
}

function buildDiagnosisResult(
  concern: ConcernKey,
  role: RoleKey,
  goal: GoalKey,
  context: { userId?: string; receivedAtJst: string; bookingUrl: string | null },
): { intent: string; replies: LineMessage[]; notifyOwner: OwnerNotification } {
  const c = CONCERNS[concern];
  const roleLabel = ROLES[role];
  const goalLabel = GOALS[goal];
  const first = supportProduct("consultation", 1);

  const footerButtons: Record<string, unknown>[] = [];
  let recommendationText = "";
  let replyDraft = "";

  if (goal === "consult") {
    recommendationText = `まずは初回AI活用相談（${first.minutes}分・${yen(first.price)}税込）で、一つの業務に絞って次の一手を方針メモにまとめるのがおすすめです。`;
    if (context.bookingUrl) {
      footerButtons.push(uriButton("空き枠を見て仮予約（60分）", context.bookingUrl, "primary"));
    }
    footerButtons.push(
      uriButton(
        "方針メモの見本を見る",
        toFullUrl("/consultation#memo-sample"),
        context.bookingUrl ? "secondary" : "primary",
      ),
    );
    footerButtons.push(uriButton("60分の流れを確認する", toFullUrl("/consultation"), "secondary"));
    replyDraft = `診断ありがとうございます。「${c.shortLabel}」（${roleLabel}）ですね。関連する現場の事例も交えて60分で整理できます。ご希望の日時（または仮予約後のお支払い方法）をご案内します。`;
  } else if (goal === "team") {
    recommendationText =
      "チーム全体での定着なら法人伴走（基本 月10万円・税抜／2週に1回 月5万円・月1回 月2万5千円も相談可）、2〜5名で学ぶならAI・PC研修が合っています。";
    footerButtons.push(uriButton("法人伴走・料金を見る", toFullUrl("/pricing#accompaniment-title"), "primary"));
    footerButtons.push(uriButton("AI・PC研修を見る", toFullUrl("/training"), "secondary"));
    footerButtons.push(uriButton("法人向けフォームで相談", toFullUrl("/consultation#contact"), "secondary"));
    replyDraft = `診断ありがとうございます。「${c.shortLabel}」をチームで進めたいご状況ですね。人数や現在のツールを伺えれば、法人伴走と少人数研修のどちらが合いやすいか整理してご案内します。`;
  } else {
    recommendationText =
      "まずは初回相談でお渡ししている「方針メモの見本」や匿名事例をご覧いただき、気になる点があればいつでもメッセージをお送りください。";
    footerButtons.push(uriButton("方針メモの見本を見る", toFullUrl("/consultation#memo-sample"), "primary"));
    footerButtons.push(uriButton("ホームページ・事例を見る", toFullUrl("/#case-study"), "secondary"));
    footerButtons.push(uriButton("FM21ラジオを聴く", toFullUrl("/radio"), "secondary"));
    replyDraft = `診断をご覧いただきありがとうございます。「${c.shortLabel}」について、もし具体的に気になっている作業が一つあれば、お気軽にこのトークへお送りください。`;
  }

  const bookingNote =
    goal === "consult" && context.bookingUrl
      ? "\n※カレンダーは仮予約です。お支払い確認後に本確定します。"
      : "";

  const resultCard: LineFlexMessage = {
    type: "flex",
    altText: `診断結果｜${c.approach}（${c.shortLabel}）`,
    contents: {
      type: "bubble",
      hero: cardHeroImage(c.heroImage),
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "lg",
        contents: [
          { type: "text", text: `診断結果｜${c.shortLabel}`, color: BRAND_GREEN, size: "xs", weight: "bold" },
          { type: "text", text: c.approach, color: BRAND_INK, size: "md", weight: "bold", wrap: true },
          { type: "text", text: c.summary, size: "xs", color: BRAND_MUTED, wrap: true },
          {
            type: "text",
            text: `組み合わせ例｜${c.tools}`,
            size: "xs",
            color: BRAND_GREEN,
            weight: "bold",
            wrap: true,
          },
          { type: "separator", margin: "sm", color: BRAND_BORDER },
          {
            type: "text",
            text: `匿名事例（${c.caseIndustry}）｜${c.caseOutcome}`,
            size: "xs",
            color: BRAND_MUTED,
            wrap: true,
          },
          {
            type: "text",
            text: recommendationText + bookingNote,
            size: "xs",
            color: BRAND_INK,
            wrap: true,
            margin: "xs",
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "md",
        contents: [
          ...footerButtons,
          postbackButton("もう一度診断する", "diag=start", "30秒お悩み診断をはじめます"),
        ],
      },
    },
  };

  const followUpText: LineTextMessage = {
    type: "text",
    text: "このままトークで気になる業務やご希望日時をお送りいただいても大丈夫です。金城が確認してご返信します。\n（※患者様・利用者様などの個人情報は記載しないでください）",
  };

  const isWarmLead = goal === "consult" || goal === "team";
  const notifyOwner: OwnerNotification = {
    priority: "normal",
    intent: isWarmLead ? "diagnosis_lead" : "diagnosis_sample",
    subject: isWarmLead
      ? `【公式LINE｜診断完了】${c.shortLabel}（${roleLabel}）`
      : `【公式LINE｜診断閲覧】${c.shortLabel}（${roleLabel}）`,
    summary: isWarmLead
      ? `30秒お悩み診断が完了しました（${c.shortLabel}／${roleLabel}／${goalLabel}）。改善例カードを自動返信済みです。`
      : `30秒お悩み診断で事例・方針メモを閲覧されました（${c.shortLabel}／${roleLabel}／${goalLabel}）。`,
    receivedText: `Q1: ${c.fullLabel}\nQ2: ${roleLabel}\nQ3: ${goalLabel}`,
    userId: context.userId,
    receivedAtJst: context.receivedAtJst,
    replyDraft,
  };

  return {
    intent: isWarmLead ? "diagnosis_complete_lead" : "diagnosis_complete_sample",
    replies: [resultCard, followUpText],
    notifyOwner,
  };
}

export function handleDiagnosisPostback(
  data: string,
  context: { userId?: string; receivedAtJst: string; bookingUrl: string | null },
): { intent: string; replies: LineMessage[]; notifyOwner: OwnerNotification | null } | null {
  if (!data.startsWith("diag=")) {
    return null;
  }

  const params = new URLSearchParams(data);
  const step = params.get("diag");

  if (step === "start") {
    return {
      intent: "diagnosis_start",
      replies: buildDiagnosisStartMessages(),
      notifyOwner: null,
    };
  }

  const concern = params.get("c");
  if (!isConcernKey(concern)) {
    return {
      intent: "diagnosis_restart",
      replies: buildDiagnosisStartMessages(),
      notifyOwner: null,
    };
  }

  if (step === "q2") {
    return {
      intent: "diagnosis_q2",
      replies: buildDiagnosisQ2(concern),
      notifyOwner: null,
    };
  }

  const role = params.get("r");
  if (!isRoleKey(role)) {
    return {
      intent: "diagnosis_q2",
      replies: buildDiagnosisQ2(concern),
      notifyOwner: null,
    };
  }

  if (step === "q3") {
    return {
      intent: "diagnosis_q3",
      replies: buildDiagnosisQ3(concern, role),
      notifyOwner: null,
    };
  }

  const goal = params.get("g");
  if (step === "done" && isGoalKey(goal)) {
    return buildDiagnosisResult(concern, role, goal, context);
  }

  return {
    intent: "diagnosis_restart",
    replies: buildDiagnosisStartMessages(),
    notifyOwner: null,
  };
}
