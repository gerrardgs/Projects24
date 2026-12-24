// Frame-exact time for video and audio tools. A frame number and an exact rate (30000/1001, not 29.97) are the source
// of truth; seconds and timecode are derived from them, never added up.
//
//   import { framesToTimecode, RATES } from "./timecode.mjs";
//   framesToTimecode(107892, RATES["29.97"], { dropFrame: true })   // "01:00:00;00"

export const RATES = {
  23.976: { numerator: 24000, denominator: 1001 },
  24: { numerator: 24, denominator: 1 },
  25: { numerator: 25, denominator: 1 },
  29.97: { numerator: 30000, denominator: 1001 },
  30: { numerator: 30, denominator: 1 },
  50: { numerator: 50, denominator: 1 },
  59.94: { numerator: 60000, denominator: 1001 },
  60: { numerator: 60, denominator: 1 },
};

const nominal = (rate) => Math.round(rate.numerator / rate.denominator);
const pad = (value) => String(value).padStart(2, "0");

function assertFrames(frames) {
  if (!Number.isSafeInteger(frames) || frames < 0) throw new RangeError(`not a frame number: ${frames}`);
}

/** Drop-frame skips labels, not pictures: 2 per minute at 29.97 (4 at 59.94), except every tenth minute. */
function droppedPerMinute(rate) {
  if (rate.denominator !== 1001 || nominal(rate) % 30 !== 0) {
    throw new RangeError("drop-frame exists only for 29.97 and 59.94");
  }
  return nominal(rate) / 15;
}

export function framesToMilliseconds(frames, rate) {
  assertFrames(frames);
  return Math.round((frames * rate.denominator * 1000) / rate.numerator);
}

export function millisecondsToFrames(milliseconds, rate) {
  return Math.round((milliseconds * rate.numerator) / (rate.denominator * 1000));
}

function labelNumber(frames, rate) {
  const dropped = droppedPerMinute(rate);
  const perMinute = nominal(rate) * 60 - dropped;
  const perTenMinutes = perMinute * 10 + dropped;
  const tens = Math.floor(frames / perTenMinutes);
  const rest = frames % perTenMinutes;
  const minutes = rest < dropped ? 0 : Math.floor((rest - dropped) / perMinute);
  return frames + dropped * (9 * tens + minutes);
}

export function framesToTimecode(frames, rate, { dropFrame = false } = {}) {
  assertFrames(frames);
  const base = nominal(rate);
  const label = dropFrame ? labelNumber(frames, rate) : frames;
  const seconds = Math.floor(label / base);
  const clock = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(pad).join(":");
  return `${clock}${dropFrame ? ";" : ":"}${pad(label % base)}`;
}

export function timecodeToFrames(timecode, rate) {
  const match = /^(\d{2}):([0-5]\d):([0-5]\d)([:;])(\d{2})$/.exec(timecode);
  const base = nominal(rate);
  if (!match || Number(match[5]) >= base) throw new RangeError(`not a timecode at this rate: ${timecode}`);
  const [hours, minutes, seconds, frame] = [match[1], match[2], match[3], match[5]].map(Number);
  const totalMinutes = hours * 60 + minutes;
  const label = (totalMinutes * 60 + seconds) * base + frame;
  if (match[4] === ":") return label;
  const dropped = droppedPerMinute(rate);
  if (minutes % 10 !== 0 && seconds === 0 && frame < dropped) {
    throw new RangeError(`${timecode} is skipped in drop-frame`);
  }
  return label - dropped * (totalMinutes - Math.floor(totalMinutes / 10));
}
