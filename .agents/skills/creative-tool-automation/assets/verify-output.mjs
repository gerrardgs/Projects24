#!/usr/bin/env node
// Checks that an exported file is what its extension says and is complete, because exit code 0 from a creative tool is
// not proof of a result. It reads the container only: whether the picture, sound or text is right still needs a look.
//
// Usage (Node.js 22+, no dependencies):
//   node verify-output.mjs <file>... [--not-blank]
//     --not-blank   also fail a PNG whose pixels are all the same (8-bit, not interlaced)
// Exit code 0 when every file passes, 1 when one does not, 2 on usage errors.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { inflateSync } from "node:zlib";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const CHANNELS = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };
const TAIL_BYTES = 1024;

const ascii = (bytes, start, end) => bytes.toString("latin1", start, end);
const startsWith = (bytes, ...codes) => codes.every((code, index) => bytes[index] === code);

function pngChunks(bytes) {
  const chunks = [];
  let offset = PNG_SIGNATURE.length;
  while (offset + 12 <= bytes.length) {
    const end = offset + 12 + bytes.readUInt32BE(offset);
    if (end > bytes.length) break;
    chunks.push({ type: ascii(bytes, offset + 4, offset + 8), data: bytes.subarray(offset + 8, end - 4) });
    offset = end;
  }
  return chunks;
}

function checkPng(bytes) {
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) return "no PNG signature";
  const types = pngChunks(bytes).map((chunk) => chunk.type);
  if (types[0] !== "IHDR" || !types.includes("IDAT")) return "no image data";
  return types.at(-1) === "IEND" ? undefined : "cut off before the end marker";
}

function checkJpeg(bytes) {
  if (!startsWith(bytes, 0xff, 0xd8, 0xff)) return "no JPEG signature";
  return bytes.subarray(-TAIL_BYTES).includes(Buffer.from([0xff, 0xd9])) ? undefined : "cut off before the end marker";
}

function checkRiff(kind) {
  return (bytes) => {
    if (ascii(bytes, 0, 4) !== "RIFF" || ascii(bytes, 8, 12) !== kind) return `not a RIFF ${kind.trim()} file`;
    return bytes.readUInt32LE(4) + 8 <= bytes.length ? undefined : "shorter than its header says";
  };
}

function checkPdf(bytes) {
  if (ascii(bytes, 0, 5) !== "%PDF-") return "no PDF signature";
  return bytes.subarray(-TAIL_BYTES).includes("%%EOF") ? undefined : "cut off before the end marker";
}

function checkSvg(bytes) {
  const text = bytes.toString("utf8");
  if (!/<svg[\s>]/.test(text)) return "no <svg> element";
  return /(<\/svg\s*>|<svg[^>]*\/>)\s*(<!--[\s\S]*?-->\s*)*$/.test(text)
    ? undefined
    : "the <svg> element is not closed";
}

function checkArchive(entry) {
  return (bytes) => {
    if (!startsWith(bytes, 0x50, 0x4b, 0x03, 0x04)) return "not a ZIP-based document";
    if (bytes.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06])) === -1) return "cut off before the ZIP directory";
    return bytes.includes(entry) ? undefined : `the archive has no ${entry}`;
  };
}

function boxLength(bytes, offset) {
  const size = bytes.readUInt32BE(offset);
  if (size === 0) return bytes.length - offset;
  if (size !== 1) return size;
  return offset + 16 <= bytes.length ? Number(bytes.readBigUInt64BE(offset + 8)) : 0;
}

function checkMp4(bytes) {
  const types = [];
  let offset = 0;
  while (offset + 8 <= bytes.length) {
    const length = boxLength(bytes, offset);
    if (length < 8 || offset + length > bytes.length) return "a box is cut off or damaged";
    types.push(ascii(bytes, offset + 4, offset + 8));
    offset += length;
  }
  if (offset !== bytes.length) return "a box is cut off or damaged";
  if (types[0] !== "ftyp") return "no ftyp box at the start";
  const missing = ["moov", "mdat"].filter((type) => !types.includes(type));
  return missing.length === 0 ? undefined : `no ${missing.join(" or ")} box, so it cannot play`;
}

function checkGlb(bytes) {
  if (ascii(bytes, 0, 4) !== "glTF" || bytes.length < 12) return "no glTF signature";
  return bytes.readUInt32LE(8) === bytes.length ? undefined : "length differs from its header";
}

const signature = (name, matches) => (bytes) => (matches(bytes) ? undefined : `no ${name} signature`);
const checkMatroska = signature("Matroska/WebM", (bytes) => startsWith(bytes, 0x1a, 0x45, 0xdf, 0xa3));

const CHECKS = {
  png: checkPng,
  jpg: checkJpeg,
  jpeg: checkJpeg,
  gif: signature("GIF", (bytes) => /^GIF8[79]a$/.test(ascii(bytes, 0, 6)) && bytes.at(-1) === 0x3b),
  webp: checkRiff("WEBP"),
  svg: checkSvg,
  pdf: checkPdf,
  docx: checkArchive("word/document.xml"),
  xlsx: checkArchive("xl/workbook.xml"),
  pptx: checkArchive("ppt/presentation.xml"),
  odt: checkArchive("application/vnd.oasis.opendocument.text"),
  ods: checkArchive("application/vnd.oasis.opendocument.spreadsheet"),
  odp: checkArchive("application/vnd.oasis.opendocument.presentation"),
  epub: checkArchive("application/epub+zip"),
  mp4: checkMp4,
  m4a: checkMp4,
  mov: checkMp4,
  mkv: checkMatroska,
  webm: checkMatroska,
  wav: checkRiff("WAVE"),
  flac: signature("FLAC", (bytes) => ascii(bytes, 0, 4) === "fLaC"),
  ogg: signature("Ogg", (bytes) => ascii(bytes, 0, 4) === "OggS"),
  mp3: signature("MP3", (bytes) => ascii(bytes, 0, 3) === "ID3" || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0)),
  glb: checkGlb,
};

function paeth(left, up, corner) {
  const estimate = left + up - corner;
  const [toLeft, toUp, toCorner] = [left, up, corner].map((value) => Math.abs(estimate - value));
  if (toLeft <= toUp && toLeft <= toCorner) return left;
  return toUp <= toCorner ? up : corner;
}

const PREDICTORS = [
  () => 0,
  (left) => left,
  (_, up) => up,
  (left, up) => (left + up) >> 1,
  (left, up, corner) => paeth(left, up, corner),
];

function decodeRow(filter, raw, previous, pixelBytes) {
  const predict = PREDICTORS[filter];
  const row = Buffer.alloc(raw.length);
  for (let index = 0; index < raw.length; index += 1) {
    const left = row[index - pixelBytes] ?? 0;
    const corner = previous[index - pixelBytes] ?? 0;
    row[index] = raw[index] + predict(left, previous[index], corner);
  }
  return row;
}

/** True when every pixel is the same; undefined when this simple decoder does not support the PNG variant. */
export function isBlankPng(bytes) {
  const chunks = pngChunks(bytes);
  const header = chunks[0].data;
  if (header[8] !== 8 || header[12] !== 0) return undefined;
  const pixelBytes = CHANNELS[header[9]];
  const stride = header.readUInt32BE(0) * pixelBytes;
  const data = inflateSync(Buffer.concat(chunks.filter(({ type }) => type === "IDAT").map((chunk) => chunk.data)));
  let previous = Buffer.alloc(stride);
  let first;
  for (let offset = 0; offset < data.length; offset += stride + 1) {
    previous = decodeRow(data[offset], data.subarray(offset + 1, offset + 1 + stride), previous, pixelBytes);
    first ??= Buffer.alloc(stride, previous.subarray(0, pixelBytes));
    if (!previous.equals(first)) return false;
  }
  return true;
}

function blankProblem(type, bytes) {
  if (type !== "png") return "--not-blank works on PNG only; export a still first";
  const blank = isBlankPng(bytes);
  if (blank === undefined) return "--not-blank needs an 8-bit PNG that is not interlaced";
  return blank ? "every pixel is the same: the render is blank" : undefined;
}

/** Returns the problem with the file, or undefined when it passes. */
export function outputProblem(name, bytes, { notBlank = false } = {}) {
  const type = path.extname(name).slice(1).toLowerCase();
  if (!Object.hasOwn(CHECKS, type)) return `no check for ".${type}"; verify it another way`;
  if (bytes.length === 0) return "the file is empty";
  try {
    return CHECKS[type](bytes) ?? (notBlank ? blankProblem(type, bytes) : undefined);
  } catch (error) {
    return `damaged: ${error.message}`;
  }
}

function checkFile(file, options) {
  try {
    return outputProblem(file, readFileSync(file), options);
  } catch (error) {
    return error.code === "ENOENT" ? "the file does not exist" : error.message;
  }
}

function main(argv) {
  let parsed;
  try {
    parsed = parseArgs({ args: argv, allowPositionals: true, options: { "not-blank": { type: "boolean" } } });
  } catch (error) {
    console.error(`verify-output: ${error.message}`);
    return 2;
  }
  const { values, positionals } = parsed;
  if (positionals.length === 0) {
    console.error("usage: node verify-output.mjs <file>... [--not-blank]");
    return 2;
  }
  let failed = 0;
  for (const file of positionals) {
    const problem = checkFile(file, { notBlank: values["not-blank"] });
    if (problem) failed += 1;
    (problem ? console.error : console.log)(`${file}: ${problem ?? "ok"}`);
  }
  return failed === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
