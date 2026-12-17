type ResultItem = {
  title: string;
  mainValue: string;
  mainUnit: string;
  description: string;
  source: string;
  isPlaceholder?: boolean;
};

const results: ResultItem[] = [
  {
    title: "請求書作成",
    mainValue: "5",
    mainUnit: "分以内",
    description: "15〜20分かかっていた作業が3〜4分の1に",
    source: "自社測定（照合と最終確認を含む1枚あたり）",
    isPlaceholder: false,
  },
  {
    title: "領収書整理",
    mainValue: "28",
    mainUnit: "時間以上削減",
    description: "年間43〜60時間が15時間未満に",
    source: "自社測定（年末の集中作業を月末に分散）",
    isPlaceholder: false,
  },
  {
    title: "資料作成",
    mainValue: "1",
    mainUnit: "時間に短縮",
    description: "ほぼ丸1日かかっていた作業が約1時間に",
    source: "自社測定（ひな形を使い、確認と修正まで）",
    isPlaceholder: false,
  },
];

export default function ResultCards() {
  return (
    <div className="result-cards">
      {results.map((item) => (
        <article key={item.title} className={`result-card${item.isPlaceholder ? " result-card--placeholder" : ""}`}>
          <h3>{item.title}</h3>
          <p className="result-card__value">
            {item.isPlaceholder ? (
              <span className="result-card__placeholder">◯◯</span>
            ) : (
              <span className="result-card__number">{item.mainValue}</span>
            )}
            <span className="result-card__unit">{item.mainUnit}</span>
          </p>
          <p className="result-card__description">{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export { results };
