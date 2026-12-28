/** Public group-training terms. Separate from individual session contracts. */
export const TRAINING_OFFERS = [
  { id: "basics", name: "AI・PC基礎レクチャー", minutes: 90, price: 27500, description: "基本の使い方と仕事での活用例を、講義・実演・質疑を通して学びます。", outcome: "使ってみたい仕事と、次に試す手順を持ち帰る" },
  { id: "practice", name: "仕事の効率化・実践研修", minutes: 120, price: 44000, description: "参加者が実際に操作し、文章や資料の下書き作成、確認・修正まで体験します。", outcome: "自分で試した作例と、確認・修正の進め方を持ち帰る" },
] as const;

export const TRAINING_TOPICS = [
  { number: "01", title: "AIを仕事に使い始める", description: "AIの選び方、頼み方、回答の確かめ方を、普段の仕事の例で練習します。", examples: "ChatGPT・Gemini・Claude・NotebookLMなど" },
  { number: "02", title: "社内マニュアルをNotebookLMで整える", description: "就業規則・手順書を入れて新人が振り返れる勉強ノート帳や図解・マインドマップにしたり、シフトルールの整理に活かす流れを体験します。", examples: "NotebookLM・就業規則・引き継ぎ資料・シフト検討" },
  { number: "03", title: "会議録や毎日のPC作業を楽にする", description: "議事録・情報収集をNotebookLMで整理し、GeminiでGoogleドキュメント・スプレッドシート・スライドの編集へつなぐ流れや、PC基本操作を見直します。", examples: "会議録・文書作成・表計算・スライド・ファイル管理" },
] as const;

export const TRAINING_FAQ = [
  { question: "2名でも申し込めますか？", answer: "はい。2名から受け付け、5名まで同一料金です。表示は1人あたりではなく1組・1回の料金です。6名以上はお問い合わせください。人数と内容に応じて、相場に合わせてお見積りします。" },
  { question: "オンラインでも受けられますか？", answer: "はい。オンラインと訪問のどちらにも対応します。オンラインは全国からご相談いただけます。訪問場所・交通費は事前に確認し、お見積りに明記します。" },
  { question: "AIを使わないPC研修だけでも頼めますか？", answer: "はい。PC基本操作やファイル整理など、参加者が困っている作業から内容を組み立てます。機器の修理や個別の環境整備は、研修とは別にご相談ください。" },
  { question: "どのAIツールに対応していますか？", answer: "ChatGPT・Gemini・Claude・NotebookLMなどに対応します。現在お使いのツールや試したいツールをお知らせください。その他のツールも、希望する内容を確認してご案内します。" },
  { question: "NotebookLMで就業規則・会議録・シフト検討を扱えますか？", answer: "はい。架空データや共有可能な社内資料を使い、新人が振り返れる勉強ノート帳や図解・マインドマップの作成、会議録からGemini経由でGoogleドキュメント・スプレッドシート・スライドへつなぐ手順、シフトルールの整理を体験できます。最終判断は人が行う運用で進めます。" },
  { question: "画像・動画・デザインも相談できますか？", answer: "はい。クリエイティブ分野は、ご希望と難易度を確認し、対応範囲と追加料金を個別にご案内します。専用教材や高度な制作は基本料金に含みません。" },
  { question: "当日までに何を準備しますか？", answer: "参加人数、普段の業務、試したいことを事前打合せで伺います。実践研修ではPC・インターネット接続・使用ツールへのログインをご準備ください。必要な有料ツールがある場合は、契約前に費用と理由をご案内します。練習には架空情報や共有可能な資料を使います。" },
] as const;
