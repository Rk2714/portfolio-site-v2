export type YohakuBottleneck = "manual" | "transfer" | "meeting" | "scale";
export type YohakuOrgScale = "small_1_5" | "mid_6_20" | "large_20plus";
export type YohakuApproach = "pilot" | "team_buyin" | "accompany";

export interface YohakuAnswers {
  bottleneck: YohakuBottleneck;
  orgScale: YohakuOrgScale;
  approach: YohakuApproach;
}

export interface YohakuQuestionOption<T extends string = string> {
  value: T;
  label: string;
  hint: string;
}

export interface YohakuQuestion<K extends keyof YohakuAnswers = keyof YohakuAnswers> {
  key: K;
  stepLabel: string;
  title: string;
  helper: string;
  options: readonly YohakuQuestionOption<YohakuAnswers[K]>[];
}

export interface YohakuResult {
  answers: YohakuAnswers;
  answerLabels: {
    bottleneck: string;
    orgScale: string;
    approach: string;
  };
  firstTaskTitle: string;
  whyThisFirst: string;
  costAndPace: string;
  riskGuardrail: string;
  recommendedGuide: {
    id: string;
    title: string;
    path: string;
    keyword: string;
  };
  secondaryGuide: {
    title: string;
    path: string;
  };
  recommendedStep: {
    label: string;
    detail: string;
    href: string;
  };
  linePrefillMessage: string;
}

export const YOHAKU_QUESTIONS: readonly [
  YohakuQuestion<"bottleneck">,
  YohakuQuestion<"orgScale">,
  YohakuQuestion<"approach">,
] = [
  {
    key: "bottleneck",
    stepLabel: "Q1 / 3",
    title: "いま一番のブレーキは？",
    helper: "",
    options: [
      { value: "manual", label: "属人化", hint: "休み・退職で止まる" },
      { value: "transfer", label: "人手不足・残業", hint: "請求・集計が増える" },
      { value: "meeting", label: "管理職の疲弊", hint: "報告・シフトに消える" },
      { value: "scale", label: "拡大の準備不足", hint: "今の裏方では広げにくい" },
    ],
  },
  {
    key: "orgScale",
    stepLabel: "Q2 / 3",
    title: "事業所の規模は？",
    helper: "",
    options: [
      { value: "small_1_5", label: "1〜5名", hint: "代表が現場と兼務" },
      { value: "mid_6_20", label: "6〜20名", hint: "引き継ぎが増加" },
      { value: "large_20plus", label: "20名以上・複数拠点", hint: "全体で揃えたい" },
    ],
  },
  {
    key: "approach",
    stepLabel: "Q3 / 3",
    title: "希望の進め方は？",
    helper: "",
    options: [
      { value: "pilot", label: "まず1業務だけ試す", hint: "小さく効果確認" },
      { value: "team_buyin", label: "現場と触って判断", hint: "納得してから広げる" },
      { value: "accompany", label: "定着まで伴走", hint: "仕組み化を相談" },
    ],
  },
] as const;

const BOTTLENECK_LABELS: Record<YohakuBottleneck, string> = {
  manual: "属人化",
  transfer: "人手不足・残業",
  meeting: "管理職の疲弊",
  scale: "拡大の準備不足",
};

const ORG_SCALE_LABELS: Record<YohakuOrgScale, string> = {
  small_1_5: "1〜5名",
  mid_6_20: "6〜20名",
  large_20plus: "20名以上・複数拠点",
};

const APPROACH_LABELS: Record<YohakuApproach, string> = {
  pilot: "まず1業務だけ試す",
  team_buyin: "現場と触って判断",
  accompany: "定着まで伴走",
};

const FIRST_TASK_MAP: Record<YohakuBottleneck, { title: string; why: string }> = {
  manual: {
    title: "就業規則1冊をNotebookLM化",
    why: "1冊だけ根拠つきで調べられる形にして検証します。",
  },
  transfer: {
    title: "月末の転記を1種類だけ棚卸し",
    why: "人の照合を残し、一番多い打ち直しから手放します。",
  },
  meeting: {
    title: "会議録とシフト条件を一本化",
    why: "議事録と仮名シフト確認を仕組み化し時間を戻します。",
  },
  scale: {
    title: "広げたい1業務の「型」を先につくる",
    why: "今のGoogleのまま1業務の型を先につくります。",
  },
};

function buildCostAndPace(approach: YohakuApproach): string {
  if (approach === "pilot") {
    return "初回相談 60分・5,000円（税込／方針メモ付）";
  }
  if (approach === "team_buyin") {
    return "少人数研修 2名〜・90分 27,500円〜";
  }
  return "法人伴走 月2.5万・5万・10万円（税抜／1か月〜）";
}

export function evaluateYohakuCheck(answers: YohakuAnswers): YohakuResult {
  const { bottleneck, orgScale, approach } = answers;
  const task = FIRST_TASK_MAP[bottleneck];
  const answerLabels = {
    bottleneck: BOTTLENECK_LABELS[bottleneck],
    orgScale: ORG_SCALE_LABELS[orgScale],
    approach: APPROACH_LABELS[approach],
  };

  const guideNotebookLm = {
    id: "notebooklm-backoffice",
    title: "NotebookLM はじめの3つの使い方",
    path: "/guides/notebooklm-backoffice",
    keyword: "ノート",
  };
  const guideChecklist = {
    id: "first-task-checklist",
    title: "「最初の1業務」選びチェックリスト",
    path: "/guides/first-task-checklist",
    keyword: "チェック",
  };
  const guidePolicyMemo = {
    id: "policy-memo-accompaniment",
    title: "方針メモ見本と法人伴走ガイド",
    path: "/guides/policy-memo-accompaniment",
    keyword: "方針メモ",
  };

  let recommendedGuide = guideNotebookLm;
  let secondaryGuide = guideChecklist;

  if (approach === "accompany" || bottleneck === "scale") {
    recommendedGuide = guidePolicyMemo;
    secondaryGuide = guideNotebookLm;
  } else if (bottleneck === "transfer") {
    recommendedGuide = guideChecklist;
    secondaryGuide = orgScale === "large_20plus" ? guidePolicyMemo : guideNotebookLm;
  } else if (orgScale === "large_20plus") {
    secondaryGuide = guidePolicyMemo;
  }

  const recommendedStep =
    approach === "pilot"
      ? {
          label: "初回相談の詳細を見る",
          detail: "60分・5,000円（税込）",
          href: "/consultation",
        }
      : approach === "team_buyin"
        ? {
            label: "少人数研修の詳細を見る",
            detail: "2名〜・90分 27,500円〜",
            href: "/training",
          }
        : {
            label: "法人伴走の詳細を見る",
            detail: "月2.5万・5万・10万円（税抜）",
            href: "/#business",
          };

  const riskGuardrail = "高額システム不要・個人情報ゼロ・最終確認は人";

  const linePrefillMessage = [
    "Webの30秒余白チェックから連絡しました。",
    "",
    `・成長のブレーキ：${answerLabels.bottleneck}`,
    `・事業所の規模：${answerLabels.orgScale}`,
    `・進め方の希望：${answerLabels.approach}`,
    `・おすすめガイド：「${recommendedGuide.keyword}」`,
    `・最初の1テーマ候補：${task.title}`,
  ].join("\n");

  return {
    answers,
    answerLabels,
    firstTaskTitle: task.title,
    whyThisFirst: task.why,
    costAndPace: buildCostAndPace(approach),
    riskGuardrail,
    recommendedGuide,
    secondaryGuide: {
      title: secondaryGuide.title,
      path: secondaryGuide.path,
    },
    recommendedStep,
    linePrefillMessage,
  };
}
