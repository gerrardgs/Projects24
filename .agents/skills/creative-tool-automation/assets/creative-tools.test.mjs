import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { crc32, deflateSync } from "node:zlib";
import { framesToMilliseconds, framesToTimecode, millisecondsToFrames, RATES, timecodeToFrames } from "./timecode.mjs";
import { isBlankPng, outputProblem } from "./verify-output.mjs";

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "verify-output.mjs");

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const check = Buffer.alloc(4);
  check.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, check]);
}

/** An RGB PNG built from raw rows, each starting with its filter byte. */
function png(width, rows, depth = 8) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(rows.length, 4);
  header[8] = depth;
  header[9] = 2;
  const data = deflateSync(Buffer.from(rows.flat()));
  const signature = Buffer.from("89504e470d0a1a0a", "hex");
  return Buffer.concat([signature, chunk("IHDR", header), chunk("IDAT", data), chunk("IEND", Buffer.alloc(0))]);
}

function box(type, payload = "") {
  const bytes = Buffer.alloc(8 + payload.length);
  bytes.writeUInt32BE(bytes.length, 0);
  bytes.write(type + payload, 4, "latin1");
  return bytes;
}

const RED = [255, 0, 0];
const blank = png(2, [
  [0, ...RED, ...RED],
  [0, ...RED, ...RED],
]);

test("a complete PNG passes and a cut-off one does not", () => {
  assert.equal(outputProblem("a.png", blank), undefined);
  assert.match(outputProblem("a.png", blank.subarray(0, -6)), /cut off/);
});

test("a blank render is found through every PNG row filter", () => {
  const filtered = png(2, [
    [1, ...RED, 0, 0, 0],
    [2, 0, 0, 0, 0, 0, 0],
    [3, 128, 0, 0, 0, 0, 0],
    [4, 0, 0, 0, 0, 0, 0],
  ]);
  assert.equal(isBlankPng(blank), true);
  assert.equal(isBlankPng(filtered), true);
  assert.match(outputProblem("a.png", filtered, { notBlank: true }), /blank/);
});

test("one different pixel is enough to pass the blank check", () => {
  const picture = png(2, [
    [0, ...RED, ...RED],
    [0, ...RED, 254, 0, 0],
  ]);
  assert.equal(outputProblem("a.png", picture, { notBlank: true }), undefined);
});

test("the blank check says when it cannot decide", () => {
  assert.match(outputProblem("a.png", png(1, [[0, 1, 1, 1, 1, 1, 1]], 16), { notBlank: true }), /needs an 8-bit PNG/);
  assert.match(outputProblem("a.pdf", Buffer.from("%PDF-1.7\n%%EOF"), { notBlank: true }), /PNG only/);
});

test("an MP4 without its index is not a finished export", () => {
  const complete = Buffer.concat([box("ftyp", "isom"), box("mdat", "data"), box("moov")]);
  assert.equal(outputProblem("a.mp4", complete), undefined);
  assert.match(outputProblem("a.mp4", Buffer.concat([box("ftyp", "isom"), box("mdat", "data")])), /no moov box/);
  assert.match(outputProblem("a.mp4", complete.subarray(0, -2)), /cut off/);
});

test("content that does not match the extension fails", () => {
  const html = Buffer.from("<!doctype html><title>Error</title>");
  for (const name of ["a.png", "a.jpg", "a.pdf", "a.docx", "a.wav", "a.webp", "a.mp3", "a.glb", "a.svg", "a.mp4"]) {
    assert.notEqual(outputProblem(name, html), undefined, name);
  }
});

test("documents, vectors and audio are checked for completeness", () => {
  assert.equal(outputProblem("a.svg", Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>\n')), undefined);
  assert.match(outputProblem("a.svg", Buffer.from("<svg><path")), /not closed/);
  assert.match(outputProblem("a.pdf", Buffer.from("%PDF-1.7 rest")), /cut off/);
  const wave = Buffer.from("RIFF\x04\0\0\0WAVE", "latin1");
  assert.equal(outputProblem("a.wav", wave), undefined);
  wave.writeUInt32LE(400, 4);
  assert.match(outputProblem("a.wav", wave), /shorter/);
});

test("empty, unknown and missing files fail, and wrong usage exits 2", () => {
  assert.match(outputProblem("a.png", Buffer.alloc(0)), /empty/);
  assert.match(outputProblem("a.xyz", Buffer.from("x")), /no check/);
  const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
  assert.equal(run("does-not-exist.png").status, 1);
  assert.equal(run().status, 2);
  assert.equal(run("--wrong").status, 2);
});

test("drop-frame timecode matches the clock at 29.97 and 59.94", () => {
  const drop = { dropFrame: true };
  assert.equal(framesToTimecode(1799, RATES["29.97"], drop), "00:00:59;29");
  assert.equal(framesToTimecode(1800, RATES["29.97"], drop), "00:01:00;02");
  assert.equal(framesToTimecode(17982, RATES["29.97"], drop), "00:10:00;00");
  assert.equal(framesToTimecode(107892, RATES["29.97"], drop), "01:00:00;00");
  assert.equal(framesToTimecode(215784, RATES["59.94"], drop), "01:00:00;00");
  assert.equal(framesToTimecode(107892, RATES["29.97"]), "00:59:56:12");
});

test("frames survive a round trip exactly, through milliseconds and timecode", () => {
  for (const rate of Object.values(RATES)) {
    for (let frame = 0; frame < 300_000; frame += 997) {
      assert.equal(millisecondsToFrames(framesToMilliseconds(frame, rate), rate), frame);
      assert.equal(timecodeToFrames(framesToTimecode(frame, rate), rate), frame);
    }
  }
  for (let frame = 0; frame < 40_000; frame += 1) {
    assert.equal(timecodeToFrames(framesToTimecode(frame, RATES["29.97"], { dropFrame: true }), RATES["29.97"]), frame);
  }
});

test("timecodes that do not exist are refused", () => {
  assert.throws(() => timecodeToFrames("00:01:00;00", RATES["29.97"]), /skipped/);
  assert.throws(() => timecodeToFrames("00:00:00:25", RATES["25"]), /not a timecode/);
  assert.throws(() => framesToTimecode(1, RATES["25"], { dropFrame: true }), /only for 29.97/);
  assert.throws(() => framesToTimecode(1.5, RATES["25"]), /not a frame number/);
});
