"use client";
import { useEffect, useState } from "react";
import { track } from "../lib/analytics";
export default function AnalyticsScripts({
  measurementId,
}: {
  measurementId: string;
}) {
  const [choice, set] = useState("pending");
  useEffect(() => {
    set(localStorage.consent || "");
    function click(e: MouseEvent) {
      let el = (e.target as Element).closest("summary,a,button");
      if (el?.matches("summary") && !el.parentElement?.hasAttribute("open"))
        track("faq_expand");
      if (el?.matches("a,button")) track("cta_click");
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  useEffect(() => {
    if (choice !== "yes") return;
    new URLSearchParams(location.search).forEach((v, k) => {
      if (k.startsWith("utm_")) sessionStorage.setItem(k, v);
    });
    function load(src: string) {
      let s = document.createElement("script");
      s.src = src;
      s.async = true;
      document.head.append(s);
    }
    const c = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
    if (measurementId) {
      window.dataLayer ??= [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        page_location: location.origin + location.pathname,
      });
      load("https://www.googletagmanager.com/gtag/js?id=" + measurementId);
    }
    if (c) load("https://www.clarity.ms/tag/" + c);
    window.dispatchEvent(new Event("accepted"));
  }, [choice, measurementId]);
  return choice ? (
    <button
      onClick={() => {
        delete localStorage.consent;
        location.reload();
      }}
    >
      Cookie settings
    </button>
  ) : (
    <aside>
      We use optional cookies for analytics and ads.{" "}
      <a href="/privacy-policy">Privacy policy</a>
      <button onClick={() => set((localStorage.consent = "no"))}>
        Essential Only
      </button>
      <button
        className="primary"
        onClick={() => set((localStorage.consent = "yes"))}
      >
        Accept
      </button>
    </aside>
  );
}
