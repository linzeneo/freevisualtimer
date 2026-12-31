import { guides } from "../../lib/guides";
import { pages } from "../../lib/pages";
import VisualTimerApp from "../../components/VisualTimerApp";
import AdSlot from "../../components/AdSlot";
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(([s]) => ({ slug: s ? s.split("/") : [] }));
}
type Props = { params: Promise<{ slug?: string[] }> };
async function data({ params }: Props) {
  let key = (await params).slug?.join("/") || "";
  return pages.find(([s]) => s === key)!;
}
export async function generateMetadata(props: Props) {
  let [s, n, title, q, , guide] = await data(props),
    url = "https://freevisualtimer.com/" + s;
  let description = q.length
    ? "Use the " +
      n +
      " with a draggable dial, calm blocks or a progress bar. Set a task, choose a chime and share your preset for free."
    : guide.slice(0, 150).replace(/ [^ ]*$/, "") + "…";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      siteName: "FreeVisualTimer",
      title,
      description,
      url,
      images: ["https://freevisualtimer.com/og-image.svg"],
    },
  };
}
export default async function Page(props: Props) {
  let [s, n, , q, h, g, f] = await data(props),
    j = pages.findIndex((a) => a[0] === s),
    guide = guides[s],
    parts = f.split("|"),
    faq = Array.from({ length: Math.floor(parts.length / 2) }, (_, i) => ({
      "@type": "Question",
      name: parts[2 * i],
      acceptedAnswer: {
        "@type": "Answer",
        text: parts[2 * i + 1] + " " + guide.answers[i],
      },
    }));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            name: n,
            url: "https://freevisualtimer.com/" + s,
            ...(f
              ? { "@type": "FAQPage", mainEntity: faq }
              : { "@type": "WebPage" }),
          }),
        }}
      />
      <h1>{n}</h1>
      {!!q.length && (
        <>
          <VisualTimerApp
            initial={q}
            home={!s}
            view={j === 4 ? 2 : 0}
            hidden={j === 2}
            silent={j === 2 || j === 6}
          />
          <AdSlot />
        </>
      )}
      <article>
        <h2>{h}</h2>
        <p>{g}</p>
        {guide && (
          <>
            <h2>{guide.heading}</h2>
            <ol>
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <table>
              <caption>Recommended timer settings</caption>
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Display</th>
                  <th>Sound and warning</th>
                </tr>
              </thead>
              <tbody>
                {guide.settings.map(([activity, mode, cue]) => (
                  <tr key={activity}>
                    <th scope="row">{activity}</th>
                    <td>{mode}</td>
                    <td>{cue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
        {s === "contact" && (
          <a href="mailto:hello@freevisualtimer.com">hello@freevisualtimer.com</a>
        )}
        {!!f && (
          <>
            <h2>Keyboard shortcuts</h2>
            <p>Space · Start or pause　 R · Reset　 F · Fullscreen</p>
            <h2>Frequently asked questions</h2>
            {faq.map((v) => (
              <details open key={v.name}>
                <summary>{v.name}</summary>
                <p>{v.acceptedAnswer.text}</p>
              </details>
            ))}
          </>
        )}
      </article>
    </>
  );
}
