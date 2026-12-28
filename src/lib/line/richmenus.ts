export const RICH_MENU_ALIASES = {
  main: "yazirusi-main",
  member: "yazirusi-member",
} as const;

export const RICH_MENU_IMAGES = {
  main: "public/images/line/richmenu-main.jpg",
  member: "public/images/line/richmenu-member.jpg",
} as const;

export type RichMenuAction =
  | {
      type: "postback";
      label: string;
      data: string;
      displayText: string;
    }
  | {
      type: "richmenuswitch";
      label: string;
      richMenuAliasId: string;
      data: string;
    };

export interface RichMenuArea {
  bounds: { x: number; y: number; width: number; height: number };
  action: RichMenuAction;
}

export interface RichMenuDefinition {
  size: { width: 2500; height: 1686 };
  selected: boolean;
  name: string;
  chatBarText: string;
  areas: RichMenuArea[];
}

export const MAIN_RICH_MENU: RichMenuDefinition = {
  size: { width: 2500, height: 1686 },
  selected: true,
  name: "Yazirusi_基本メニュー_v2",
  chatBarText: "相談・料金・ご予約",
  areas: [
    {
      bounds: { x: 0, y: 0, width: 833, height: 843 },
      action: {
        type: "postback",
        label: "初回相談を申込む",
        data: "menu=initial_consultation",
        displayText: "初回相談を申し込みたいです",
      },
    },
    {
      bounds: { x: 833, y: 0, width: 833, height: 843 },
      action: {
        type: "postback",
        label: "30秒お悩み診断",
        data: "diag=start",
        displayText: "30秒お悩み診断をはじめます",
      },
    },
    {
      bounds: { x: 1666, y: 0, width: 834, height: 843 },
      action: {
        type: "postback",
        label: "料金・法人伴走",
        data: "menu=pricing",
        displayText: "料金・法人伴走を見たいです",
      },
    },
    {
      bounds: { x: 0, y: 843, width: 833, height: 843 },
      action: {
        type: "postback",
        label: "AI・PC研修",
        data: "menu=training",
        displayText: "AI・PC研修について知りたいです",
      },
    },
    {
      bounds: { x: 833, y: 843, width: 833, height: 843 },
      action: {
        type: "richmenuswitch",
        label: "購入済みの方",
        richMenuAliasId: RICH_MENU_ALIASES.member,
        data: "menu=switch_to_member",
      },
    },
    {
      bounds: { x: 1666, y: 843, width: 834, height: 843 },
      action: {
        type: "postback",
        label: "事例・ラジオ",
        data: "menu=media_info",
        displayText: "事例・ラジオを見たいです",
      },
    },
  ],
};

export const MEMBER_RICH_MENU: RichMenuDefinition = {
  size: { width: 2500, height: 1686 },
  selected: true,
  name: "Yazirusi_購入済みメニュー_v2",
  chatBarText: "日程・残回数・ご相談",
  areas: [
    {
      bounds: { x: 0, y: 0, width: 1250, height: 843 },
      action: {
        type: "postback",
        label: "日程の相談・変更",
        data: "menu=member_schedule",
        displayText: "購入済みプランの日程を相談・変更したいです",
      },
    },
    {
      bounds: { x: 1250, y: 0, width: 1250, height: 843 },
      action: {
        type: "postback",
        label: "残回数・期限確認",
        data: "menu=member_balance",
        displayText: "残回数・利用期限を確認したいです",
      },
    },
    {
      bounds: { x: 0, y: 843, width: 1250, height: 843 },
      action: {
        type: "postback",
        label: "質問・困りごと",
        data: "menu=member_question",
        displayText: "質問・困りごとを送りたいです",
      },
    },
    {
      bounds: { x: 1250, y: 843, width: 1250, height: 843 },
      action: {
        type: "richmenuswitch",
        label: "基本メニューへ戻る",
        richMenuAliasId: RICH_MENU_ALIASES.main,
        data: "menu=switch_to_main",
      },
    },
  ],
};
