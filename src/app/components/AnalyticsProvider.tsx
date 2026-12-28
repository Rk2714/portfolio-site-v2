import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import Script from "next/script";
import { Suspense } from "react";
import EngagementTracker from "./EngagementTracker";
import PageViewTracker from "./PageViewTracker";

const CLARITY_ID_PATTERN = /^[a-zA-Z0-9]{6,20}$/;
const GA_ID_PATTERN = /^G-[A-Z0-9]{6,15}$/;

export default function AnalyticsProvider() {
  const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const gaId = rawGaId && GA_ID_PATTERN.test(rawGaId) ? rawGaId : null;
  const rawClarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
  const clarityId = rawClarityId && CLARITY_ID_PATTERN.test(rawClarityId) ? rawClarityId : null;

  return (
    <>
      <Suspense fallback={null}>
        <PageViewTracker />
        <EngagementTracker />
      </Suspense>
      <VercelAnalytics />
      {gaId ? (
        <>
          <Script
            id="gtag-base"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${gaId}', { send_page_view: false${process.env.NODE_ENV !== "production" ? ", debug_mode: true" : ""} });
              `,
            }}
          />
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        </>
      ) : null}
      {clarityId ? (
        <Script
          id="ms-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${clarityId}");
            `,
          }}
        />
      ) : null}
    </>
  );
}
