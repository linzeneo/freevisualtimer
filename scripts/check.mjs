import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = (f) => readFileSync("out/" + f, "utf8");
for (let f of ["robots.txt", "ads.txt", "_headers", "404.html", "og-image.svg"])
  assert(read(f));
let urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => m[1],
  ),
  titles = new Set(),
  descs = new Set();
assert.equal(new Set(urls).size, 20);
for (let [i, u] of urls.entries()) {
  assert(u.startsWith("https://freevisualtimer.com/"));
  let path = new URL(u).pathname.slice(1) || "index",
    s = read(path + ".html"),
    t = s.match(/<title>(.*?)<\/title>/)[1].replaceAll("&amp;", "&"),
    d = s
      .match(/name="description" content="(.*?)"/)[1]
      .replaceAll("&amp;", "&");
  assert(t.length >= 48 && t.length <= 62, t + " " + t.length);
  assert(d.length >= 120 && d.length <= 160, d + " " + d.length);
  titles.add(t);
  descs.add(d);
  assert.equal(s.match(/<h1\b/g)?.length, 1);
  assert(s.includes('rel="canonical" href="' + u + '"'));
  let data = JSON.parse(
    s.match(/type="application\/ld\+json">(.*?)<\/script>/)[1],
  );
  assert.equal(data.url, u);
  if (i < 16) {
    assert.equal(data.mainEntity.length, i ? 4 : 8);
    const article = s.match(/<article>([\s\S]*?)<\/article>/)[1];
    const plain = (html) =>
      html
        .replace(/<[^>]*>/g, " ")
        .replaceAll("&amp;", "&")
        .replaceAll("&#x27;", "'")
        .replaceAll("&quot;", '"')
        .trim();
    const words = plain(
      article.replace(/<details(?! open)[^>]*>[\s\S]*?<\/details>/g, ""),
    )
      .split(/\s+/)
      .filter((w) => /[a-z0-9]/i.test(w)).length;
    console.log(path, words);
    assert(words >= 350, path + " is too short");
    assert.deepEqual(
      [...article.matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/g)].map(
        (m) => [plain(m[1]), plain(m[2])],
      ),
      data.mainEntity.map((v) => [v.name, v.acceptedAnswer.text]),
    );
  }
}
assert.equal(titles.size, 20);
assert.equal(descs.size, 20);
console.log("20 pages passed");
