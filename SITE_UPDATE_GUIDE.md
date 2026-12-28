# Yazirusiサイト 更新手順

この資料は、プログラミングに慣れていなくてもサイトを確認・修正・公開できるようにした手順書です。

迷ったときは、無理に先へ進まずCodexへ画面やエラーを見せてください。

## 最初に覚える3つ

1. `ローカル`は、自分のMacだけで見られる確認用サイトです。
2. `保存`しただけでは、公開中の `yazirusi.com` は変わりません。
3. GitHubの`main`へ反映すると、公開処理が始まります。公開前には必ず確認を行います。

---

## A. サイトを見るだけ

### Step 1: ターミナルを開く

Macの「ターミナル」アプリを開きます。

### Step 2: サイトのフォルダへ移動する

次の1行を貼り付けて、Enterを押します。

```bash
cd /Users/ryuyakinjo/Desktop/portfolio-site
```

### Step 3: ローカルサイトを起動する

```bash
npm run dev:local
```

`Ready`と表示されたら起動完了です。ターミナルは閉じずに、そのままにします。

### Step 4: ブラウザで見る

[http://127.0.0.1:3011/](http://127.0.0.1:3011/) を開きます。

主な確認ページ:

- トップ: [http://127.0.0.1:3011/](http://127.0.0.1:3011/)
- 料金: [http://127.0.0.1:3011/pricing](http://127.0.0.1:3011/pricing)
- 無料ガイド: [http://127.0.0.1:3011/guides](http://127.0.0.1:3011/guides)
- LINE案内: [http://127.0.0.1:3011/line](http://127.0.0.1:3011/line)
- ラジオ: [http://127.0.0.1:3011/radio](http://127.0.0.1:3011/radio)
- メディア: [http://127.0.0.1:3011/media](http://127.0.0.1:3011/media)

### Step 5: 終了する

起動に使ったターミナルを選び、`Control`キーを押しながら`C`を押します。

---

## B. 文章や画像を修正する

### Step 1: 先に現在の状態を確認する

```bash
cd /Users/ryuyakinjo/Desktop/portfolio-site
git status --short --branch
```

文字が表示されても、勝手に削除・元に戻す操作はしません。作業途中の変更があるという意味です。

### Step 2: Codexへ変更内容を具体的に伝える

次の形で依頼すると安全です。

```text
/Users/ryuyakinjo/Desktop/portfolio-site を修正してください。
変更したい場所: トップページの○○部分
現在の文章: 「○○」
変更後の文章: 「○○」
元の変更は消さず、公開はまだしないでください。
修正後にスマホ表示とビルドを確認してください。
```

トップページの本文、法人伴走の料金、対応事例、会社概要、よくある質問は `src/app/page.tsx` にあります。初回AI活用相談・実践サポートの料金は `services/support/catalog.json`、LINEとメールの連絡先は `src/lib/site-data.ts`、対応ツールの候補は `src/app/components/ui/ToolMarquee.tsx` にあります。

文章が決まっていない場合:

```text
トップページの○○が分かりづらいです。
今の内容を残したまま、候補を3案出してください。
まだファイルは変更しないでください。
```

### Step 3: 画像を渡す

画像をこのチャットへ添付し、次の3点を伝えます。

- どのページで使うか
- どの位置に置くか
- トリミングしてよいか

人物写真は、本人の顔が変わる生成加工を行わず、承認済み画像を使います。

現在の主な画像フォルダ:

```text
/Users/ryuyakinjo/Desktop/portfolio-site/public/images
```

### Step 4: ブラウザで確認する

ローカルサイトが起動中なら、ブラウザを再読み込みします。

最低限、次を確認します。

- 自分の名前が「金城竜弥」になっている
- 文章の改行が不自然ではない
- ボタンを押すと正しい場所へ移動する
- スマホ幅でも文字や画像がはみ出さない
- 料金や経歴に誤解を招く表現がない

---

## C. 公開前の確認

### Step 1: 自動チェックを行う

```bash
cd /Users/ryuyakinjo/Desktop/portfolio-site
npm run check
```

最後まで進み、赤い`error`や`failed`がなければ基本確認は完了です。

分からない表示が出た場合は、その画面をCodexへ貼り付けます。自己判断でファイルを削除しません。

### Step 2: 3つの画面幅で見る

- スマホ: 375px程度
- タブレット・小型PC: 884px程度
- デスクトップ: 1440px程度

Codexへ依頼する場合:

```text
公開前チェックをしてください。
375px、884px、1440pxで、横スクロール、文字切れ、画像切れ、ボタン崩れを確認してください。
リンク切れ、見出し構造、SEO情報、ブラウザエラーも確認してください。
まだ公開はしないでください。
```

### Step 3: 変更内容を確認する

```bash
git status --short
```

意図しないファイルが含まれていないか、Codexに確認を依頼します。

---

## D. 公開する

公開はサイト全体に影響するため、最終確認後に行います。

### Step 1: Codexへ公開前レビューを依頼する

```text
この変更を公開する前にレビューしてください。
変更ファイル、表示確認、リンク、個人情報、APIキー、セキュリティ、SEOを確認し、問題があれば公開せず教えてください。
```

### Step 2: 問題がなければ公開を依頼する

```text
確認済みの変更だけをコミットしてください。
コミット内容を説明してから、yazirusi.comへ反映されるmainブランチへプッシュしてください。
関係ない変更は含めないでください。
```

`プッシュ`は外部公開につながる操作です。Codexが実行内容を説明した後に、公開してよいか判断します。

### Step 3: 公開後に確認する

[https://yazirusi.com/](https://yazirusi.com/) を開き、次を確認します。

- トップページが開く
- 料金ページが開く
- 予約ボタンが正しい予約先へ進む
- スマホでも表示が崩れない
- 古い表示の場合は数分待って再読み込みする

---

## よくある困りごと

### 3011番が開かない

別のターミナルで次を実行します。

```bash
cd /Users/ryuyakinjo/Desktop/portfolio-site
npm run dev:local
```

### `port is already in use`と表示された

すでにサイトが起動している可能性があります。まず [http://127.0.0.1:3011/](http://127.0.0.1:3011/) を開きます。

それでも見られない場合は、エラー全文をCodexへ送ります。

### 修正したのに画面が変わらない

1. ブラウザを再読み込みします。
2. 直らなければ、起動中のターミナルで`Control + C`を押します。
3. もう一度`npm run dev:local`を実行します。

### 間違えてしまった

削除や`git reset`は実行せず、次のようにCodexへ伝えます。

```text
操作を間違えた可能性があります。
現在の変更を消さずに状態を確認し、安全な戻し方を説明してください。
まだ戻す操作はしないでください。
```

---

## Codexへ毎回伝えると安全な一文

```text
既存の変更を消さず、まず現状を確認してください。公開・プッシュ・削除は、実行前に内容を説明してください。
```

## 2026年10月14日 AI単発プランの購入導線

- 新規案内はAI活用相談60分5,000円とAI実践・開発サポート90分10,000円（ともに税込）。購入済み契約は購入時の条件を維持します。
- 商品説明・決済リンクは `src/lib/site-data.ts` の `personalPlans`、購入画面は `src/app/pricing/page.tsx`。ホームの購入入口は `src/app/page.tsx`、ヘッダーは `src/app/components/Navigation.tsx`。
- 購入後は公式LINEで氏名・希望日時を受け、支払を照合して手動で日程とMeetを案内します。無料30分予約リンクを有料予約に流用しません。
- 検査でアーカイブ内の生成ファイルまで対象になった場合、今回の変更ファイルを指定して検査します。アーカイブを削除・修正しないでください。

## 2026年11月3日 AI・PC研修と検索向け情報

- 研修ページは `/training`。料金・テーマ・FAQの正本は `src/lib/training-data.ts`、本文と検索情報は `src/app/training/page.tsx`、デザインは `src/app/training/training.css`。
- 2名から受付、5名まで同一料金。90分27,500円・120分44,000円（税込・1組）のスタート記念価格。6名以上・クリエイティブ分野は個別見積。オンライン・訪問対応、交通費などは別途案内。
- 研修のLINE相談文は `TrainingInquiry.tsx`。相談文を準備するだけで、自動送信・予約・課金は行わない。
- ホームと料金の案内は `TrainingOverview.tsx` を共有。個別支援6商品の金額・期限は既存catalogを維持し、料金ページへ常時表示の一覧表を追加。
- ラジオ一覧はCollectionPageとItemList、記事はArticleの構造化データを表示する。放送日を記事公開日や更新日として推測しない。見える本文と異なる著者・日付・実績は追加しない。
- 作業フォルダのsymlink制約でローカル実行できない場合、同じ失敗を繰り返さない。既存GitHub/Vercel接続で公開mainと同じコミットから差分を準備し、確認用ビルドを検証してからmainへ反映する。ローカルの未公開変更を混ぜない。
- 公開は既存のproduction workflowがmainへの反映で起動します。保存・確認用ビルド・本番反映は別の工程として確認します。

## 2026年12月28日 公式LINE（@914fukjd）自社統合と導線刷新

- 公式LINE（`@914fukjd`）の受信受け口（Webhook）、30秒お悩み診断、リッチメニュー切替、オーナー向けメール通知をこのサイト（`https://yazirusi.com/api/line/webhook`）へ一本化し、エルメ（L Message）への依存を外す構成にしました。
- 通常の自動応答は無料の応答機能（Reply API）を使い、自由文のメッセージには自動返信せず、`ryuyakinjo@yazirusi.com` へ通知メール（返信の下書き案付き）を送って1対1で手動返信する運用です。
- 主な関連ファイル：
  - 応答ロジック・お悩み診断・メニュー定義：`src/lib/line/`
  - 公式LINEからの受信受け口：`src/app/api/line/webhook/route.ts`
  - リッチメニュー画像・案内カード画像（13枚）：`public/images/line/`
  - 無料ガイド一覧・記事3本（`/guides`、`/guides/notebooklm-backoffice`、`/guides/first-task-checklist`、`/guides/policy-memo-accompaniment`）：`src/app/guides/`
  - LINE無料お土産ライブラリ（キーワード応答・カルーセル一覧・追加時の登録先）：`src/lib/line/gifts.ts`
  - トップページのNotebookLM特集・お土産導線：`src/app/components/ui/NotebookLmSpotlight.tsx`
  - 名刺QR・SNS・ラジオ・講演からの着地バナー・計測（`?from=card` / `ig` / `radio` / `seminar`、`entry_source` のセッション保持）：`src/app/components/ui/EntrySourceBanner.tsx`、`src/app/components/PageViewTracker.tsx`、`src/lib/analytics.ts`
  - ラジオビューアー刷新（その場再生・放送タイムライン・段階つき閲覧ゲージ＆応援ボタン・3つの持ち帰りポイント・ゲスト用1タップ紹介文コピー）：`src/app/components/RadioEpisodePlayer.tsx`、`src/app/components/EpisodePulseBar.tsx`、`src/app/components/GuestShareSnippet.tsx`、`src/lib/radio-pulse.ts`、`src/app/api/cheers/[id]/route.ts`（Upstash Redis 無料枠を Vercel で接続すると本番集計が有効になります）
  - 監査・反映・切替・切り戻し・自動テスト用スクリプト：`scripts/line/`
  - 構成まとめ：`docs/line-official-architecture.md`
- 公開サーバー（Vercel：`portfolio-site`）に必要な環境変数は、`LINE_CHANNEL_SECRET`、`LINE_CHANNEL_ACCESS_TOKEN`、`RESEND_API_KEY` の3つです。鍵の中身はGitHubへ絶対に保存（コミット）しません。
- 既存のお客さまの端末に旧エルメのメニューが残っていても、いずれかの枠をタップした際に新しいメニューへ自動で切り替わります。既存友だちへの一斉配信は行いません。
- 万一エルメの受信先へ戻したい場合は、端末で `node scripts/line/set-webhook.mjs --rollback`（環境変数 `LINE_CHANNEL_ACCESS_TOKEN` を設定した状態）を実行すると、元のエルメのURLへ切り戻せます。

