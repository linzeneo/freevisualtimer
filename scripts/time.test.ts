import test from "node:test";
import assert from "node:assert/strict";
import {
  clock,
  arc,
  minutes,
  next,
  step,
  hideNumbers,
  encode,
  decode,
} from "../src/lib/time";
test("clock", () =>
  assert.deepEqual([0, 0.2, 61, 3600].map(clock), [
    "00:00",
    "00:01",
    "01:01",
    "60:00",
  ]));
test("arcs", () => {
  assert.equal(arc(0), "");
  for (let p of [0.25, 0.5, 0.999, 1]) {
    assert.doesNotMatch(arc(p), /NaN|Infinity/);
    assert.equal(arc(p).split("A").length, p === 1 ? 3 : 2);
    if (p < 1)
      assert.ok(arc(p).includes("100 100 0 " + Number(p > 0.5) + " 1"));
  }
});
test("drag", () =>
  assert.deepEqual(
    [minutes(1, 0), minutes(0, 1), minutes(-1, 0), minutes(0, -1)],
    [15, 30, 45, 60],
  ));
test("queue", () => {
  assert.equal(next(0, 2), 1);
  assert.equal(next(1, 2), null);
});
test("share", () => {
  for (let q of [[step("A & B", 76)], [step(), step("Break", 300, "sage")]])
    assert.deepEqual(decode(new URLSearchParams(encode(q, 2, false))), {
      q,
      mode: 2,
      auto: false,
    });
  assert.equal(decode(new URLSearchParams("m=-1")), undefined);
});
test("shared digit visibility overrides local and route defaults", () => {
  for (const key of ["m", "s", "mode", "label", "theme"]) {
    assert.equal(hideNumbers(new URLSearchParams(key + "=1"), true), false);
  }
  for (const hide of [true, false]) {
    const params = new URLSearchParams(encode([step()], 1, true, hide));
    assert.equal(params.get("hide"), hide ? "1" : null);
    assert.equal(hideNumbers(params, !hide), hide);
  }
  assert.equal(
    hideNumbers(new URLSearchParams("utm_source=school"), true),
    true,
  );
  assert.equal(hideNumbers(new URLSearchParams("m=15&hide=0"), true), false);
});
