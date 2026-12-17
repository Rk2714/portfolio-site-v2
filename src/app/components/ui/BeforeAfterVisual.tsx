import { FileText, PenLine, Calculator, RefreshCw, ArrowRight, ArrowDown, Sparkles, Bell, Share2 } from "lucide-react";

const beforeItems = [
  { icon: FileText, label: "紙の書類" },
  { icon: Calculator, label: "Excel手入力" },
  { icon: PenLine, label: "転記作業" },
  { icon: RefreshCw, label: "確認の手間" },
];

const afterItems = [
  { icon: Sparkles, label: "自動で集計" },
  { icon: Bell, label: "通知で共有" },
  { icon: Share2, label: "データ連携" },
];

export default function BeforeAfterVisual() {
  return (
    <div className="before-after">
      <div className="before-after__side before-after__side--before">
        <p className="before-after__label">導入前</p>
        <div className="before-after__items">
          {beforeItems.map(({ icon: Icon, label }) => (
            <div key={label} className="before-after__item">
              <span className="before-after__icon"><Icon size={24} aria-hidden="true" /></span>
              <span className="nowrap">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="before-after__arrow">
        <ArrowRight className="before-after__arrow--desktop" size={32} aria-hidden="true" />
        <ArrowDown className="before-after__arrow--mobile" size={32} aria-hidden="true" />
      </div>
      <div className="before-after__side before-after__side--after">
        <p className="before-after__label">導入後</p>
        <div className="before-after__items">
          {afterItems.map(({ icon: Icon, label }) => (
            <div key={label} className="before-after__item">
              <span className="before-after__icon"><Icon size={24} aria-hidden="true" /></span>
              <span className="nowrap">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
