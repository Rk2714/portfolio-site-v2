import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans-jp";
// Noto Serif JP: only the latin subset is loaded site-wide (brand / footer
// wordmark, see site-refresh.css). Pages with Japanese serif headings
// (radio, media) import the full package themselves, so other pages do not
// pay for its ~98KB of @font-face CSS.
import "./globals.css";
import "./site-refresh.css";
import AnalyticsProvider from "./components/AnalyticsProvider";
import SiteMotion from "./components/SiteMotion";
import { SITE_URL } from "../lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "沖縄のAI導入・業務改善｜Yazirusi（金城竜弥）",
    template: "%s｜Yazirusi",
  },
  description:
    "沖縄の小さな事業所向けに、記録・請求・集計などの事務をAIと今ある道具で改善するYazirusi。代表の金城竜弥はAI導入・業務改善コンサルタントで、看護師・国家資格キャリアコンサルタントとしての現場経験を土台にしています。",
  authors: [{ name: "金城竜弥", url: SITE_URL }],
  creator: "金城竜弥",
  publisher: "Yazirusi",
  category: "business",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: ["沖縄", "AI導入", "業務改善", "小さな事業所", "Yazirusi"],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "Yazirusi",
    title: "沖縄のAI導入・業務改善｜Yazirusi",
    description: "現場は頑張っているのに、事務が追いつかない。沖縄の小さな事業所の事務をAIと今ある道具で改善します。",
    images: [{ url: "/images/og-yazirusi.jpg", width: 1200, height: 630, alt: "Yazirusi代表 金城竜弥" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "沖縄のAI導入・業務改善｜Yazirusi",
    description: "現場は頑張っているのに、事務が追いつかない。沖縄の小さな事業所の事務をAIと今ある道具で改善します。",
    images: ["/images/og-yazirusi.jpg"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F1" },
    { media: "(prefers-color-scheme: dark)", color: "#203040" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <SiteMotion>
          {children}
        </SiteMotion>
        <AnalyticsProvider />
      </body>
    </html>
  );
}
