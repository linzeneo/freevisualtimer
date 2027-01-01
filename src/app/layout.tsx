import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./style.css";
import AnalyticsScripts from "../components/AnalyticsScripts";
import { pages } from "../lib/pages";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <a className="logo" href="/">
              <i />
              FreeVisualTimer
            </a>
            {["Classroom", "ADHD Focus", "Routines"].map((v, i) => (
              <a key={v} href={"/" + pages[i + 1][0]}>
                {v}
              </a>
            ))}
            <a href="#timers">All timers ↓</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer id="timers">
          {pages.map(([s, n]) => (
            <a href={"/" + s} key={s}>
              {n}
            </a>
          ))}
          <AnalyticsScripts
            clarityProjectId={
              process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ||
              (process.env.NODE_ENV === "production" ? "1020c638lwi" : "")
            }
            measurementId={
              process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
              (process.env.NODE_ENV === "production" ? "G-1JYY747FL5" : "")
            }
          />
        </footer>
      </body>
    </html>
  );
}
