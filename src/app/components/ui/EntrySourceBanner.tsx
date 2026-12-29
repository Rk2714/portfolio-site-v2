"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { sanitizeEntrySource } from "../../../lib/analytics";
import { LINE_PREFILL_MESSAGES } from "../../../lib/line/config";
import LineActionLink from "./LineActionLink";
import LineBrandIcon from "./LineBrandIcon";

type BannerConfig = {
  source: "card" | "radio" | "ig" | "seminar" | "exec_share";
  eyebrow: string;
  body: string;
  linePrefill: string;
  secondaryHref: string;
  secondaryLabel: string;
};

const ENTRY_BANNERS: Record<BannerConfig["source"], BannerConfig> = {
  card: {
    source: "card",
    eyebrow: "名刺からのお越しありがとうございます",
    body: "Yazirusi 代表の金城竜弥です。沖縄を拠点に、中小企業のバックオフィスや医療・介護・福祉の現場で、今ある道具とAIを使った業務改善をご一緒しています（看護師経験 約15年）。まずは相談ではなく、公式LINEの無料ガイドからお受け取りください。",
    linePrefill: LINE_PREFILL_MESSAGES.giftFromCard,
    secondaryHref: "/guides/notebooklm-backoffice",
    secondaryLabel: "NotebookLMガイドをWebで見る",
  },
  radio: {
    source: "radio",
    eyebrow: "FM21「いえろーかっし〜」をお聴きいただきありがとうございます",
    body: "番組でお話ししたNotebookLMやバックオフィス業務改善の無料ガイドを、Webでも公式LINEでも受け取れます。一斉配信や売り込みはありません。",
    linePrefill: LINE_PREFILL_MESSAGES.giftFromRadio,
    secondaryHref: "/guides",
    secondaryLabel: "無料ガイド一覧を見る",
  },
  ig: {
    source: "ig",
    eyebrow: "Instagram からお越しいただきありがとうございます",
    body: "バックオフィスが楽になるNotebookLMなどの無料ガイドを、Webでも公式LINEでもそのままご覧いただけます。",
    linePrefill: LINE_PREFILL_MESSAGES.giftFromIg,
    secondaryHref: "/guides/notebooklm-backoffice",
    secondaryLabel: "NotebookLMガイドを読む",
  },
  seminar: {
    source: "seminar",
    eyebrow: "講演・研修へのご参加ありがとうございます",
    body: "当日ご紹介したNotebookLMや業務整理のまとめガイドを、Webまたは公式LINEからお受け取りいただけます。",
    linePrefill: LINE_PREFILL_MESSAGES.giftFromSeminar,
    secondaryHref: "/guides",
    secondaryLabel: "無料ガイド一覧を見る",
  },
  exec_share: {
    source: "exec_share",
    eyebrow: "代表・管理者の方から共有された方へ",
    body: "大きなシステム入替は不要です。今ある道具のまま「まず1つだけ楽になる例」を3分で見られます。",
    linePrefill: LINE_PREFILL_MESSAGES.giftFromExecShare,
    secondaryHref: "/guides",
    secondaryLabel: "3つの無料ガイド一覧を見る",
  },
};

function isBannerSource(value: string | undefined): value is BannerConfig["source"] {
  return (
    value === "card" ||
    value === "radio" ||
    value === "ig" ||
    value === "seminar" ||
    value === "exec_share"
  );
}

type Props = {
  shellClassName?: string;
};

export default function EntrySourceBanner({ shellClassName = "refresh-shell" }: Props) {
  const searchParams = useSearchParams();
  const from = sanitizeEntrySource(searchParams?.get("from"));
  const utmSource = sanitizeEntrySource(searchParams?.get("utm_source"));
  const resolved = from ?? utmSource;

  if (!isBannerSource(resolved)) {
    return null;
  }

  const config = ENTRY_BANNERS[resolved];

  return (
    <aside className="refresh-entry-banner-wrap" aria-label={config.eyebrow}>
      <div className={shellClassName}>
        <div className="refresh-entry-banner">
          <div className="refresh-entry-banner__copy">
            <p className="refresh-entry-banner__eyebrow">{config.eyebrow}</p>
            <p className="refresh-entry-banner__body">{config.body}</p>
          </div>
          <div className="refresh-entry-banner__actions">
            <LineActionLink
              className="refresh-entry-banner__btn"
              prefillMessage={config.linePrefill}
              eventName="contact_cta_click"
              eventParams={{
                position: `entry_banner_${config.source}`,
                cta_target: `line_gift_${config.source}`,
                entry_source: config.source,
              }}
            >
              <LineBrandIcon variant="badge" size={15} />
              <span><span className="sr-only">LINEで</span>無料ガイドを受取る</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </LineActionLink>
            <Link className="refresh-entry-banner__link" href={config.secondaryHref}>
              {config.secondaryLabel}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
