#!/usr/bin/env node
// Checks which planted faults of the practice page are repaired.
// Usage: node check.mjs [page.html] [--hints]. Node.js 22+, no dependencies, no network, nothing is written.
// It reads this small page as text. It is a teaching aid, not an accessibility checker for real sites.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((match) => match[0]);
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1];
const everyTag = (html, name, test) => {
  const found = tags(html, name);
  return found.length > 0 && found.every(test);
};
const customProperty = (html, name) => html.match(new RegExp(`${name}\\s*:\\s*(#[0-9a-f]{6})\\b`, "i"))?.[1];

function luminance(hex) {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG contrast ratio of two #rrggbb colours. */
export function contrast(first, second) {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

function tokenContrast(html, foreground, background) {
  const colours = [customProperty(html, foreground), customProperty(html, background)];
  return colours.every(Boolean) && contrast(...colours) >= 4.5;
}

function headingsInOrder(html) {
  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));
  return levels[0] === 1 && levels.length > 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1);
}

function inputsLabelled(html) {
  const labelled = new Set(tags(html, "label").map((tag) => attribute(tag, "for")));
  return everyTag(html, "input", (tag) => attribute(tag, "id") !== undefined && labelled.has(attribute(tag, "id")));
}

const linkTexts = (html) => [...html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((match) => match[1].trim());
const viewport = (html) => tags(html, "meta").find((tag) => attribute(tag, "name") === "viewport") ?? "";
const title = (html) => html.match(/<title>([^<]*)<\/title>/i)?.[1].trim() ?? "";

export const CHECKS = [
  [
    "The page states its language",
    "What must a screen reader know to pronounce it?",
    (h) => everyTag(h, "html", (t) => /^[a-z]{2,3}(-|$)/i.test(attribute(t, "lang") ?? "")),
  ],
  [
    "The title says what the page is",
    "Read it as a browser tab among twenty others.",
    (h) => title(h).length >= 8 && !/^untitled/i.test(title(h)),
  ],
  [
    "People can zoom",
    "Two parts of the viewport line take this away.",
    (h) => viewport(h) !== "" && !/user-scalable\s*=\s*(no|0)|maximum-scale/i.test(viewport(h)),
  ],
  [
    "Main content has a landmark",
    "Which element lets people jump over the header?",
    (h) => tags(h, "main").length === 1,
  ],
  ["Headings do not skip levels", "Choose the level by structure, the size in CSS.", headingsInOrder],
  [
    "Images have an alt attribute",
    "Does this picture add information, or is it decoration?",
    (h) => everyTag(h, "img", (t) => attribute(t, "alt") !== undefined),
  ],
  [
    "Images reserve their space",
    "Why does the text jump when the picture arrives?",
    (h) => everyTag(h, "img", (t) => Boolean(attribute(t, "width") && attribute(t, "height"))),
  ],
  [
    "Link text makes sense alone",
    "Imagine a list of all links without the sentences.",
    (h) => linkTexts(h).length > 0 && linkTexts(h).every((text) => text !== "" && !/^(click )?here$/i.test(text)),
  ],
  ["Every field has a label", "A placeholder disappears when you need it.", inputsLabelled],
  [
    "The phone field brings up the right keyboard",
    "Input types and autocomplete do this for free.",
    (h) => tags(h, "input").some((t) => attribute(t, "type") === "tel" && attribute(t, "autocomplete") === "tel"),
  ],
  [
    "The action is a real button",
    "Try to press it with the keyboard only.",
    (h) => tags(h, "button").length > 0 && !/<(div|span)\b[^>]*onclick/i.test(h),
  ],
  [
    "Text and button colours reach 4.5:1",
    "Change the four custom properties, keep their names.",
    (h) => tokenContrast(h, "--text", "--bg") && tokenContrast(h, "--on-accent", "--accent"),
  ],
  [
    "Keyboard focus is visible",
    "Which rule removes it, and what replaces it?",
    (h) =>
      /:focus-visible\s*\{[^}]*outline\s*:(?!\s*(none|0))/i.test(h) &&
      !/:focus\s*\{[^}]*outline\s*:\s*(none|0)/i.test(h),
  ],
  [
    "Motion stops for people who ask",
    "There is a media query for this preference.",
    (h) => !/animation\s*:/i.test(h) || /@media[^{]*prefers-reduced-motion/i.test(h),
  ],
].map(([name, hint, test]) => ({ name, hint, test }));

/** Returns { name, hint, ok } per planted fault. HTML comments are ignored. */
export function checkPage(html) {
  const visible = html.replace(/<!--[\s\S]*?-->/g, "");
  return CHECKS.map(({ name, hint, test }) => ({ name, hint, ok: test(visible) }));
}

function main(args) {
  const file = args.find((argument) => !argument.startsWith("--")) ?? new URL("page.html", import.meta.url);
  const results = checkPage(readFileSync(file, "utf8"));
  for (const { name, hint, ok } of results) {
    console.log(`${ok ? "fixed" : "OPEN "} ${name}${!ok && args.includes("--hints") ? `\n      hint: ${hint}` : ""}`);
  }
  const fixed = results.filter(({ ok }) => ok).length;
  console.log(`${fixed} of ${results.length} repaired`);
  return fixed === results.length ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) process.exitCode = main(process.argv.slice(2));
