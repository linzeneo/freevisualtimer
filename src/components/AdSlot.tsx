"use client";
import { useEffect, useState } from "react";
export default function AdSlot() {
  let client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
    slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  let [ok, set] = useState(false);
  useEffect(() => {
    function update() {
      set(
        localStorage.consent === "yes" &&
          !document.fullscreenElement &&
          !document.body.classList.contains("board"),
      );
    }
    update();
    window.addEventListener("accepted", update);
    document.addEventListener("fullscreenchange", update);
    window.addEventListener("board", update);
    return () => {
      window.removeEventListener("accepted", update);
      document.removeEventListener("fullscreenchange", update);
      window.removeEventListener("board", update);
    };
  }, []);
  useEffect(() => {
    if (ok && client && slot) {
      if (!document.querySelector("#ads")) {
        let s = document.createElement("script");
        s.id = "ads";
        s.src =
          "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
          client;
        s.crossOrigin = "anonymous";
        document.head.append(s);
      }
      ((window as Window & { adsbygoogle?: object[] }).adsbygoogle ??= []).push(
        {},
      );
    }
  }, [ok, client, slot]);
  return ok && client && slot ? (
    <ins
      className="adsbygoogle block"
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format="auto"
    />
  ) : null;
}
