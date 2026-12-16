import { ClipboardList, Ear, FlaskConical } from "lucide-react";

type ConcernKind = "copy" | "calendar" | "folder" | "sprout";

const concernPaths: Record<ConcernKind, React.ReactNode> = {
  copy: (
    <>
      <rect x="18" y="14" width="38" height="46" rx="4" />
      <rect x="30" y="6" width="38" height="46" rx="4" />
      <path d="M39 24h20M39 34h20M39 44h12" />
      <path d="M10 38h8M14 34l4 4-4 4" />
      <circle cx="50" cy="52" r="7" />
      <path d="M46.5 52l2.5 2.5 4.5-5" />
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
      <path d="M26 66v-7M36 66v-11M46 66v-5" />
    </>
  ),
  folder: (
    <>
      <path d="M8 24a5 5 0 0 1 5-5h18l7 8h33a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5Z" />
      <path d="M8 36h68M28 48h28" />
      <circle cx="62" cy="54" r="7" />
      <path d="m67 59 7 7" />
      <circle cx="24" cy="54" r="7" />
      <path d="M24 50v4l3 2" />
    </>
  ),
  sprout: (
    <>
      <path d="M42 68V38" />
      <path d="M42 42C42 28 32 20 17 20c0 15 9 24 25 22Z" />
      <path d="M42 34c0-13 9-21 24-21 0 14-8 22-24 21Z" />
      <path d="M22 70h40" />
      <path d="M28 70c0-7-5-11-11-11 0 7 4 11 11 11Z" />
      <path d="M56 70c0-7 5-11 11-11 0 7-4 11-11 11Z" />
      <circle cx="68" cy="12" r="4" />
      <path d="M68 2v3M68 19v3M78 12h-3M61 12h-3" />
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
    { heading: "聞く", copy: "困りごとを一つ選ぶ", Icon: Ear },
    { heading: "整理する", copy: "次の一手を方針メモに", Icon: ClipboardList },
    { heading: "試す", copy: "必要な支援だけ選ぶ", Icon: FlaskConical },
  ];
  return (
    <figure className="refresh-process-diagram" aria-label="初回相談から次の支援までの流れ">
      {/* PC幅用: 横並びSVG */}
      <svg className="refresh-process-diagram__desktop" viewBox="0 0 900 132" role="img" aria-labelledby="process-diagram-title-desktop">
        <title id="process-diagram-title-desktop">聞く、整理する、試すの3段階</title>
        <path className="refresh-process-diagram__line" data-flow-line d="M150 48H750" />
        {steps.map(({ heading, copy, Icon }, index) => {
          const x = 150 + index * 300;
          return (
            <g key={heading} data-flow-node>
              <circle cx={x} cy="48" r="34" />
              <g transform={`translate(${x - 13}, 35)`}>
                <Icon width={26} height={26} strokeWidth={2} color="var(--refresh-green)" aria-hidden="true" />
              </g>
              <text x={x} y="104" textAnchor="middle" className="refresh-process-diagram__heading">{heading}</text>
              <text x={x} y="126" textAnchor="middle" className="refresh-process-diagram__copy">{copy}</text>
            </g>
          );
        })}
      </svg>
      {/* スマホ幅用: 縦並びHTML */}
      <div className="refresh-process-diagram__mobile" role="img" aria-labelledby="process-diagram-title-mobile">
        <span id="process-diagram-title-mobile" className="sr-only">聞く、整理する、試すの3段階</span>
        <div className="refresh-process-diagram__steps">
          {steps.map(({ heading, copy, Icon }) => (
            <div key={heading} className="refresh-process-diagram__step">
              <span className="refresh-process-diagram__icon">
                <Icon width={22} height={22} strokeWidth={2} color="var(--refresh-green)" aria-hidden="true" />
              </span>
              <span className="refresh-process-diagram__step-text">
                <strong>{heading}</strong>
                <span>{copy}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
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
