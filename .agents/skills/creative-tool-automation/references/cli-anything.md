# CLI-Anything: what was adopted, corrected and left out

Source: [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything), commit `34f519533bc175d2fe287ab8316b0dd99bb9cc43`, Copyright 2026 HKUDS CLI-Anything Team, [Apache-2.0](https://github.com/HKUDS/CLI-Anything/blob/34f519533bc175d2fe287ab8316b0dd99bb9cc43/LICENSE). Read as data on 2026-12-24; nothing from it was installed or run, and no file or code was copied. The skill restates the ideas in our own words.

It offers a method for giving GUI software a command line, about 80 ready harnesses (among them Blender, GIMP, Inkscape, Krita, Kdenlive, Shotcut, LibreOffice, Audacity, OBS, Sketch, draw.io, ComfyUI) and `cli-hub`, a package manager for them.

**Adopted**: use the real application; the rendering gap; check exports by content; exact frame rates; previews from the real renderer, kept per step with a log.

## Corrected after testing

| Upstream guide | What we found |
| :--- | :--- |
| FFmpeg does not allow the same filter twice in a chain | It does: `eq=…,eq=…` ran without error on FFmpeg 8.1.2. Merging is an optimisation |
| At fractional frame rates an exact round trip is impossible, so accept one frame of difference | With integer frames and a fractional rate, every tested round trip through milliseconds and timecode is exact (see the tests) |
| Effects without an equivalent: warn and skip | Stop unless the owner accepts the loss; a warning is easy to miss |

## Not adopted

- **`cli-hub`** ([`cli-anything-hub`](https://pypi.org/project/cli-anything-hub/) 0.4.1): it sends usage data to PostHog by default, including matrix search text and which AI agent is calling (`CLI_HUB_NO_ANALYTICS=1` turns it off). It runs install commands from a list downloaded from a website, one of them `curl … | bash`, and 73 of the 79 entries in its own registry are not pinned to a commit.
- **The online catalogue for agents** and the **video, image, 3D and game "matrices"**: instructions that change by themselves, and bulk installs ([21-design-intelligence](../../../rules/21-design-intelligence.md) section 5).
- **The plugin**: it would be a second method beside this skill.

## If the owner wants one harness

Read its folder at a fixed commit, including every `subprocess` call, and check which program does the work: the Audacity harness processes sound with SoX, not Audacity. With the owner's agreement, install only that one, pinned, in its own virtual environment (`pip install "git+https://github.com/HKUDS/CLI-Anything.git@<commit>#subdirectory=<software>/agent-harness"`), try it on a copy in a sandbox, verify the export, and record commit, licence and date.
