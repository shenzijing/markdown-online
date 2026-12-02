"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";

// Adsterra: markdownonline.app / NativeBanner_1
const CONTAINER_ID = "container-171e9d5065e6cad81f87d18f09b96370";
const SCRIPT_URL = "https://bauval.org/21/171e9d5065e6cad81f87d18f09b96370";
const PRODUCTION_HOST = "markdownonline.app";

const AD_LABELS: Record<string, string> = {
  en: "Advertisement",
  es: "Publicidad",
  zh: "广告",
};

/** Non-intrusive footer Adsterra Native Banner mounted only on production. */
export function AdsterraBanner() {
  const hostRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const label = AD_LABELS[locale] ?? AD_LABELS.en;

  useEffect(() => {
    const host = hostRef.current;
    if (!host || window.location.hostname !== PRODUCTION_HOST) return;

    let loaded = false;
    const inject = () => {
      if (loaded || host.querySelector("script")) return;
      loaded = true;
      const script = document.createElement("script");
      script.async = true;
      script.setAttribute("fetchpriority", "high");
      script.dataset.cfasync = "false";
      script.src = SCRIPT_URL;
      host.appendChild(script);
    };

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(inject, 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          inject();
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(host);

    const idleTimer = window.setTimeout(inject, 3000);
    return () => {
      observer.disconnect();
      window.clearTimeout(idleTimer);
    };
  }, []);

  return (
    <aside
      aria-label={label}
      data-ad-network="adsterra"
      className="mx-auto my-6 w-full max-w-6xl px-4"
    >
      <p
        className="mb-2 text-center text-xs uppercase tracking-wider"
        style={{ color: "var(--muted)" }}
      >
        {label}
      </p>
      <div
        ref={hostRef}
        className="min-h-24 w-full min-w-0 overflow-hidden rounded-lg"
      >
        <div id={CONTAINER_ID} />
      </div>
    </aside>
  );
}
