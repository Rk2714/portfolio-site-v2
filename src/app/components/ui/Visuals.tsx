type ConcernKind = "copy" | "calendar" | "folder" | "sprout";

const concernPaths: Record<ConcernKind, React.ReactNode> = {
  copy: (
    <>
      <rect x="18" y="14" width="38" height="46" rx="4" />
      <rect x="30" y="6" width="38" height="46" rx="4" />
      <path d="M39 24h20M39 34h20M39 44h12" />
      <path d="M10 38h8M14 34l4 4-4 4" />
    </>
  ),
  calendar: (
    <>
      <rect x="10" y="14" width="64" height="54" rx="5" />
      <path d="M10 28h64M26 8v12M58 8v12" />
      <circle cx="28" cy="42" r="3" />
      <circle cx="42" cy="42" r="3" />
      <circle cx="56" cy="42" r="3" />
      <path d="M24 58h22" />
    </>
  ),
  folder: (
    <>
      <path d="M8 24a5 5 0 0 1 5-5h18l7 8h33a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5Z" />
      <path d="M8 36h68M28 48h28" />
      <circle cx="62" cy="54" r="7" />
      <path d="m67 59 7 7" />
    </>
  ),
  sprout: (
    <>
      <path d="M42 68V38" />
      <path d="M42 42C42 28 32 20 17 20c0 15 9 24 25 22Z" />
      <path d="M42 34c0-13 9-21 24-21 0 14-8 22-24 21Z" />
      <path d="M22 70h40" />
    </>
  ),
};

export function ConcernIllustration({ kind, label }: { kind: ConcernKind; label: string }) {
  return (
    <svg className="refresh-illustration" viewBox="0 0 84 76" role="img" aria-label={label}>
      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {concernPaths[kind]}
      </g>
    </svg>
  );
}

export function ProcessDiagram() {
  const steps = [
    ["聞く", "困りごとを一つ選ぶ"],
    ["整理する", "次の一手を方針メモに"],
    ["試す", "必要な支援だけ選ぶ"],
  ];
  return (
    <figure className="refresh-process-diagram" aria-label="初回相談から次の支援までの流れ">
      <svg viewBox="0 0 900 132" role="img" aria-labelledby="process-diagram-title">
        <title id="process-diagram-title">聞く、整理する、試すの3段階</title>
        <path className="refresh-process-diagram__line" data-flow-line d="M150 48H750" />
        {steps.map(([heading, copy], index) => {
          const x = 150 + index * 300;
          return (
            <g key={heading} data-flow-node>
              <circle cx={x} cy="48" r="34" />
              <text x={x} y="55" textAnchor="middle" className="refresh-process-diagram__number">{index + 1}</text>
              <text x={x} y="104" textAnchor="middle" className="refresh-process-diagram__heading">{heading}</text>
              <text x={x} y="126" textAnchor="middle" className="refresh-process-diagram__copy">{copy}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function BeforeAfterChart({
  beforeLabel,
  afterLabel,
  afterPercent,
}: {
  beforeLabel: string;
  afterLabel: string;
  afterPercent: number;
}) {
  return (
    <div className="refresh-chart" role="img" aria-label={`改善前 ${beforeLabel}、改善後 ${afterLabel}`}>
      <div className="refresh-chart__row">
        <span>前</span>
        <span className="refresh-chart__track"><span className="refresh-chart__bar refresh-chart__bar--before" data-chart-bar style={{ width: "100%" }} /></span>
        <strong>{beforeLabel}</strong>
      </div>
      <div className="refresh-chart__row">
        <span>後</span>
        <span className="refresh-chart__track"><span className="refresh-chart__bar refresh-chart__bar--after" data-chart-bar style={{ width: `${afterPercent}%` }} /></span>
        <strong>{afterLabel}</strong>
      </div>
    </div>
  );
}
