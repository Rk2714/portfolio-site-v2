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
    title: "いま一番「成長や運営のブレーキ」になっているのは？",
    helper: "一番近いものを1つだけ選んでください。",
    options: [
      {
        value: "manual",
        label: "属人化が怖い",
        hint: "「あの人しか分からない」が多く、休みや退職で止まるのが不安",
      },
      {
        value: "transfer",
        label: "人手不足・残業",
        hint: "人は増やせないのに、請求・集計・転記だけ増えている",
      },
      {
        value: "meeting",
        label: "トップ・管理職の疲弊",
        hint: "会議まとめ・報告・シフト調整に管理者の時間が奪われている",
      },
      {
        value: "scale",
        label: "拡大への準備不足",
        hint: "事業や受け入れを増やしたいが、今の裏方体制では回らない",
      },
    ],
  },
  {
    key: "orgScale",
    stepLabel: "Q2 / 3",
    title: "いまの事業所の規模はどれに近いですか？",
    helper: "おおまかな人数感で大丈夫です。",
    options: [
      {
        value: "small_1_5",
        label: "1〜5名規模",
        hint: "代表・管理者が現場と事務を兼ねている",
      },
      {
        value: "mid_6_20",
        label: "6〜20名規模",
        hint: "現場と事務の連携・引き継ぎが増えてきた",
      },
      {
        value: "large_20plus",
        label: "20名以上・複数拠点",
        hint: "医療・介護・福祉法人や複数チームで仕組みを揃えたい",
      },
    ],
  },
  {
    key: "approach",
    stepLabel: "Q3 / 3",
    title: "まずどんな進め方なら動きやすいですか？",
    helper: "経営として一番無理のない始め方をお選びください。",
    options: [
      {
        value: "pilot",
        label: "まず1業務だけ小さく試して効果を見たい",
        hint: "大きな投資をせず、手応えを見てから次を決めたい",
      },
      {
        value: "team_buyin",
        label: "事務局・現場が反発なく使えるか見てから決めたい",
        hint: "担当者と一緒に触って、現場目線で納得してから進めたい",
      },
      {
        value: "accompany",
        label: "仕組み化と定着まで丸ごと伴走してほしい",
        hint: "計画から現場への定着まで、外部パートナーと並走したい",
      },
    ],
  },
] as const;

const BOTTLENECK_LABELS: Record<YohakuBottleneck, string> = {
  manual: "属人化が怖い",
  transfer: "人手不足・残業",
  meeting: "トップ・管理職の疲弊",
  scale: "拡大への準備不足",
};

const ORG_SCALE_LABELS: Record<YohakuOrgScale, string> = {
  small_1_5: "1〜5名規模",
  mid_6_20: "6〜20名規模",
  large_20plus: "20名以上・複数拠点",
};

const APPROACH_LABELS: Record<YohakuApproach, string> = {
  pilot: "まず1業務だけ小さく検証",
  team_buyin: "現場の納得を見てから判断",
  accompany: "定着まで伴走してほしい",
};

const FIRST_TASK_MAP: Record<YohakuBottleneck, { title: string; why: string }> = {
  manual: {
    title: "止まると困る就業規則・手順書を「1冊だけ」NotebookLMで社内ナレッジ化する",
    why: "全資料を一度に整えようとすると現場が疲れます。まず1冊だけ根拠つきで調べられる状態にすれば、急な休みや新人教育の負担を小さく検証できます。",
  },
  transfer: {
    title: "月末に残業が集中する「請求・集計・転記」を1種類だけ棚卸しし、打ち直しを減らす",
    why: "人を増やせない状況で一番早く余白が出るのが定型事務です。元データの控えを残し、人が照合する工程を保ちながら、まずは1種類の転記から手放します。",
  },
  meeting: {
    title: "定例会議1回分とシフト条件を言語化し、管理職の報告・調整作業を仕組みへ逃がす",
    why: "トップや管理者が事務に追われていると本業の判断が遅れます。会議録から資料下書きまでを一本化し、配置ルールも仮名で整理することで、管理者の余白を取り戻します。",
  },
  scale: {
    title: "次のチーム・拠点へ広げたい「コア業務1件」を選び、型とチェック基準を先につくる",
    why: "裏方を整える前に規模を広げると現場がパンクします。今のGoogleの道具のまま1業務だけ再現できる型をつくれば、採用や増設をしても止まりにくい土台になります。",
  },
};

function buildCostAndPace(approach: YohakuApproach, orgScale: YohakuOrgScale): string {
  if (approach === "pilot") {
    return orgScale === "large_20plus"
      ? "初回AI活用相談（60分・5,000円税込／方針メモ付）で1業務を絞り、手応えを確認してから月2万5千円〜（税抜）の伴走を検討できます。"
      : "まずは初回AI活用相談（60分・5,000円税込／方針メモ付）から。相談のみで終了でき、高額な初期費用はかかりません。";
  }
  if (approach === "team_buyin") {
    return "少人数AI・PC研修（2名から・90分 27,500円〜）で担当者と実際に触り、現場が納得したうえで次の仕組み化へ進めます。";
  }
  return orgScale === "small_1_5"
    ? "法人伴走は月2万5千円（月1回）や月5万円（2週に1回）・税抜から調整可能。まず1か月から試せて、請求書払いにも対応します。"
    : "法人伴走（月2万5千円・5万円・10万円・税抜／基本は週1回2時間×月4回）。まず1か月から定着まで伴走し、請求書払いにも対応します。";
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
          label: "初回AI活用相談（60分・5,000円税込／方針メモ付き）",
          detail: "まず1業務を選び、改善の方向性と次の一手を持ち帰れます。相談だけで終了もできます。",
          href: "/consultation",
        }
      : approach === "team_buyin"
        ? {
            label: "少人数AI・PC研修（2名から・90分 27,500円〜）",
            detail: "事務局・現場メンバーと普段の道具で試し、納得してから広げられます。",
            href: "/training",
          }
        : {
            label: "法人伴走（月2万5千円・5万円・10万円・税抜／まず1か月から）",
            detail: "経営と現場の双方の目線で、無理なく定着する裏方づくりに伴走します。請求書払い可。",
            href: "/#business",
          };

  const riskGuardrail =
    "高額システム不要・個人情報ゼロ・最終判断は人。大きく作らず、1か月以内に手応えが見える範囲から始めます。";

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
    costAndPace: buildCostAndPace(approach, orgScale),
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
