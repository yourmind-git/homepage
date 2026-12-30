"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

const PRODUCTION_HOSTS = new Set(["yourmind.se", "www.yourmind.se"]);

function subscribe() {
  return () => {};
}

function getHostname() {
  return window.location.hostname;
}

function getServerHostname() {
  return "";
}

export function ProductionGoogleAnalytics() {
  const hostname = useSyncExternalStore(subscribe, getHostname, getServerHostname);
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
  const allowed =
    process.env.NEXT_PUBLIC_SITE_ENV === "production" &&
    process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true" &&
    measurementId.startsWith("G-") &&
    PRODUCTION_HOSTS.has(hostname);

  if (!allowed) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="yourmind-ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
}
