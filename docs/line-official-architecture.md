# Yazirusi 公式LINE（@914fukjd）一本化・全体設計書

更新日：2026-12-28（JST）  
状態：**ローカル土台構築済み（マーケ＆運営最適化＋既存顧客保護版）・本番未切替（エルメ・本番LINEへの影響ゼロ）**

## 1. 方針と全体像

L Message（エルメ）を外し、**ホームページ（`yazirusi.com`）× 公式LINE Messaging API × Googleカレンダー仮予約 × Resendメール通知** に一本化します。

- 料金・時間・回数パックは [`services/support/catalog.json`](../services/support/catalog.json) と [`src/lib/training-data.ts`](../src/lib/training-data.ts) を正本とし、ホームページと公式LINEで共通参照します。
- 迷っている方向けに **外部DB不要・月額0円の「30秒お悩み診断（3問タップ）」** を備え、改善アプローチ・ツール例・匿名事例・最適プランを即座に返します。
- 予約リンク（Googleカレンダー60分枠）は **2段階目（初回相談カード・診断完了カード・購入済み日程カード）** に配置し、`LINE_BOOKING_CALENDAR_URL="off"` で再デプロイなしに非表示にできます。
- 自由メッセージには自動返信せず、**オーナーへのメール通知（要点＋返信下書き案）** で人間確認型の丁寧な運用を守ります。
- Reply API のみを使うため、通常の自動応答は **月200通の配信枠を消費しません**。

```text
[お客様]
  ├─ スマホで yazirusi.com のボタンを押す
  │    └─ 相談内容が自動入力された状態で @914fukjd が開く（PCは lin.ee/8WhWEGP）
  │
  ├─ 公式LINE（@914fukjd）のリッチメニューをタップ
  │    ├─ 基本メニュー（6枠）：初回相談 / 30秒お悩み診断 / 料金・法人伴走 / AI・PC研修 / 購入済みの方（切替） / 事例・ラジオ
  │    ├─ 購入済みメニュー（4枠）：日程の相談・変更 / 残回数・期限確認 / 質問・困りごと / 基本メニューへ戻る（切替）
  │    └─ 旧エルメメニュー（10ボタン）：すべて新アクションへ自動変換＋古い個別紐付けを自動解除
  │
  └─ POST https://yazirusi.com/api/line/webhook
       ├─ HMAC-SHA256 署名検証（LINE_CHANNEL_SECRET）
       ├─ Intent / 30秒診断振り分け（src/lib/line/intent.ts, diagnosis.ts）
       ├─ LINE Reply API（無料・通数消費なし）で Flex カード／受付確認を返信
       ├─ 旧エルメボタン押下時は DELETE /v2/bot/user/{userId}/richmenu で新デフォルトメニューへ自然移行
       └─ 必要な問い合わせ・診断完了のみ Resend で ryuyakinjo@yazirusi.com へ下書き付き通知
```

## 2. 現状診断（2026-12-27 読み取り専用監査）

- 対象アカウント：`金城　竜弥丨Yazirusi`（`@914fukjd`）
- 応答モード：`chat`（標準チャットON）／既読：`manual`（手動既読）
- 友だち数：7名（ターゲットリーチ 7名／ブロック 0名）
- 今月の配信消費数：0 / 200通
- 現在のWebhook：`https://cb.lmes.jp/line/callback/add/220294`（`active: true` → エルメ接続中）
- 現在のリッチメニュー2種（いずれもエルメ用 postback）：
  - `Yazirusi_基本メニュー`（`richmenu-0233ecd6420ecdcf82cfed4e4dde6b2a`）：左上が古い **「無料相談 はじめての方・30分」** のまま
  - `Yazirusi_ご利用中メニュー`（`richmenu-e03d1b6b7fd2d318e598bf8c83530275`）：4枠
- 60分予約カレンダー：`https://calendar.app.google/pR1qA4hqeMkX8kSj7`（HTTP 200・タイトル「60分」確認済み）

## 3. トンマナ規定 v1 とビジュアル資産

`Yazirusi_研修資料トンマナ規定_v1.md` に準拠し、サイト・リッチメニュー・LINEカード・文面を一つの世界観へ統一しています。

- 声のトーン：「落ち着いた先輩が、隣で一件だけ一緒に試してくれる。」
- 配色：和紙地 `#F7F6F1` ／ 白面 `#FCFCFA` ／ 墨黒文字 `#202C31` ／ 補足 `#52616A` ／ 罫線 `#CFD8DA` ／ 深緑 `#174F34` ／ 淡緑 `#E3EFE6`
- 文章ルール：お客様向け返信・画像で **「！」・【】を使わない**、見出し区切りは **「｜」**、個数の「つ」は漢数字（`一つ`・`三つ`・`一件`）、NG語（`DX`・`30分無料`・`無料相談`・`ST`）ゼロ
- 人物写真：**実写のみ**（`public/images/kinjo-working.webp`・`public/images/headshot.webp`）

### Flex カード用ヒーロー画像（11枚／1200×780px・20:13比率・各 78〜99KB）
生成スクリプト：`scripts/line/render-cards.py` ／ 出力先：`public/images/line/cards/`
- `welcome.jpg`（友だち追加・単発「予約」2択）
- `consultation.jpg`（初回AI活用相談・料金カルーセル）
- `diagnosis.jpg`（30秒お悩み診断 Q1）
- `diag-copy.jpg` / `diag-calendar.jpg` / `diag-folder.jpg` / `diag-sprout.jpg`（診断結果4パターン／`diag-sprout.jpg` は実践サポートも共用）
- `business.jpg`（法人伴走・料金カルーセル）
- `training.jpg`（AI・PC研修）
- `member.jpg`（購入済み日程相談）
- `media.jpg`（事例・方針メモ・FM21ラジオ）

## 4. 新リッチメニュー仕様（2500×1686px JPEG・1MB未満）

生成スクリプト：`scripts/line/render-richmenus.py`  
定義ファイル：`src/lib/line/richmenus.ts`

### 基本メニュー（`public/images/line/richmenu-main.jpg` / alias: `yazirusi-main`）

| 位置 | 表示タイトル | サブテキスト | 動作 |
| --- | --- | --- | --- |
| 上段・左 | 初回相談を申込む | 60分・5,000円（方針メモ付） | postback `menu=initial_consultation` |
| 上段・中 | 30秒お悩み診断 | 3問で合う改善例が分かる | postback `diag=start` |
| 上段・右 | 料金・法人伴走 | 個別60分〜・月2.5万〜10万 | postback `menu=pricing` |
| 下段・左 | AI・PC研修 | 2名から・5名まで同額 | postback `menu=training` |
| 下段・中 | 購入済みの方 | 日程・残回数・変更 | richmenuswitch → `yazirusi-member` |
| 下段・右 | 事例・ラジオ | 方針メモ見本・FM21 | postback `menu=media_info` |

### 購入済みメニュー（`public/images/line/richmenu-member.jpg` / alias: `yazirusi-member`）

| 位置 | 表示タイトル | サブテキスト | 動作 |
| --- | --- | --- | --- |
| 上段・左 | 日程の相談・変更 | 次回予約・前日まで変更無料 | postback `menu=member_schedule` |
| 上段・右 | 残回数・期限確認 | 購入時の条件をそのまま維持 | postback `menu=member_balance` |
| 下段・左 | 質問・困りごと | 金城へ直接メッセージ | postback `menu=member_question` |
| 下段・右 | 基本メニューへ戻る | 初回相談・診断・料金・研修 | richmenuswitch → `yazirusi-main` |

## 5. 既存のお客さんを守る4つの安全対策

1. **本番切替まで影響ゼロ**：今はローカル準備のみ。エルメ・本番LINE・GitHub・Vercelには一切触れていません。
2. **旧エルメリッチメニュー10ボタン完全互換＋自動移行**：切替直後に既存7名のスマホに旧メニュー（`758706` / `758708`）が残っていても、全10ボタンが無反応にならず新設計の適切な案内を返し、同時に古い個別メニュー紐付けを解除して新デフォルトメニューへ自然移行します。
3. **単発「予約」の2択ガード**：既存のお客さんが「予約」と送った際に初回5,000円の案内を誤って送らないよう、「初めての方（60分・5千円）」と「購入済みの方（次回日程相談）」の2択カードを表示します。
4. **条件不変・一斉配信ゼロ・即時戻し可**：購入済みの時間・料金・期限は一切変更しません。一斉配信は行わず、万一の際は `node scripts/line/set-webhook.mjs --rollback` でエルメへ即座に戻せます。

## 6. 「30秒お悩み診断（3問）」仕様（`src/lib/line/diagnosis.ts`）

回答を `postback.data` で引き回すステートレス設計（外部DB不要）。

- **Q1. 一番気になるお悩みは？**（4択・`ConcernSwitcher.tsx` 連動）
  - `copy`：記録・転記の手間（PLAUD Note＋Gemini／福祉の現場）
  - `calendar`：月末の請求・集計（Google Workspace＋ノーコードツール／レジャー施設）
  - `folder`：引き継ぎ・資料探し（NotebookLM＋Gemini／建設業）
  - `sprout`：AIの現場定着（Google Workspace・MoneyForward・Excel／医療・介護の現場）
- **Q2. ご相談の立場は？**（3択）：`法人・事業所` ／ `個人での仕事・学習` ／ `まずは情報収集中`
- **Q3. いま一番近いご希望は？**（3択）：`初回相談（60分）を検討` ／ `法人伴走・研修を知りたい` ／ `事例・方針メモを見たい`
- **完了時**：専用改善カード＋最適プラン案内（`consult` 時かつカレンダー有効時は60分仮予約ボタン付き）を返信し、オーナーへメール通知（`consult`/`team` は `診断完了`、`sample` は `診断閲覧`）。

## 7. あいさつ文・自動応答ルール（優先順位）

1. **日程変更・キャンセル**（`日程変更` / `予約変更` / `キャンセル` / `取消` を含む）→ 未完了明記 ＋ 優先度 `high` 通知
2. **HP料金ページからの相談文**（`有料プランについて相談したいです` で始まる）→ 受付確認 ＋ 通知
3. **HP研修ページからの相談文／研修キーワード**（`AI・PC研修について相談したいです` で始まる、または完全一致 `研修` / `AI・PC研修`）→ 受付確認 ＋ 研修カード ＋ 通知
4. **法人伴走相談**（`法人伴走について相談したいです` で始まる、または完全一致 `法人伴走`）→ 受付確認 ＋ 法人伴走カード ＋ 通知
5. **購入済み相談**（`購入済みプラン` で始まる、または完全一致 `購入済み` / `残回数`）→ 既存条件維持・再購入不要明記 ＋ 通知
6. **単発「予約」**（完全一致 `予約`）→ 「初めての方／購入済みの方」2択ガード ＋ 通知
7. **初回相談**（`初回相談` で始まる、または完全一致 `初回AI活用相談`）→ 初回相談カード（60分仮予約ボタン付き）＋ 受付確認 ＋ 通知
8. **お悩み診断**（完全一致 `診断` / `お悩み診断` / `30秒お悩み診断`）→ 診断Q1（通知なし）
9. **料金確認**（完全一致 `料金` / `メニュー` / `プラン`）→ 料金カルーセル（通知なし）
10. **事例・ラジオ案内**（完全一致 `ラジオ` / `FM21` / `事例`）→ 事例・方針メモ・ラジオカード（通知なし）
11. **その他の自由メッセージ** → 自動返信なし ＋ オーナーへ要確認メール・下書き通知

## 8. 必要な環境変数（Vercel / ローカル）

| 変数名 | 用途 | 必須／任意 |
| --- | --- | --- |
| `LINE_CHANNEL_SECRET` | Webhook の署名検証（半角英小文字＋数字 **32文字**） | 必須 |
| `LINE_CHANNEL_ACCESS_TOKEN` | Reply API・プロフィール取得・旧個別メニュー解除・リッチメニュー反映 | 必須 |
| `RESEND_API_KEY` | オーナーへの相談・診断通知メール送信（設定済み） | 必須 |
| `RESEND_FROM_EMAIL` | 通知メールの送信元 | 任意 |
| `LINE_BOOKING_CALENDAR_URL` | 60分予約カレンダーURL（未設定時は既定URL、`off`／`none` で非表示） | 任意 |

※ シークレット・トークンの値はリポジトリに一切保存しません。

## 9. 本番切替とロールバック手順（承認後に実施）

1. **事前確認**：`LINE_CHANNEL_SECRET` が半角英数字 **32文字** であることを確認する。
2. **サイト公開（エルメ影響ゼロ）**：`main` ブランチへコミット＆`git push origin main` → Vercel 自動デプロイ → `https://yazirusi.com/api/line/webhook` の GET が `configured: { channelSecret: true, channelAccessToken: true, resend: true }` を返すことを確認。
3. **現状再バックアップ**：`node scripts/line/audit.mjs --out /tmp/line-audit-before-switch.json`
4. **新リッチメニュー反映**：`node scripts/line/deploy-richmenus.mjs --dry-run` → `--apply`（旧メニュー削除 `--cleanup-old` は実機確認後まで実行しない）
5. **Webhook を `yazirusi.com` へ切替**：`node scripts/line/set-webhook.mjs --apply --url https://yazirusi.com/api/line/webhook`
6. **実機テスト（本人スマホ）**：基本6枠・購入済み4枠・30秒診断・旧ボタン互換・「予約」2択・自由文メール通知を確認する。
7. **問題時のロールバック**：`node scripts/line/set-webhook.mjs --rollback`

## 9. ローカル確認コマンド

```bash
node scripts/line/test-webhook.mjs
node scripts/line/deploy-richmenus.mjs --dry-run
npx tsc --noEmit
npm run lint
npm run build
```

- 役割：自動応答テスト（診断全分岐・旧エルメ10ボタン互換・予約2択・カレンダーON/OFF含む）・画像と座標の検査・型チェック・文法チェック・本番ビルド確認。
- 成功の目安：すべてエラー 0 件で終了する。
