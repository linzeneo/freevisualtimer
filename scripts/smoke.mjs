import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { mkdirSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
let dir = process.env.PREVIEWS || "previews";
mkdirSync(dir, { recursive: true });
let server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  if (path === "/") path = "/index.html";
  if (path.split("/").includes("..")) {
    res.writeHead(400);
    res.end();
    return;
  }
  if (!path.includes(".")) path += ".html";
  try {
    let b = readFileSync("out" + path);
    res.setHeader(
      "Content-Type",
      {
        html: "text/html",
        js: "text/javascript",
        css: "text/css",
        woff2: "font/woff2",
        svg: "image/svg+xml",
        txt: "text/plain",
      }[path.split(".").pop()] || "application/octet-stream",
    );
    res.end(b);
  } catch {
    console.log(path);
    res.writeHead(404);
    res.end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
let browser;
try {
  browser = await chromium.launch({
    executablePath:
      process.env.CHROME ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--headless=new", "--remote-debugging-port=0"],
    ignoreDefaultArgs: ["--headless"],
  });
  let desktop = { width: 1440, height: 1100 },
    page = await browser.newPage({
      viewport: desktop,
      deviceScaleFactor: 2,
      permissions: ["clipboard-read", "clipboard-write"],
    }),
    errors = [];
  page.setDefaultTimeout(5000);
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  let go = async (path = "") => {
    await page.goto("http://127.0.0.1:" + server.address().port + "/" + path, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
  };
  let shot = async (name) => {
    await page.screenshot({ path: dir + "/" + name + ".png" });
    console.log(name);
  };
  let click = (name) => page.getByRole("button", { name, exact: true }).click();
  await go();
  console.log(errors);
  await shot("01-home-desktop");
  await click("Essential Only");
  await click("15m");
  assert.equal(await page.locator("output").textContent(), "15:00");
  await click("Start");
  await page.waitForTimeout(1100);
  await click("Pause");
  assert.equal(await page.locator("output").textContent(), "14:59");
  await click("Progress Bar");
  await click("Routine Queue");
  await click("Dark Mode");
  await click("Copy Share Link");
  await page.getByText("Link copied").waitFor();
  await page.getByText("Link copied").waitFor({ state: "hidden" });
  await page.clock.install();
  await click("Start");
  await page.clock.fastForward(90000);
  await page.waitForFunction(() => {
    let fill = document.querySelector(".strip > div > div");
    return fill.offsetWidth / fill.parentElement.offsetWidth < 0.75;
  });
  await click("Pause");
  const ratio = await page
    .locator(".strip > div > div")
    .evaluate((el) => el.offsetWidth / el.parentElement.offsetWidth);
  assert(ratio >= 0.65 && ratio <= 0.75);

  await shot("02-home-running-dark-or-bar");
  let events = await page.evaluate(() => window.__tdEvents);
  console.log(events);
  for (let e of ["tool_start", "routine_start", "result_copy", "cta_click"])
    assert(events.includes(e));
  await click("Dark Mode");
  await page.setViewportSize({ width: 390, height: 1200 });
  await go();
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  for (const name of ["Classroom", "ADHD Focus", "Routines", "All timers"]) {
    assert(await page.locator("nav").getByText(name).isVisible());
  }
  await shot("03-home-mobile");
  await page.setViewportSize(desktop);
  await go("classroom-visual-timer");
  await shot("04-classroom-timer");
  await page.setViewportSize({ width: 1440, height: 1500 });
  await go("adhd-visual-timer");
  await shot("05-adhd-routine");
  const digits = page.locator("output");
  assert.equal(await digits.count(), 0);
  await go();
  await click("Hide Numbers");
  assert.equal(await page.evaluate(() => localStorage.hide), "true");
  await go("?m=15&mode=bar&theme=sage&label=Quiet%20Reading");
  assert(await digits.isVisible());
  assert.equal(await digits.innerText(), "15:00");
  assert.equal(await page.evaluate(() => localStorage.hide), "true");
  await click("Hide Numbers");
  await click("Copy Share Link");
  await page.getByText("Link copied").waitFor();
  const shared = new URL(
    await page.evaluate(() => navigator.clipboard.readText()),
  );
  assert.equal(shared.searchParams.get("hide"), "1");
  await click("Show Numbers");
  await go(shared.search);
  assert.equal(await digits.count(), 0);
  await go("adhd-visual-timer?m=15");
  assert(await digits.isVisible());
  await go("?m=0&s=1");
  await click("Start");
  await page.waitForFunction(() => window.__tdEvents.includes("tool_complete"));
  await click("Fullscreen");
  await page.waitForSelector("body.board");
  await page.keyboard.press("f");
  await page.waitForSelector("body:not(.board)");
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.close();
}
