export default function CaseCard({ industry, problem, work, outcome }: {
  industry: string;
  problem: string;
  work: string;
  outcome: string;
}) {
  return (
    <article className="refresh-card refresh-case">
      <h4>{industry}</h4>
      <dl>
        <dt>困りごと</dt><dd>{problem}</dd>
        <dt>対応</dt><dd>{work}</dd>
        <dt>変化</dt><dd>{outcome}</dd>
      </dl>
    </article>
  );
}
