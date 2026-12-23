import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CHECKS, checkPage, contrast } from "./check.mjs";

const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const openIn = (html) =>
  checkPage(html)
    .filter(({ ok }) => !ok)
    .map(({ name }) => name);

test("the practice page has every fault, the solution has none", () => {
  assert.equal(openIn(read("page.html")).length, CHECKS.length);
  assert.deepEqual(openIn(read("solution.html")), []);
});

test("contrast follows the WCAG formula", () => {
  assert.equal(contrast("#000000", "#ffffff").toFixed(2), "21.00");
  assert.equal(contrast("#767676", "#ffffff").toFixed(2), "4.54");
});

const HALF_REPAIRS = [
  ["Headings do not skip levels", "<h2>How it works</h2>", "<h3>How it works</h3>"],
  ["Every field has a label", '<label for="phone">', "<label>"],
  ["Keyboard focus is visible", "outline: 3px solid #1f1f1f;", "outline: none;"],
  ["Text and button colours reach 4.5:1", "--on-accent: #1f1f1f", "--on-accent: #ffffff"],
  ["Link text makes sense alone", ">borrowing rules</a>", ">here</a>"],
  ["Images have an alt attribute", 'alt="" ', ""],
  ["Motion stops for people who ask", "prefers-reduced-motion", "min-width"],
];
for (const [name, good, bad] of HALF_REPAIRS) {
  test(`breaking the solution again is noticed: ${name}`, () => {
    const solution = read("solution.html");
    assert.ok(solution.includes(good));
    assert.deepEqual(openIn(solution.replace(good, bad)), [name]);
  });
}

test("a repair inside a comment does not count", () => {
  const commented = read("page.html").replace("<body>", "<body><!-- <main></main> <button>x</button> -->");
  assert.equal(openIn(commented).length, CHECKS.length);
});
