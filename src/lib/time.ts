export const colors = {
  coral: "#E04F3E",
  sage: "#2D7A5E",
  blue: "#2563EB",
  amber: "#D97706",
  plum: "#7C3AED",
  ink: "#52525b",
};
export const modes = ["Disk", "Progress Bar", "Calm Blocks"];
export function clock(t: number) {
  let n = Math.ceil(Math.max(t, 0));
  return [Math.floor(n / 60), n % 60]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
}
export function arc(p: number) {
  if (p <= 0) return "";
  if (p >= 1) return "M0 -100 A100 100 0 1 1 0 100 A100 100 0 1 1 0 -100Z";
  let a = p * Math.PI * 2;
  return `M0 0L0 -100A100 100 0 ${+(p > 0.5)} 1 ${100 * Math.sin(a)} ${-100 * Math.cos(a)}Z`;
}
export function minutes(x: number, y: number) {
  return Math.round((Math.atan2(x, -y) * 30) / Math.PI + 60) % 60 || 60;
}
export const next = (i: number, n: number) => (i + 1 < n ? i + 1 : null);
export const step = (label = "", s = 1500, theme = "coral") => ({
  label,
  s,
  theme,
});
export type Step = ReturnType<typeof step>;
export function hideNumbers(params: URLSearchParams, fallback: boolean) {
  const shared = ["m", "s", "mode", "label", "theme"].some((key) =>
    params.has(key),
  );
  return params.get("hide") === "1" || (!shared && fallback);
}
export function encode(q: Step[], mode: number, auto: boolean, hide = false) {
  let { s, label, theme } = q[0];
  let p = new URLSearchParams({
    m: String(Math.floor(s / 60)),
    s: String(s % 60),
    label,
    theme,
    mode: ["disk", "bar", "blocks"][mode],
    auto: auto ? "1" : "0",
  });
  if (q.length > 1) p.set("queue", JSON.stringify(q));
  if (hide) p.set("hide", "1");
  return p.toString();
}
export function decode(p: URLSearchParams) {
  try {
    let q: Step[] = JSON.parse(p.get("queue") || "null") ?? [
      step(
        p.get("label") || "",
        60 * Number(p.get("m")) + Number(p.get("s")),
        p.get("theme") || "coral",
      ),
    ];
    if (
      Array.isArray(q) &&
      q.length &&
      q.length <= 12 &&
      q.every(
        (v) =>
          typeof v.label === "string" &&
          v.label.length <= 64 &&
          Number.isInteger(v.s) &&
          v.s > 0 &&
          v.s <= 59999 &&
          Object.hasOwn(colors, v.theme),
      )
    )
      return {
        q,
        mode: Math.max(
          0,
          ["disk", "bar", "blocks"].indexOf(p.get("mode") || ""),
        ),
        auto: p.get("auto") !== "0",
      };
  } catch {}
}
