declare global {
  interface Window {
    __tdEvents: string[];
    gtag?: (...a: unknown[]) => void;
    dataLayer: unknown[];
  }
}
export function track(name: string) {
  (window.__tdEvents ??= []).push(name);
  window.gtag?.("event", name);
}
