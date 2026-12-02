"use client";

import { memo, useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    dataLayer: unknown[][];
    gtag: (
      command: string,
      eventName: string,
      parameters?: Record<string, string>,
    ) => void;
  }
}

const analyticsId = process.env.NEXT_PUBLIC_GA_ID;
const validAnalyticsId = analyticsId?.match(/^G-[A-Z0-9]+$/) ? analyticsId : null;

function trackEvent(eventName: string, method: string) {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, { method });
  }
}

export const Analytics = memo(function Analytics() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      ((...argumentsList: unknown[]) => {
        window.dataLayer.push(argumentsList);
      });

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a[href]");
      if (link instanceof HTMLAnchorElement) {
        const url = new URL(link.href, window.location.href);

        if (url.protocol === "tel:") {
          trackEvent("phone_click", "phone");
        } else if (url.hostname === "wa.me") {
          trackEvent("whatsapp_click", "whatsapp");
        } else if (
          url.hostname === "maps.app.goo.gl" ||
          url.hostname === "www.google.com" &&
            url.pathname.startsWith("/maps")
        ) {
          trackEvent("directions_click", "google_maps");
        }
        return;
      }

      if (target.closest("button[data-analytics-event='medicine_inquiry']")) {
        trackEvent("medicine_inquiry", "whatsapp");
      }
    };

    const handleSubmit = (event: SubmitEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLFormElement &&
        target.dataset.analyticsEvent === "medicine_inquiry"
      ) {
        trackEvent("medicine_inquiry", "whatsapp");
      }
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("submit", handleSubmit);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("submit", handleSubmit);
    };
  }, []);

  if (!validAnalyticsId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${validAnalyticsId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){ window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          window.gtag('config', '${validAnalyticsId}');
        `}
      </Script>
    </>
  );
});
