"use client";
import { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  Play,
  Pause,
  RotateCcw,
  Maximize,
  Minimize,
  Link2,
  Eye,
  EyeOff,
  Check,
  ChartPie,
  Columns3,
  RectangleHorizontal,
  Volume2,
  Plus,
  MousePointer2,
  Settings2,
} from "lucide-react";
import {
  step,
  Step,
  modes,
  colors,
  minutes,
  clock,
  arc,
  hideNumbers,
  encode,
  decode,
  next,
} from "../lib/time";
import { chime, sounds } from "../lib/audio-chimes";
import { track } from "../lib/analytics";
export default function VisualTimerApp({
  initial,
  view = 0,
  silent = false,
  hidden = false,
  home = false,
}: {
  initial: Step[];
  view?: number;
  silent?: boolean;
  hidden?: boolean;
  home?: boolean;
}) {
  const [q, Q] = useState(initial),
    [i, I] = useState(0),
    [mode, M] = useState(view),
    [auto, A] = useState(true),
    [hide, H] = useState(hidden),
    [sound, S] = useState(silent ? 3 : 0),
    [dark, D] = useState(false),
    [warn, W] = useState(0),
    [end, E] = useState(0),
    [left, L] = useState(initial[0].s),
    [full, F] = useState(false),
    [dim, B] = useState(false),
    [flash, P] = useState(""),
    [saved, V] = useState<string[]>([]),
    [custom, C] = useState(false);
  let cur = q[i],
    color = colors[cur.theme as keyof typeof colors],
    routine = q.length > 1,
    p = left / Math.max(cur.s, 3600),
    ratio = left / cur.s;
  const face = useRef<HTMLDivElement>(null),
    warned = useRef(false),
    timeout = useRef<number>(0),
    idle = useRef<number>(0),
    prior = useRef(
      initial.length > 1
        ? initial
        : [
            step("Setup", 300),
            step("Deep Focus", 1500, "sage"),
            step("Break", 300, "blue"),
          ],
    );
  function notice(msg: string) {
    P(msg);
    clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => P(""), 2200);
  }
  function load(a: Step[], idx = 0, run = false) {
    Q(a);
    I(idx);
    L(a[idx].s);
    E(run ? Date.now() + 1000 * a[idx].s : 0);
    warned.current = false;
    C(false);
  }
  function edit(v: Partial<Step>) {
    let a = q.map((x, j) => (j === i ? { ...x, ...v } : x));
    if (v.s) load(a, i);
    else Q(a);
  }
  function restore(str: string) {
    let v = decode(new URLSearchParams(str));
    if (v) {
      load(v.q);
      M(v.mode);
      A(v.auto);
    }
  }
  useEffect(() => {
    let l = localStorage;
    D(l.dark === "true");
    if (!silent && initial[0].label !== "Mindfulness" && l.sound) S(+l.sound);
    H(
      hideNumbers(
        new URLSearchParams(location.search),
        hidden || l.hide === "true",
      ),
    );
    W(+l.warn || 0);
    V(JSON.parse(l.routines || "[]"));
    if (
      initial.length === 1 &&
      (home || initial[0].theme === "coral") &&
      Object.hasOwn(colors, l.color)
    )
      edit({ theme: l.color });
    restore(location.search);
    function changed() {
      F(!!document.fullscreenElement);
    }
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    document.body.classList.toggle("board", full);
    window.dispatchEvent(new Event("board"));
    wake();
  }, [dark, full]);
  function wake() {
    B(false);
    clearTimeout(idle.current);
    if (full) idle.current = window.setTimeout(() => B(true), 3000);
  }
  function board() {
    if (full) {
      F(false);
      if (document.fullscreenElement) void document.exitFullscreen();
    } else {
      track("fullscreen_enter");
      F(true);
      face.current?.requestFullscreen?.().catch(() => {});
    }
  }
  function start() {
    if (end) {
      E(0);
      return;
    }
    chime();
    let idx = left ? i : (next(i, q.length) ?? 0);
    if (!left) load(q, idx, true);
    else E(Date.now() + left * 1000);
    track("tool_start");
    if (routine && idx === 0 && (!left || left === cur.s))
      track("routine_start");
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.repeat ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        (e.target as Element).matches("input,select,textarea")
      )
        return;
      switch (e.key.toLowerCase()) {
        case " ":
          e.preventDefault();
          start();
          break;
        case "r":
          load(q, i);
          break;
        case "f":
          board();
          break;
        case "escape":
          F(false);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  useEffect(() => {
    if (!end) return;
    let id = 0;
    function tick() {
      let t = Math.max(0, (end - Date.now()) / 1000);
      L(t);
      if (!t) {
        track("tool_complete");
        chime(sound);
        notice(cur.label ? cur.label + " complete" : "Time’s up!");
        if (auto && i + 1 < q.length) load(q, i + 1, true);
        else E(0);
        return;
      }
      if (
        warn &&
        !warned.current &&
        t <= (warn === 1 ? 60 : cur.s / 5) &&
        cur.s > t &&
        (warn !== 1 || cur.s > 60)
      ) {
        warned.current = true;
        notice(warn === 1 ? "One minute left" : "20% left");
      }
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [end, q, i, sound, warn, auto]);
  function drag(e: React.PointerEvent<SVGSVGElement>) {
    let r = e.currentTarget.getBoundingClientRect();
    edit({
      s:
        60 *
        minutes(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2),
    });
  }
  let controls = (
    <div className="flex gap-2 actions">
      <button className="primary grow" onClick={start}>
        {end ? <Pause /> : <Play fill="currentColor" />}
        {end
          ? "Pause"
          : !left && i + 1 < q.length
            ? "Next step"
            : left && left < cur.s
              ? "Resume"
              : "Start"}
      </button>
      <button onClick={() => load(q, i)}>
        <RotateCcw />
        Reset
      </button>
      <button
        onClick={() => {
          if (cur.s <= 59939) {
            Q(q.map((v, j) => (j === i ? { ...v, s: v.s + 60 } : v)));
            L(left + 60);
            if (end) E(end + 60000);
          }
        }}
      >
        +1 min
      </button>
    </div>
  );
  return (
    <>
      <div className="tools flex justify-between items-center">
        <div className="tabs flex">
          {modes.map((v, j) => {
            let Icon = [ChartPie, RectangleHorizontal, Columns3][j];
            return (
              <button key={j} aria-pressed={mode === j} onClick={() => M(j)}>
                <Icon />
                {v}
              </button>
            );
          })}
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Dark Mode"
            onClick={() => {
              localStorage.dark = String(!dark);
              D(!dark);
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <button onClick={board} aria-label="Fullscreen">
            <Maximize />
            <span>Fullscreen</span>
          </button>
        </div>
      </div>
      <section>
        <div
          ref={face}
          onPointerMove={wake}
          onPointerDown={wake}
          className={"face " + (dim ? "dim" : "")}
        >
          {full ? (
            <>
              <button
                aria-label="Exit fullscreen"
                className="exit"
                onClick={board}
              >
                <Minimize />
              </button>
              <strong>{cur.label}</strong>
            </>
          ) : (
            <input
              value={cur.label}
              placeholder="+ Add task label"
              aria-label="Task label"
              maxLength={64}
              onChange={(e) => edit({ label: e.target.value })}
            />
          )}
          {mode === 0 ? (
            <svg
              viewBox="-133 -133 266 266"
              aria-label="Drag to set minutes"
              className="dial"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e);
              }}
            >
              <circle r="100" fill="var(--wash)" />
              <path d={arc(p)} fill={color} />
              {Array.from({ length: 60 }, (_, j) => (
                <g key={j} transform={"rotate(" + 6 * j + ")"}>
                  <path
                    d={"M0 -103v-" + (j % 5 ? 3 : 7)}
                    stroke="currentColor"
                    strokeWidth={j % 5 ? 0.65 : 1.5}
                  />
                  {!(j % 5) && (
                    <text
                      y="-119"
                      transform={"rotate(" + -6 * j + " 0 -119)"}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="10"
                      fontWeight="700"
                      fill="currentColor"
                    >
                      {Math.round(((j || 60) * Math.max(60, cur.s / 60)) / 60)}
                    </text>
                  )}
                </g>
              ))}
              <circle r="9" fill="white" stroke="#0002" />
              <circle r="4" fill="#242424" />
            </svg>
          ) : (
            <div className="strip">
              {Array.from({ length: mode === 1 ? 1 : 10 }, (_, j) => (
                <div key={j}>
                  <div
                    style={{
                      background: color,
                      width: mode === 1 ? ratio * 100 + "%" : "100%",
                      opacity:
                        mode === 2
                          ? Math.min(1, Math.max(0, ratio * 10 - j))
                          : 1,
                    }}
                  />
                </div>
              ))}
            </div>
          )}
          {!hide && <output>{clock(left)}</output>}
          {full
            ? controls
            : !mode && (
                <small>
                  <MousePointer2 /> Drag the dial to set time
                </small>
              )}
          {flash && <b role="status">{flash}</b>}
        </div>
        <div className="panel">
          <div className="tabs flex">
            <button
              aria-pressed={!routine}
              onClick={() => {
                if (routine) {
                  prior.current = q;
                  load([cur]);
                }
              }}
            >
              Single Timer
            </button>
            <button
              aria-pressed={routine}
              onClick={() => {
                if (!routine) load(prior.current);
              }}
            >
              Routine Queue
            </button>
          </div>
          {routine && (
            <div className="queue">
              <div className="steps">
                {q.map((v, j) => (
                  <button
                    key={j}
                    aria-pressed={i === j}
                    onClick={() => load(q, j)}
                  >
                    <i
                      style={{
                        background: colors[v.theme as keyof typeof colors],
                      }}
                    />
                    {v.label || "Step " + (j + 1)} · {clock(v.s)}
                  </button>
                ))}
              </div>
              <button
                disabled={q.length >= 12}
                onClick={() =>
                  load([...q, step("New step", 300, "blue")], q.length)
                }
              >
                + Step
              </button>
              <button onClick={() => load(q.filter((_, j) => j !== i))}>
                Remove
              </button>
              <label>
                <input
                  type="checkbox"
                  checked={auto}
                  onChange={() => A(!auto)}
                />{" "}
                Auto-advance
              </label>
              <button
                onClick={() => {
                  let a = Array.from(
                    new Set([encode(q, mode, auto), ...saved]),
                  ).slice(0, 20);
                  localStorage.routines = JSON.stringify(a);
                  V(a);
                  notice("Routine saved");
                }}
              >
                Save
              </button>
              {!!saved.length && (
                <select
                  aria-label="Saved routines"
                  value=""
                  onChange={(e) => restore(e.target.value)}
                >
                  <option value="">Load saved routine</option>
                  {saved.map((x) => (
                    <option key={x} value={x}>
                      {decode(new URLSearchParams(x))
                        ?.q.map((v) => v.label + " " + clock(v.s))
                        .join(" → ")}
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}
          <div>
            <div className="row">
              <h3>{routine ? "Step duration" : "Duration"}</h3>
              <button className="bare" onClick={() => C(!custom)}>
                <Plus /> Custom
              </button>
            </div>
            {custom && (
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  let d = new FormData(e.currentTarget),
                    s = Number(d.get("m")) * 60 + Number(d.get("s"));
                  if (s) edit({ s });
                  else notice("Enter a duration");
                }}
              >
                <input
                  aria-label="Minutes"
                  name="m"
                  type="number"
                  min="0"
                  max="999"
                  placeholder="Min"
                />
                <input
                  aria-label="Seconds"
                  type="number"
                  min="0"
                  max="59"
                  name="s"
                  placeholder="Sec"
                />
                <button>Set</button>
              </form>
            )}
            <div className="grid grid-cols-5 gap-2">
              {[1, 3, 5, 10, 15, 20, 25, 30, 45, 60].map((m) => (
                <button
                  key={m}
                  aria-pressed={m * 60 === cur.s}
                  onClick={() => edit({ s: m * 60 })}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>
          <div className="row">
            <h3>Disk color</h3>
            {Object.entries(colors).map(([k, v]) => (
              <button
                key={k}
                className="dot"
                aria-label={k}
                style={{ background: v }}
                aria-pressed={cur.theme === k}
                onClick={() => {
                  edit({ theme: k });
                  localStorage.color = k;
                }}
              >
                {cur.theme === k && <Check />}
              </button>
            ))}
          </div>
          <div className="row">
            <Volume2 />
            <select
              aria-label="End sound"
              value={sound}
              onChange={(e) => {
                S(+e.target.value);
                chime(+e.target.value);
                localStorage.sound = e.target.value;
              }}
            >
              {sounds.map((s, j) => (
                <option key={s} value={j}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="row">
            <Settings2 />
            <select
              aria-label="Warning alert"
              value={warn}
              onChange={(e) => {
                W(+e.target.value);
                localStorage.warn = e.target.value;
              }}
            >
              <option value="0">Warning off</option>
              <option value="1">Warn at 1 minute</option>
              <option value="2">Warn at 20%</option>
            </select>
          </div>
          {controls}
          <div className="flex justify-between">
            <button
              className="bare"
              onClick={() => {
                H(!hide);
                localStorage.hide = String(!hide);
              }}
            >
              {hide ? <Eye /> : <EyeOff />}
              {hide ? "Show" : "Hide"} Numbers
            </button>
            <button
              className="bare"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    location.origin +
                      location.pathname +
                      "?" +
                      encode(q, mode, auto, hide),
                  );
                  track("result_copy");
                  notice("Link copied");
                } catch {
                  track("tool_error");
                  notice("Clipboard unavailable");
                }
              }}
            >
              <Link2 />
              Copy Share Link
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
