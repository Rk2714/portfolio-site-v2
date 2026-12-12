export default function CaseCard({ industry, problem, outcome }: {
  industry: string;
  problem: string;
  outcome: string;
}) {
  return (
    <article className="refresh-card refresh-case">
      <h4>{industry}</h4>
      <dl>
        <dt>困りごと</dt><dd>{problem}</dd>
        <dt>変化</dt><dd>{outcome}</dd>
      </dl>
    </article>
  );
}
