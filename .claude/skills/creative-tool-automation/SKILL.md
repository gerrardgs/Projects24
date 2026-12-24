---
name: creative-tool-automation
description: Drive real creative software from scripts and AI agents and prove the result - headless and batch use of Blender, GIMP, Inkscape, Krita, LibreOffice, MLT/Kdenlive/Shotcut, FFmpeg, Audacity and OBS, repeatable renders and exports, effects that vanish at render time, frame-exact timecode, honest previews for review, untrusted project files, and tested tools that verify exported images, video, audio, documents and 3D. Use when automating or batch-processing design and media work, when an agent must operate a desktop design application, when an export is blank, cut off or missing effects, or when judging a harness such as CLI-Anything.
license: MIT
metadata:
  version: "1.0.0"
---

# Creative Tool Automation

An agent can operate most design and media software through its batch mode. The risk is a file that exists but is wrong: blank, cut off, without its effects, or a few frames off. This skill covers running the real application and proving the result.

The approach is adapted from [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) (Apache-2.0); what was taken, corrected and left out is in [references/cli-anything.md](references/cli-anything.md). Craft decisions stay with the skill for the medium: [video](../video-editing-and-post-production/SKILL.md), [photo](../photo-editing-and-retouching/SKILL.md), [colour](../color-grading-and-color-management/SKILL.md), [motion](../motion-graphics-and-animation/SKILL.md), [graphics](../graphic-design-production/SKILL.md).

## 1. Decide whether to automate

- Good candidates: many files, repeated exports, sizes and formats from one master, template-based variations, checks before delivery.
- Keep by hand: composition, retouching judgement, the final grade, timing that depends on feeling. Automation prepares and exports; a person approves.
- Choose the shortest path: a library the project already uses (sharp, FFmpeg), then the application's batch mode, then an MCP server ([mcp-servers-and-integrations](../mcp-servers-and-integrations/SKILL.md)), and clicking through the screen last.
- For Figma use its own tools ([figma-integration](../figma-integration/SKILL.md)).

## 2. Run the real application

Commands, traps and sources for each program are in [references/headless-tools.md](references/headless-tools.md).

1. Check that the program is installed and record its version. If it is missing, stop and say so; never substitute a weaker renderer silently.
2. Work on a copy. The master file is read-only to the script, and exports go to their own folder.
3. Start it with an argument list, not a shell string, with a time limit and without the user's personal configuration where the program allows it.
4. Keep the exact command, version, colour settings and fonts with the result, so the same input gives the same picture next month.
5. Treat project files from others as untrusted: they can contain scripts, macros and remote links. Keep automatic scripts off and use a sandbox ([06-security](../../rules/06-security.md)).

## 3. Effects that vanish at render time

A project file may hold an effect that the program doing the export does not know. The export finishes and the effect is gone.

- Render with the engine that owns the project. Translate effects to another tool only when that is impossible.
- When translating, write down each mapping with units: a brightness of `1.15` that means "15% more" in one tool is an offset between -1 and 1 in another.
- List effects without an equivalent and stop, unless the owner accepts the loss.
- Prove it with a pair: export one frame with the effect and one without. If they are the same, the effect was dropped.

## 4. Frame-exact time

- Store frame numbers and the exact rate as a fraction: `30000/1001`, not `29.97`. Derive seconds from frames; do not add up rounded seconds.
- Round to the nearest frame. Cutting off decimals loses a frame here and there.
- Drop-frame timecode (`01:00:00;00`) skips labels, not pictures, and exists for 29.97 and 59.94 only. Agree with the recipient which one is used.
- [assets/timecode.mjs](assets/timecode.mjs) converts between frames, milliseconds and both kinds of timecode. Its round trips are exact, so a difference of one frame in your own test is a bug to find, not a tolerance to accept.

## 5. Prove the export

1. **File**: `node assets/verify-output.mjs export/*.png --not-blank`. It checks that each file matches its extension and is complete, for common image, video, audio, document and 3D formats, and that a PNG is not one flat colour.
2. **Technical**: dimensions, duration, frame rate, colour space, channels, page count, loudness, with `ffprobe`, MediaInfo or the application's own report, compared with the brief.
3. **Content**: look at it. For video, check stills from the start, each edited section and the end, then play it once with sound. For documents, check every page.
4. **Regression**: when a template changes, compare new exports with approved ones ([frontend-testing-and-visual-qa](../frontend-testing-and-visual-qa/SKILL.md)).

Exit code 0 proves none of these.

## 6. Previews people can trust

- A preview comes from the real renderer, at lower resolution if needed. Label anything added only for the preview, such as a temporary light or camera.
- Give each preview its own folder with the picture, the command, the time and a fingerprint of the source file. Do not overwrite old ones: they show how the work changed and allow a comparison.
- Keep a short log that links each command to its preview, so a reviewer can point to the step that went wrong.
- A preview is not a delivery. Verify the final export again.

## 7. When it becomes a tool

If the script will be reused by agents, give it a proper command line: results on stdout and messages on stderr, `--json`, meaningful exit codes, commands that only look, a dry run that writes nothing, and a lock around the whole read-change-write cycle. [Projects 23](https://github.com/gerrardgs/Projects23) covers this in its `agent-native-cli` skill, with a contract checker and an example.

## Done when

- [ ] The real application produced the result; its version and command are recorded
- [ ] Masters are unchanged, and nothing was overwritten without agreement
- [ ] `verify-output.mjs` passes on every export, and the technical values match the brief
- [ ] Effects were proven present, or their loss was accepted by the owner
- [ ] Time is stored as frames with a fractional rate
- [ ] A person saw the final files
