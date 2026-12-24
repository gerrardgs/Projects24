# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 1.26.0: automating creative software (2026-12-24)

The repository owner asked to add [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) (Apache-2.0, read at commit `34f5195`). Its method for operating GUI software was adapted for design and media work in our own words. Nothing from it is installed, run or copied.

### Added

- **Skill `creative-tool-automation`**: when to automate, running the real application, effects lost at render time, frame-exact time, proving an export, honest previews, and batch commands with sources for nine programs.
- **`verify-output.mjs`**: checks that exported images, video, audio, documents and 3D files match their extension and are complete, and finds blank PNG renders.
- **`timecode.mjs`**: exact conversion between frames, milliseconds, and drop-frame and non-drop timecode. Both tools are covered by 11 tests.
- **CLI-Anything review** (`references/cli-anything.md`): adopted, corrected and left out. Two statements in its media guides did not hold when tested.

### Changed

- The video, photo and MCP skills, the MCP catalogue, the toolkit and the manual lead to the new skill.

### Not included

- `cli-hub`, the plugin, the online catalogue and the bulk "matrices": usage data is sent by default, install commands come from a downloaded list and are mostly not pinned, and the catalogue changes by itself.

## 1.25.1: connecting the guides, courses and project ideas (2026-12-23)

The previous release added guides and the `learning-coach` skill, but not every file was connected.

### Fixed

- `git-recovery.md`, `http-caching.md` and `authentication.md` are linked from `change-existing-code`, `web-performance-optimization` and `web-integrations-and-platforms`.
- The operational manual and the learning paths now lead to `learning-coach`, its course outlines, project ideas and checked exercises.
- The exercise checker tests now run in CI.

### Added

- **Validator**: `orphanReferences` fails when no other skill document links or names a reference file, so a guide that no agent can find is caught.

## 1.25.0: search visibility, usability severity and learning paths (2026-12-23)

The repository owner asked to fill the gaps that the public roadmaps on [roadmap.sh](https://roadmap.sh/) reveal. Its [licence](https://github.com/kamranahmedse/developer-roadmap) and Terms allow personal use and sharing the link, not republishing the content, so the method was observe, imitate, modify: its topic titles were compared with our own text to find what was missing, and every new page was then written from primary sources (official documentation, RFCs, OWASP, NIST and the original papers), read on 2026-12-23. No sentence, topic list, course, guide or project idea was copied.

### Added

- **`seo.md`** and **`authentication.md`** in `web-integrations-and-platforms`: diagnosing search visibility in order (found, crawled, rendered, indexed, useful), index control, content by intent, AI answers, languages, moving a site, measuring, and choosing sessions, tokens, OAuth and passkeys.
- **`http-caching.md`** in `web-performance-optimization` and **`git-recovery.md`** in `change-existing-code`.
- **Skill `learning-coach`**: study plans, short courses, project ideas, portfolio and interview prep, and graded accessibility/HTML exercises (`assets/broken-page/check.test.mjs`, 10 tests).
- **Usability severity ratings** in the UX research methods, with honest reporting of small samples.
- **[Learning paths](docs/LEARNING-PATHS.md)**: design and front-end roles with an order, official sources and a project that proves the skill. Engineering, data and AI paths are in Projects 23.
- **Validator**: `countProblems` fails when the README states a wrong number of skills or rules.

### Fixed

- `coderabbitai/antigravity-plugin` can no longer be reached on GitHub. The credit stays; the dead link was removed.
- The README badges and one sentence still said 37 skills and 16 rules. There are 51 skills and 21 rules.
- Two links to a roadmap.sh subpage now lead to its home page, as its Terms ask.

### Not included

- New pages on UX, product design, design systems, React or front-end basics: the comparison showed that existing skills already cover them.

## 1.24.0: motion, mobile, UX laws, connectors and services (2026-11-05)

The repository owner asked to add a further list of skills, connectors, services and design references (Apple Look and Apple Motion, UX laws, Perplexity, Firecrawl, PostHog, Composio, Graphify, Strix, Clerk, UploadThing, Upstash, Better Stack, GSAP, Lenis, React Bits and others), each to be relevant, accountable and audited. Every source was read as data in its own repository or documentation on 2026-11-05, its licence checked, and nothing was installed, run or registered. Versions were looked up in the npm and PyPI registries and cross-checked against the text. Where a page could not be read (Apple's JavaScript-rendered guidelines) no claim is made from it.

### Added
- **Mobile and web feel**: `mobile-engineering/references/` gains `apple-hig-review.md` (the five-lens review method, severity scale, report format and a topic map to Apple's HIG pages) and `apple-cross-platform-and-glass.md` (Apple's vocabulary for Flutter, React Native, Tauri and Electron, a Liquid Glass checklist, auditing code, and Apple Pay marks with App Review Guideline 4.9 read on Apple's page); the concepts come from `dickwu/apple-design-skill` as the owner decided (concepts only, in our own words: it has no licence file and bundles copies of Apple's HIG text, so no text, table or script is copied), `swift-modern.md` and `expo-animation.md`; a web-app-feels-native-on-a-phone reference (`mobile-web-native-feel.md`). All three adapted from `emilkowalski/skill` (MIT, commit `f1090be`).
- **Connectors**: the MCP references list Perplexity, Firecrawl, PostHog, Graphify, Composio and an updated Playwright entry with the facts read from their documentation (tools, authentication, credits, security notes), and record reviews: claude-mem and the Superpowers plugin not adopted, Roo Code retired (archived 2026-05-15), `npx skills add` discovery only.
- **Security tools**: a Strix section (Apache-2.0, `strix-agent` 1.7.0): authorised testing only, no piping an installer into a shell, findings are leads to reproduce.
- **Ideas adopted in our own words**: receiving review feedback (rigorous-code-audit), finishing a branch (git-worktrees), a claim-versus-evidence table (anti-hallucination playbook) and an observation log (retrospectives), from obra/superpowers (MIT) and rebelytics/one-skill-to-rule-them-all (CC BY 4.0); skill-authoring practices (CONTRIBUTING) from Anthropic's `skill-creator` (Apache-2.0).
- **Catalog**: Clerk, UploadThing, PostHog, Upstash and Better Stack with licences and versions looked up the same day.
- **Design repository only**: `fluid-motion.md`, `motion-context-and-tells.md` (adapted from `kylezantos/design-motion-principles`, MIT) and `motion-tools.md` (GSAP Standard licence, Lenis, React Bits with the Commons Clause) in motion-and-interaction; `ux-laws.md` and evidence entries E-27 to E-30 (Fitts A, Jakob B, Hick-Hyman and Doherty C because only secondary sources could be read); `shadcn-ui.md`; `services.md`; DESIGN-REFERENCES (Refero, awesome-claude-design and MotionSites as link-only study references).
- **Fix**: the evidence, identity and study checkers now use the local calendar date, so an entry dated today is no longer rejected as "in the future" for users east of UTC.

### Not adopted

- **claude-mem** and the **Superpowers** plugin (hooks and a background service; their non-duplicate ideas were rewritten into our own skills), **Roo Code** (archived on 2026-05-15, the extension shut down), **`npx skills add`** (discovery only), **Composio** (not recommended by default), and the unlicensed `dickwu/apple-design-skill` copy of Apple's guidelines. The repositories named `claude-code-apple-design-skill` and `kingkongshot/task-observer` do not exist; the real ones are `dickwu/apple-design-skill` and `rebelytics/one-skill-to-rule-them-all`.
- Nothing was committed, tagged or pushed.

## 1.23.0: loop engineering (2026-11-04)

The repository owner approved adding the four loop types of Anthropic's "Loop engineering with Claude" (turn-based, goal-based, time-based, proactive). The Claude Code documentation pages for [/goal](https://code.claude.com/docs/en/goal), [/loop](https://code.claude.com/docs/en/scheduled-tasks) and [cloud scheduled tasks](https://code.claude.com/docs/en/routines) were read on 2026-11-04 to check each feature, limit and version.

- **`agent-delivery-loop`**: new reference `loop-engineering.md` and a "Which loop keeps the agent working?" table in the skill.
- **Tested helper `assets/check-goal.mjs`** (12 tests): rejects a goal condition with no bound, no stated check, more than 4,000 characters, or an outward action (push, deploy, publish, merge, delete); warns about vague words, stacked conditions and missing constraints.
- **Rule 18 section 3**: choose the loop on purpose; a goal names its check and limit; creating a cloud scheduled task needs the owner's approval.
- Docs: operational manual row.

## 1.22.0: design study (observe, imitate, modify), taste-skill, and page metadata (2026-11-02)

The repository owner asked to add [leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (MIT, commit `12af471`) and to make sure design references and assets can be stored, studied and used by the method "observe, imitate, modify". The repository was read as data; nothing was installed or run from it (no `npx skills add`, none of its scripts), and none of its libraries, images or scripts are copied.

### Added

- Skill `design-study`: the method and its guard rails. A study ledger per project (`docs/DESIGN-STUDY.md`) records the reference, the date seen, its licence status, an observation labelled fact or impression, the technique imitated, what was modified, the scope and the credit. `assets/check-study.mjs` (19 tests) fails on a missing modification, an unlabelled observation, a restricted or unknown reference imitated as an asset, text or code, or borrowed material without its credit; checks the identity brief's citations in both directions; and warns about stale rows and references that many rows lean on. A template and a filled example ship with it.
- Twenty study cards (`references/study-cards.md`, S-01 to S-20) rewritten in our own words from taste-skill's twenty directions, each as Observe, Imitate, Modify and Watch, graded strength C because the source study is model judgement from still frames of gallery pages. They name no font, colour or component.
- taste-skill's procedures, folded into existing skills: inventory of the subject, the page written as claims with proof (`ui-design-and-prototyping`), deal three directions then choose (`project-design-identity`), look and fix at three widths (`frontend-testing-and-visual-qa`), and a dated registry of generic-design tells that answers a tell with a procedure and never a named replacement (`anti-slop-filter/references/ui-patterns.md`).
- Rule 21 section 7 (learn by observing, imitating and modifying, and record it) and a licensing bullet in rule 13: technique, structure and pattern may be imitated, assets, text and code only with a licence that allows it, unknown status counts as all rights reserved.
- `web-integrations-and-platforms/references/metadata.md`: a prioritised checklist for page titles, descriptions, canonical URLs, indexing, social cards, icons, structured data and language, adapted from the `fixing-metadata` skill of [ibelick/ui-skills](https://github.com/ibelick/ui-skills) (MIT, commit `4907a52`). This was part of the approved plan and had been missed in 1.21.0.

### Changed

- The identity brief template and checker gain a required "Studied references" section; the two fictional examples and the tests are updated.
- Docs: README (50 skills), skills index, AGENTS.md, DESIGN-REFERENCES (taste-skill and ibelick moved from link-only to adapted), TOOLKIT, PROMPT-LIBRARY (a study prompt), operational manual, engineering concepts, architecture. CI runs the new tests and checks the example ledger against an example brief.

### Not done

Nothing was committed, tagged or pushed. taste-skill's scripts (`draw.mjs`, `assets.mjs`, `inspect.mjs`) were read but not adopted: one downloads images from the network and one drives a headless browser, and both would need a full audit. Its library (about 17,000 lines of analysed sites, palettes, type and sections) was not copied.

## 1.21.0: human design nature, a distinct identity per project, improve-plans, and design craft (2026-11-02)

The repository owner approved adopting [shadcn/improve](https://github.com/shadcn/improve), [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) (commit `941b153`), [upstash/context7](https://github.com/upstash/context7), [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better), [emilkowalski/skill](https://github.com/emilkowalski/skill), [pbakaus/impeccable](https://github.com/pbakaus/impeccable), [KodekaTeam/superior-skills](https://github.com/KodekaTeam/superior-skills) and [mattpocock/skills](https://github.com/mattpocock/skills) where relevant, and asked that the specification also study and store human design taste and give every project its own, different and updated design identity. Every source was read as data, its licence checked, and its ideas written in our own words with attribution. Nothing was installed or run from them, and no MCP server was registered.

### Added

- Skill `human-design-nature`: a sourced knowledge base of how people perceive, judge and differ. An evidence register of 26 entries (each with source, type, strength A to C, what was actually read, check date and limits), five reference files (perception and cognition; emotion, meaning and trust; culture, language and region; age, ability and neurodiversity; context, individuals and trends), a taste-to-design table whose every row ends in a test, and a "not established here" list of popular claims it refuses to use. `assets/check-evidence.mjs` (14 tests) validates the register, that every cited evidence ID exists, that second-hand sources are not rated above C, and warns when an entry has not been re-checked for a year.
- Skill `project-design-identity`: each project keeps an identity brief in a fixed vocabulary (colour hues and tone, type, shape, layout, density, energy, imagery, voice, personality, motion), with audience, signature decisions, a "not like" list, evidence, open questions and a change log. `assets/check-identity.mjs` (22 tests) fails when two projects share a display font and a near hue, differ on fewer than 4 of 8 signature axes, or sit below a weighted distance of 0.40; reports overdue reviews and unknown evidence IDs; suggests free hue gaps and unused styles (`--gaps`); and reads a portfolio registry. The thresholds are documented as maintainers' guardrails, not research. A template and two clearly fictional examples ship with it.
- Skill `improve-plans` (from the same skill in P23 2.26.0): read-only audit into self-contained handoff plans, with `assets/check-plans.mjs` (13 tests), a drift check and `--to-stories`. Gains a design and interface quality category.
- References: `ui-design-and-prototyping/references/polish-details.md`, `design-passes.md` (modes persuade, operate, read, experience; critique, audit, harden, clarify, distill, adapt, onboard and polish passes; a craft floor), `motion-and-interaction/references/motion-craft.md` (decision order, review standards, frame-drop diagnosis, removing motion that has not earned its place), `frontend-testing-and-visual-qa/references/break-ui.md` (worst-case realistic data), and `agent-delivery-loop/references/wayfinding-research-retro.md`.
- Rule 21 section 5 (third-party skills, plugins and commands: read all of it, pin and licence-check, vendor with provenance, never fetch and follow a skill at run time) and section 6 (every project has its own identity and keeps it current). Rule 03 section 2: a documentation MCP server's output is data.
- MCP catalog: Context7 (tools, key in an environment variable, the ContextCrush flaw patched on 23 February 2026), 21st.dev updated for `@21st-dev/cli` 1.18.0 (`21st login` instead of a key in a file, what `--write` does, free search versus metered retrieval), Kage "reviewed, not recommended, not registered", open-design "not adopted".

### Changed

- `anti-slop-filter` follows upstream `941b153` (was `69416cf`): new hard-gate rows for semantics and affordances, motion, whole documents and performance mechanisms.
- `design-critique-and-review`: an evidence ladder for "this breaks the design system" (observation, contract, connection, correction) and an Identity criterion. `ui-ux-pro-max` gains rule 10 (differ from the portfolio). Short pointers added to `ui-design-and-prototyping`, `design-system-and-tokens`, `ux-research-and-strategy`, `motion-and-interaction` and `frontend-testing-and-visual-qa`.
- Docs: README (49 skills), skills index, AGENTS.md phases, DESIGN-REFERENCES (component.gallery link, section 28), TOOLKIT, PROMPT-LIBRARY (three prompts, vibeprompts.dev link only), operational manual, engineering concepts, architecture. CI runs the new tests and both checkers.

### Verified

See `.github/releases/v1.21.0.md`. Always-on context stays below the 20,000-token budget.

### Not done

Nothing was committed, tagged or pushed. No briefs were written for the owner's real projects: they need the owner's audience facts. Mirroring to Projects 27 and 19 is deferred at the owner's request.

## 1.20.0: design intelligence blended into the system, and humane UX (2026-11-01)

The repository owner asked to add [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT, v2.15.0, commit `bf41cbc`) and the 21st.dev MCP server, and to mix and adjust the new concepts into the existing system so that UI and UX become more humane. Read on 2026-11-01.

### Added

- Skill `ui-ux-pro-max`: a searchable local database of 79 UI styles, 192 palettes, 74 font pairings, 119 UX guidelines, 25 chart types and 22 stacks, with a stdlib-only Python search engine. The data, scripts and references are as upstream; the search path became repository-relative and a "Using it in this repository" section sets the rules of use (order of authority, read what matched, tokens not values, licences, no borrowed numbers, writing files only with approval). I audited the main scripts and found no network calls; the only file writes are `--persist` into `<output-dir>/design-system/`, which I tested into a scratch folder. 138 upstream tests pass on Python 3.9.6 and 3.14.6. Four upstream test modules that need that repository's maintenance scripts were left out. The upstream MIT licence is included.
- Rule 21 (`21-design-intelligence.md`, on demand): the order of authority (brief and research, then brand and design system, then rules 09 to 14, then databases and generators), how to widen options without skipping reasoning, a map from the database's ten priority categories to the rules and skills that govern them here, and the handling of sourced components (read the code, per-component licences, tokens, accessibility audit, approval for paid or outward calls, keys never in committed files).
- Rule 09 section 9, "Make it humane" (always on): speak the person's language, say what is happening, forgive, explain errors like a helpful person, carry the load, respect attention, match the tone to the moment, include by default, and check with people. Each point cites the Nielsen heuristic it follows ([nngroup.com](https://www.nngroup.com/articles/ten-usability-heuristics/), read 2026-11-01) or the COGA guidance rule 10 already requires.
- 21st.dev Magic MCP server vetting notes in the MCP catalog: documented endpoint and header, tools, paid retrieval, undocumented data handling, how to keep the key out of committed files.
- CI: the skill's Python tests (Python 3.14 is already set up in that job).

### Changed

- The new concepts are mixed into existing skills and rules, always as additions: `ui-design-and-prototyping` (starting point without a brand, widen options, humane checklist item), `design-system-and-tokens` (found palettes become tokens), `motion-and-interaction` (GSAP presets as starting points with reduced motion), `data-visualization-design`, `ux-research-and-strategy` (a database is not research), `design-to-code-handoff` (sourced components are third-party code), `anti-slop-filter` (database output is an input to the Design Read), `design-critique-and-review` (a "Humane quality" pass) and rule 14 (tone follows the moment).
- `AGENTS.md`, `.agents/SKILLS.md`, `CLAUDE.md`, README (21 rules, 46 skills), `docs/` (architecture, operational manual, engineering concepts, design references, toolkit). Always-on context about 17,050 → 17,610 tokens (headroom about 2,400), almost all of it the humane section.

### Not verified here

- The 21st.dev MCP server was not registered by me: the command carries an API key, so the owner runs it in a terminal. The key was pasted into a chat and should be revoked and replaced.
- Licences of individual 21st.dev components, and what 21st.dev does with the data it receives, are not documented in the README I read and were not checked.
- ISO 9241-210:2019 is cited only for its scope; its principles could not be read from an accessible source.
- A test query for a community health clinic matched the category "Veterinary Clinic": the skill now says to read what matched.

## 1.19.0: skills index out of the always-on context, and the missing release notes (2026-10-29)

### Changed

- **Always-on context made structural, not squeezed**: the per-skill table moved from `AGENTS.md` to `.agents/SKILLS.md`, which is read on demand. Tools that support Agent Skills (Claude Code, Codex, Gemini CLI, Antigravity, Cursor) already load every skill's name and description, so the table in `AGENTS.md` was paid for on every turn twice. `AGENTS.md` keeps the categories and a pointer, and any other tool is told to read the index. Antigravity's documented budget for global and always-on rules is 20,000 tokens, and files beyond it are demoted to pointers ([Antigravity rules](https://antigravity.google/docs/rules), checked 2026-10-29).
- **Validator** (`scripts/agents-sync.mjs`):
  - the new pure function `indexProblems` checks that every skill is linked from `AGENTS.md` or listed in `.agents/SKILLS.md` (which `AGENTS.md` must then link), and that the index lists nothing that does not exist;
  - the always-on check now prints the remaining headroom and warns within 5% of the budget, so the next addition is planned instead of discovered;
  - one new test.
- **Docs**: architecture (size, validation), contributing (where to add a skill), debugging (the new messages) and README updated.
- **Result**: always-on context about 18,670 → 17,050 tokens (headroom about 2,950).

### Fixed

- **CI on `main` was red since 1.14.0**: the step "Release notes exist for the current version" failed because `.github/releases/v1.14.0.md` to `v1.18.0.md` were never written, and the Release workflow failed for the same reason. All five are added, from the changelog. Releases for the existing tags can be published again from the Release workflow (Run workflow, with the tag).

## 1.18.0: secret scanning in layers, and leaked-secret response (2026-10-29)

The repository owner asked to adopt [gitleaks](https://github.com/gitleaks/gitleaks) (MIT, v8.30.1), [TruffleHog](https://github.com/trufflesecurity/trufflehog) (AGPL-3.0, v3.99.7, used as a tool), [GitHub push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection) and [GitHub Secret Protection](https://github.com/security/advanced-security/secret-protection) as skills and rules, checked on 2026-10-29. Mirrors Projects 23 v2.24.0. This repository's CI already scans with gitleaks; the new skill adds the other layers and the response.

### Added

- Rule 20 (`20-secret-scanning.md`, on demand):
  - layered detection with pinned, checksum-verified scanners and redacted reports;
  - live verification only where the owner allows it;
  - narrow, reviewed suppressions;
  - push protection is never bypassed by an agent;
  - revoke-first leak response, with history rewrites only on approval;
  - assembled test fixtures.
- Skill `secret-scanning`:
  - references `tools.md`, `github-secret-protection.md` and `leaked-secret-runbook.md`;
  - assets `gitleaks.example.toml` (TOML parsed, regex tested), `pre-commit-secrets.example.yaml` and `secret-scan.example.yml` (actionlint 1.7.12 with ShellCheck: clean);
  - tested `secret-report.mjs` (5 tests), which merges gitleaks and TruffleHog reports without ever printing a secret;
  - public browser keys (maps, analytics, publishable payment keys) are confirmed as restricted and suppressed by fingerprint with that reason.
- CI: the report merger's tests in the helper-test step.

### Changed

- `AGENTS.md` indexes, `CLAUDE.md` on-demand list, `security-hardening` and `project-bootstrap` link to the new skill.
- README (20 rules, 45 skills, catalog row), `docs/ARCHITECTURE.md`, `docs/AGENT-OPERATIONAL-MANUAL.md`, `docs/ENGINEERING-CONCEPTS.md`.

### Not verified here

- gitleaks and TruffleHog were not run locally, because neither is installed on this machine. The repository's push protection setting could not be read without signing in.

## 1.17.0: reverse engineering within the law, and release-artifact audits (2026-10-29)

The repository owner asked to adopt the relevant parts of [morluto/rea](https://github.com/morluto/rea) ("Reverse Engineer Anything", MIT, v6.8.0, commit `d39b300`, read on 2026-10-29) as skills and rules. Mirrors Projects 23 v2.23.0, adapted to this repository. REA's "see a feature you like, build your own" use case is left out, because it conflicts with non-negotiable 8 (never copy another organisation's proprietary design).

### Added

- Rule 19 (`19-reverse-engineering.md`, on demand): written scope and authority before any analysis; allowed purposes; never circumvent protection measures, copy proprietary code, or extract another product's assets, icons, fonts or layouts; static before runtime and untrusted targets in isolation; pinned tools from official sources; observed, inferred and unknown findings; release builds audited before shipping.
- Skill `reverse-engineering`: scope, release-artifact audit, investigation and domain uses. Studying another product's design stays with user research and critique, and is never extracted from its bundle. References `legal-and-scope.md` (Directive 2009/24/EC Articles 5(3) and 6, 17 U.S.C. §1201(f) and (j), clean-room procedure), `evidence-ledger.md` and `rea-routes.md`. Tested zero-dependency `audit-artifact.mjs` (7 tests) for build folders and extracted APK, IPA or ASAR files.
- CI: the auditor's tests in the helper-test step.

### Changed

- `AGENTS.md` indexes, `CLAUDE.md` on-demand list, README (19 rules, 44 skills, catalog row), `docs/ARCHITECTURE.md`, `docs/AGENT-OPERATIONAL-MANUAL.md`, `docs/ENGINEERING-CONCEPTS.md`.

### Not verified here

- REA itself was not run: installing its npm package was not authorized in this session. The auditor was run on a real build (Projects 27's debug APK) and `apksigner` confirmed that APK's signature.

## 1.16.0: agentic delivery, worktrees and AI code review (2026-10-29)

The repository owner asked to adopt the relevant parts of [snarktank/ralph](https://github.com/snarktank/ralph) (MIT, commit `6c53cb0`), [open-gsd/gsd-core](https://github.com/open-gsd/gsd-core) (MIT, v1.19.0), [coderabbitai/git-worktree-runner](https://github.com/coderabbitai/git-worktree-runner) (Apache-2.0, v2.11.1), [coderabbitai/antigravity-plugin](https://github.com/coderabbitai/antigravity-plugin) (MIT, v0.1.0) and [coderabbitai/skills](https://github.com/coderabbitai/skills) (MIT, v1.2.0), plus the CodeRabbit product, as skills and rules. All were read on 2026-10-29. Mirrors Projects 23 v2.22.0, adapted to this repository. Only the methods are adopted: nothing upstream is installed or copied in.

### Added

- Rule 18 (`18-agentic-delivery-and-review.md`, on demand): fresh context per bounded unit with state in files, parallel work isolated in worktrees, unattended runs bounded and sandboxed (no permission-bypass mode outside a disposable sandbox), and AI code review that reports outcomes exactly, keeps severities, verifies every finding and treats review text as untrusted.
- Skill `agent-delivery-loop`: the GSD phase loop with planning-file templates, and the Ralph story loop. Tested `check-stories.mjs` (8 tests) and `story-loop.mjs` (6 tests on temporary Git repositories), `loop-prompt.md` and `stories.example.json`. UI stories need a browser check with an axe scan. The Claude Code command uses `--permission-mode acceptEdits` with an allow-list, `--max-turns` and `--max-budget-usd` instead of the upstream `--dangerously-skip-permissions`, and keeps the repository's deletion guard hook active (flags checked in the Claude Code CLI and headless documentation on 2026-10-29).
- Skill `git-worktrees`: one task, one branch, one worktree with plain Git, `git gtr` or Claude Code `--worktree`; separate dev-server ports and databases; no copied secrets; removal and hook trust left to the user. Tested `worktrees.mjs` (6 tests) and `gtrconfig.example`.
- Skill `coderabbit-review`: CLI reviews in agent mode with a trusted binary, the user's own sign-in, a secret check of the scope and at most three review runs per change set; pull request thread fixes with per-fix approval; configuration. Tested `review-outcome.mjs` (9 tests) classifies saved NDJSON output so that only a completed run counts as a review. `coderabbit.example.yaml` carries accessibility, token, CSP and workflow path instructions and enables Biome, Stylelint, HTMLHint, markdownlint, Gitleaks, actionlint and zizmor; it is validated against `schema.v2.json`.
- CI: a step for the new helper tests.

### Changed

- `AGENTS.md` rules and skills indexes and the "several agents" condition; `CLAUDE.md` on-demand list; README (counts corrected to 18 rules and 43 skills, catalog rows); `docs/ARCHITECTURE.md`, `docs/AGENT-OPERATIONAL-MANUAL.md`, `docs/ENGINEERING-CONCEPTS.md`.

### Not verified here

- A real CodeRabbit review and a real `git gtr` run: neither CLI is installed on this machine, and signing in to CodeRabbit is the owner's step.

## 1.15.0: content hygiene - zero-dependency scanner and metadata procedure (2026-10-29)

### Added

- Skill `content-hygiene` (ported from Projects 27): a zero-dependency Node.js scanner, `assets/unicode-hygiene.mjs`, with 6 tests. It removes invisible characters with no legitimate use: zero-width spaces, word joiners, invisible operators, stray byte-order marks, and Unicode tag characters, which can hide text from readers and smuggle instructions to AI models. It reports bidirectional controls, as errors in code (Trojan Source, CVE-2021-42574). It keeps the joiners that emoji, Persian and Indic scripts need. The skill also gives an ExifTool procedure that strips GPS position, serial numbers and owner names from files before publishing, while keeping AI disclosures, C2PA Content Credentials and copyright notices. Indexed in `AGENTS.md` and the README.
- CI: the scanner's tests, and a scan of `AGENTS.md`, `CLAUDE.md`, `README.md`, `.agents/`, `docs/` and `scripts/` for hidden or bidirectional characters.

## 1.14.0: text hygiene, Unicode cleaning, and multi-vendor watermark removal (2026-10-29)

### Added

- Rule 17 (`17-text-hygiene-and-provenance.md`): comprehensive text hygiene and provenance rule covering Layer A (invisible Unicode marks, zero-width characters, bidirectional overrides), Layer B (statistical text watermarking rewrite with voice preservation), and container/metadata cleaning.
- Skill `clean-user-facing-text`: zero-dependency Python toolset (`clean_text.py`, `inspect_text.py`, `score_stylometry.py`, `text_unicode.py`, `common.py`) for stripping invisible Unicode characters, formatting artifacts, and generic stylistic traits while preserving user intent and tone.
- Skill `remove-ai-marks`: multi-format cleaning engine and asset stack (`compose.yaml`, `Dockerfile.*`, `config/clean_strategy.json`, and cleaning scripts) supporting text, audio, video, images, and container formats (PDF, DOCX, ODT, HTML).
- Cursor rule definitions in `.cursor/rules/clean-user-facing-text.mdc` and `.cursor/rules/remove-ai-marks.mdc`.
- Mirror synchronization: all 39 skills fully synchronized to `.claude/skills/`.

## 1.13.0: CLI first, small output (2026-10-28)

### Added

- Non-negotiable 14 in `AGENTS.md`: processes (installs, builds, tests, linters, servers, git, deploys) run through the terminal with the project's own scripts, not step by step through chat, a browser or MCP tools, and agents read summaries and exit codes instead of whole logs, because every line read costs tokens.
- Rule 15 section 2, run processes through the CLI economically: one summarising `verify` command, quiet and summary modes checked against each tool's `--help` (`npm ci --no-audit --no-fund`, `node --test --test-reporter=dot`, `biome ci --reporter=summary`, `playwright test --reporter=line`, `pytest -q`, `ruff check --output-format concise`, `git status --short`), long output written to a file with only the failing part read, long-running processes in the background and stopped afterwards, no re-running what passed, and browser or MCP tools only for what a command cannot show.
- `scripts/run-quiet.mjs` (Node.js 22+, no dependencies): runs a command or several npm scripts, prints `PASS <step> (<seconds>s)` or `FAIL` with the last lines and the full log path, counts real warning lines, and exits with the first failing code. 5 tests (script tests 36 → 41). On this repository's `npm test` the output fell from 3,373 to 132 bytes. The installer copies it.
- `npm run verify`: the spec checks, Biome and the script tests in one command with one line per step. `project-bootstrap` adds a `verify` script to new projects; `CLAUDE.md` notes the Bash tool's background option for servers; prompt library: "Run and verify economically".

## 1.12.0: plan first, blind spots and the chaos engineering cycle (2026-10-28)

### Added

- Non-negotiable 13 in `AGENTS.md`, plan first and act only after approval: before any change (files, commands that write, installs, migrations, commits, pushes, deploys, publishing) the agent presents an implementation plan and waits for the user's explicit approval; reading and read-only checks need none, and nothing outside the approved plan is done on the agent's own initiative.
- Rule 15 section 1: the implementation plan format (goal and its measurable check, context, assumptions and questions, steps with their checks, blind spots, risks, rollback) for every change, small ones included, and the approval gate.
- `.claude/settings.json` sets `permissions.defaultMode` to `plan`, so Claude Code terminal sessions start in plan mode and edits stay blocked until the plan is approved (checked against the Claude Code settings and permission-mode documentation on 2026-10-28). `CLAUDE.md` notes that the VS Code extension needs `claudeCode.initialPermissionMode` in VS Code's user settings.
- Rule 03 section 6, blind spots, cross-checks and objective validation: a blind-spot pass before delivery, every fact the user relies on cross-checked against two independent sources, current and actively maintained standards and tools (registries, release notes, endoflife.date), and success judged only by measured evidence defined before the work.
- Skill `resilience-and-chaos-engineering` section 5 is now the six-step cycle: define the steady state, state the failure hypothesis, create the chaos safely (blast radius, abort conditions), observe against the expectation, evaluate (held or disproved, root cause, impact), and plan, implement and re-test the improvement; new `references/experiment-record.md` template. Rule 07 and `AGENTS.md` step 5 point to it.
- Prompt library: "Plan first, then wait" and "Chaos experiment".

## 1.11.0: only the human author is credited (2026-10-26)

### Added

- Non-negotiable 12 in `AGENTS.md`: commits, tags, releases and pull requests carry only the repository owner's Git identity; no `Co-Authored-By`, sign-off or similar trailer, "Generated with" line, or author, committer or bot identity that credits an AI agent, so no AI agent appears among the contributors. GitHub lists co-authors as contributors, which is how one trailer made an AI agent appear on this repository.
- `scripts/check-authorship.mjs` (Node.js 22+, no dependencies): fails when any commit has an AI author or committer, an AI co-author, sign-off or similar trailer, or a "Generated with <AI tool>" line; topics that merely name an AI tool, human co-authors and Dependabot are not flagged. 6 tests (script tests 30 → 36). New `Authorship` CI job runs it on the full history; the installer now copies it into projects.

### Changed

- Rule 08: owner-only authorship (section 2), how to remove an attribution that was already pushed with the tree kept identical and the owner's approval (section 3), and no AI attribution in pull requests or release notes (section 4).
- Skills `change-existing-code`, `ci-cd-pipeline`, `project-bootstrap` and `project-documentation` point to the rule at the step where commits, release automation, the first commit or release notes are written.

### Fixed

- The v1.10.0 commit carried a `Co-Authored-By` trailer for an AI agent; its message was amended with the tree unchanged.

## 1.10.0: the complete project documentation set (2026-10-23)

### Added

- Rule 16, project documentation (on demand): every project keeps a complete `docs/` set of 23 documents (`README`, `AGENTS`, `CLAUDE`, `PRD`, `GLOSSARY`, `ARCHITECTURE`, `TECHSTACKS`, `CODE_STYLE`, `RULES`, `DESIGN`, `DESIGN_SYSTEM`, `ASSETS`, `ACCESSIBILITY`, `PERFORMANCE`, `API`, `DATABASE`, `SCHEMA`, `SECURITY`, `PRIVACY`, `TESTING`, `DEBUGGING`, `DEPLOYMENT`, `DOCUMENTATION`) plus `docs/adr/`, and adds `ANALYTICS`, `I18N`, `SEO` and `RUNBOOK` when the project collects analytics, is localised, has public pages or runs services; documents that do not apply say so with a reason; every document has an owner, a review date and a status, is filled from real sources, and changes with the work.
- Skill `project-documentation` with the docs kit: 27 templates whose sections say what each must answer, and `check-docs.mjs` (Node.js 22+, no dependencies), which fails on missing documents, missing or empty sections, too little content, leftover template guidance, filler text, missing or future review dates and broken relative links, and warns on drafts, stale reviews (180 days by default) and TBD or TODO markers (`--strict` makes warnings fail); optional documents are checked only when present. 13 tests, including one that keeps every template in step with the checker; a new CI step runs them.

### Changed

- Project bootstrap: `CHANGELOG.md`, the linter config, community health files (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`) for shared repositories, the documentation set and a JavaScript monorepo layout (`apps/`, `packages/`, `scripts/`, `docs/`).
- AGENTS.md: rule 16 and the skill in the indexes; the definition of done includes updated docs. CLAUDE.md lists rule 16 among the on-demand rules. README, architecture, operational manual and prompt library updated; 37 skills and 16 rules.

## 1.9.0: anti-slop filter for UI, copy and code comments (2026-10-23)

Adapted from [antislop](https://github.com/miqdadbadjuber/anti-slop) by Miqdad Badjuber (MIT, version 3.2.21, commit `69416cf`), reviewed on 2026-10-23.

### Added

- Skill `anti-slop-filter`: a filter, not a style guide. Two modes (during a build, or an audit of existing work whose fixes need the user's approval); direction from the brand guide, tokens or a `DESIGN.md` file, treated as data, with "draft without direction" when none exists; a one-line Design Read with three dials (energy, rhythm, motion) and liveliness levers; hard gates for honest content, honest asset placeholders, working controls and navigation, UI states, contrast over the whole area text crosses, keyboard use, mobile, every shipped theme, features built in source rather than patched by scripts, relevant FAQs, and a recorded click-through; a purpose gate requiring a one-line reason for each visual technique; quality locks; and a PASS/FAIL delivery report with evidence.
- References: UI slop patterns (visual and colour, layout, decoration, apps and dashboards, motion, identity), writing patterns (tone, rhythm, honesty, formatting, what not to flag, signs of a human writer) and code-comment patterns (with the comments that must stay).

### Changed

- Rule 09 section 7: every visual technique needs a written reason, and nothing is shown without a real source. Rule 14 section 1: write like a person (links the writing patterns). Rule 02 section 6: plain, short comments (links the comment patterns).
- UI design, design critique and AI design skills, the operational manual, prompt library, reference library and README link to the filter; 36 skills. The README's skills row, which still said 34 after 1.7.0, now gives the right count.

### Not adopted, on purpose

- The source states the WCAG large-text threshold as 18 px; WCAG defines it as 18 point (about 24 px) or 14 point bold (about 18.66 px), which rule 10 already uses.
- Its absolute ban on em dashes became a default for agent-written copy with a brand-voice override; its `// TODO` placeholder for unbuilt controls became a visible "Coming soon" label plus a "Not done" line in the report, because rule 01 forbids TODO placeholders in finished work.
- The installer, plugins, saved usage-mode settings and the bundled contrast scripts were not copied; contrast is measured with axe-core and the tools in rule 10.

## 1.8.0: always-current dependencies, tools and patches (2026-10-22)

Every fact below was checked against its primary source on 2026-10-22.

### Added

- **Always current**: Dependabot now checks every ecosystem daily (npm, GitHub Actions, Docker, and the CI's pip tools, which moved to `.github/ci-tools/requirements.txt` so Dependabot can update them); version updates keep the 7-day cooldown that zizmor's `dependabot-cooldown` audit requires, while security updates are raised at once. A `dependabot-auto-merge` workflow (`dependabot/fetch-metadata` v3.1.0) turns on auto-merge for patch and minor updates, but only when the base branch requires status checks, so nothing merges untested; majors wait for a person. A daily `freshness` workflow runs `scripts/check-freshness.mjs` (pins Dependabot cannot see: gitleaks, the Python template's mypy, Ruff and pip-audit, and the Node.js and Python versions tested in CI against endoflife.date) and `scripts/audit-lockfiles.mjs` (npm audit of every lockfile, failing on high or critical advisories unless accepted in `.github/accepted-advisories.json` with an expiry date) plus `pip-audit`. 6 new tests (script tests 24 → 30). Rule 04 adds "stay current continuously"; the ci-cd-pipeline templates gained daily Dependabot and the auto-merge workflow.
- Python 3.15 (3.15.1 is available to `setup-python`) added to the CI matrix and the `ci-python.yml` template; the Python template passed Ruff, mypy, its tests and pip-audit on Python 3.15.0 locally.

### Changed

- `.github/dependabot.yml` and the ci-cd-pipeline template: weekly checks became daily. The 7-day cooldown on version updates stays, because a shorter one fails zizmor's `dependabot-cooldown` audit and removes the window in which compromised releases are usually caught.
- SECURITY.md: the dependency controls and a maintainer checklist item for "Allow auto-merge". CONTRIBUTING: what to do when the freshness workflow fails.

## 1.7.0: media production, Claude Design, MCP, security audits, safer changes and releases (2026-10-22)

Every fact below was checked against its primary source between 2026-10-17 and 2026-10-22; where only a secondary source was available, the reference says so.

### Added

- Skill `video-editing-and-post-production`: brief and deliverables, the workflow from checksum-verified ingest to archive (proxies, picture lock, interchange with AAF, XML, EDL and OpenTimelineIO), editing craft, frame rates, drop-frame timecode and SMPTE ST 2046-1 safe areas, loudness per deliverable (EBU R 128 v5.0, ATSC A/85:2026-07, AES TD1004, Netflix, Spotify), captions, subtitles and audio description (WebVTT, IMSC, Netflix English style guide), masters and platform files (YouTube's recommended upload settings), technical QC, video on the web (markup, hero video, HLS and DASH, accessible players, CSP and privacy) and video in code (Remotion licence terms, Motion Canvas, WebCodecs, Mediabunny, FFmpeg.wasm), with Baseline status from web-features 3.43.0. References cover codecs and containers, loudness, platform specifications, streaming, interchange and applications (Premiere Rush's discontinuation noted).
- Template `web-media-pipeline` (TypeScript, Node.js 22.18 or later, sharp 0.35.5, FFmpeg): `encodeForWeb` writes H.264 High MP4 (yuv420p, BT.709 tags set in the filter graph, faststart) with two-pass `loudnorm` normalisation, an optional SVT-AV1 and Opus WebM, and a poster; FFmpeg runs through `execFile` without a shell, and paths that FFmpeg would read as options or protocols are refused. `exportResponsiveImages` writes AVIF, WebP and JPEG widths without upscaling, honours EXIF orientation, converts to sRGB with an embedded profile and removes EXIF, GPS, serial numbers and XMP. Eight tests measure every property on generated files (ffprobe, an independent FFmpeg `ebur128` measurement within 1 LU of the target and at most -1 dBTP true peak, sharp metadata and raw bytes).
- Skill `color-grading-and-color-management`: choosing the pipeline (ACES 2.0, released April 2025; OpenColorIO 2.5 built-in ACES 2.0 configs and OCIO 2.6 of 1 October 2026 with SMPTE ST 2136-1 CLF; application colour management), reference monitors and viewing environments (BT.1886, BT.2100, BT.2408 203 cd/m² reference white), scopes, correction before grading, LUTs, CLF and ASC CDL, HDR deliverables (PQ, HLG, HDR10, HDR10+, Dolby Vision) and colour on the web. References list standards, camera log formats, exchange formats and tools.
- Skill `photo-editing-and-retouching`: rights and editorial ethics (NPPA), a non-destructive RAW-to-archive workflow, retouching craft (skin, product, compositing, background removal, batch work), disclosure rules (EU AI Act Article 50 from 2 August 2026, France's "photographie retouchée" since 1 October 2017, Norway's label since 1 July 2022, UK ASA rulings on beauty filters), export per use, metadata and privacy, and Content Credentials (C2PA 2.4, c2patool, c2pa-rs, c2pa-js), including the warning that removing metadata also removes the C2PA manifest. Tools listed with dated facts (GIMP 3.0, darktable 5.6.2, Affinity free since October 2025, Apple's acquisition of Pixelmator).
- Skill `motion-graphics-and-animation`: briefs, storyboards and animatics, the twelve principles of animation, easing and timing, kinetic typography, project hygiene and exports (ProRes 4444, image sequences, Lottie, dotLottie, Rive, video with alpha), flash and pattern safety (WCAG 2.2 SC 2.3.1 thresholds, Ofcom and ASA requirements, the UK Online Safety Act offence, PEAT and Harding FPA), reduced motion, and safe use of animation runtimes on the web (pinned versions after the October 2024 `@lottiefiles/lottie-player` compromise; the full lottie-web build uses `eval` for expressions, the light builds do not, checked in the 5.13.0 package).
- Skill `ai-design-and-artifacts`: Claude Design (launched 17 April 2026; in any conversation since 16 September 2026; the standalone claude.ai/design closes on 14 December 2026) and Claude artifacts for design work: where it runs and on which plans, setting up the design system first (GitHub repository, design files, uploads, `/design-sync` for React design systems), briefing and iterating, reviewing AI-generated designs against tokens, measured contrast, licences and the AI-design tells, handing off with the bundle or `/design` without overwriting existing code, and sharing and publishing safely (artifact page constraints, public links, untrusted content). The skill name avoids the reserved word "claude". References record each fact with its date and Anthropic source. Related skills (design-to-code handoff, design system, design tools), CLAUDE.md, the tools catalog, reference library, prompt library and operational manual link to it.
- **Never delete existing work without approval**: new non-negotiable 11 in AGENTS.md and section 8 of rule 01. Removing, overwriting or replacing existing code, files, tests, comments, styles, configuration, assets, design layers or features, and Git commands that discard work, need the user's explicit approval after the agent shows what would go, why and the alternatives; anything beyond the request is discussed first. The definition of done and the report (`Removed:` line) record removals.
- Deletion guard for Claude Code: `.claude/settings.json` with `permissions.ask` rules for deletion commands and a PreToolUse hook, `scripts/hooks/guard-deletions.mjs`, that turns deletion commands, edits that delete text or remove three or more lines net, and file rewrites that drop existing lines into a confirmation prompt (it never blocks, and asks when its input cannot be read). Validated against the official settings schema; 9 tests, including the hook run as Claude Code runs it. The installer ships both files.
- Validator: skill names must not contain the reserved words "anthropic" or "claude", which Claude's Agent Skills reject (script tests 15 → 24 with the hook tests).
- Skill `mcp-servers-and-integrations`: when a server is worth it, finding servers (vendor documentation first; the MCP Registry, punkpeye/awesome-mcp-servers, wong2/awesome-mcp-servers and Glama for discovery only), vetting (publisher, licence, activity, archived or deprecated servers, every exposed tool, tool poisoning, re-review on update, MCP Inspector), configuring (pinned versions, `${VAR}` secrets in `.mcp.json`, project-scope approval and its absence in headless and CI runs, managed allow and deny lists), least privilege and the lethal trifecta, databases with Google's MCP Toolbox for Databases v1.14.0 (prebuilt and custom tools, `${ENV}` credentials, `readOnly: true` sources, dedicated SELECT-only identities, no dynamic SQL with write access, `authServices`), and building a server with the official SDK. The catalogue lists 24 vendor-official or reference servers and tools for design and front-end work with versions and licences checked on 2026-10-22 (Figma, Penpot, Storybook `@storybook/addon-mcp`, shadcn/ui, Playwright, Chrome DevTools, Context7, GitHub, Vercel, Netlify, Cloudflare, Sentry, Contentful, Sanity, Webflow, Shopify, Stripe, MCP Toolbox, Supabase, Notion, Atlassian, the Inspector, reference servers and the SDK), and labels community servers from the lists as not reviewed. Rules 04 and 06 (lethal trifecta, headless `.mcp.json` loading, read-only database identities), the web-integrations skill, the Figma platform reference, tools catalog, reference library, engineering concepts map, prompt library and operational manual link to it.
- Karpathy-inspired guidelines ([andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills), MIT), adapted rather than copied: rule 01 now asks agents to state assumptions, name competing interpretations, push back and stop when confused; to make surgical changes where every changed line traces to the request; and to avoid speculative flexibility and oversized solutions. Rule 15 adds goal-driven execution (`step -> verify: check`, tests first for bugs). The specification stays stricter on one point: existing code a change made unused is proposed for removal, not removed.
- Systematic debugging section 7, "correct the thinking, not only the code": when a fix fails or the user says the answer is wrong, stop, undo the unproven change, list the assumptions, find the false one with evidence, re-plan, confirm the user's correction before acting, and report what was wrong. Change-existing-code adds surgical changes; the code audit checks that changed lines trace to the request and that the solution is proportionate.
- Skill `security-vulnerability-audit`, adapted from Cloudflare's [security-audit skill](https://github.com/cloudflare/security-audit-skill) (MIT, reviewed at commit `c1c8a8c`): guidance mode by default and full audit mode only on request; safe execution (source review, sandboxed local tests without network, dummy principals, no probing of deployed or production systems, no source changes without approval); a map and coverage ledger before hunting; a six-part finding contract (principal, input, control, boundary, affected resource, observed result); validation by a different agent; `confirmed`, `needs_validation` (no severity) and `rejected` verdicts; impact-based severity anchors with CVSS v4.0 as an option; the smallest fix at the last trusted decision point with a regression test; and audit anti-patterns. The reference lists front-end attack classes with what a real finding needs and how to prevent it: DOM XSS, DOM clobbering, prototype pollution, `postMessage`, cross-site WebSocket, credentialed CORS, service-worker scope and cache, browser storage, XS-Leaks, opener state, clickjacking, open redirects, CSRF, sessions and cookies, JWT/OAuth/OIDC, passkeys, cache poisoning and deception, host headers, supply chain and CI, AI output rendering, agents and MCP, data isolation, resource exhaustion, edge and hosting, and business logic.
- Security hardening: a client-side row (Trusted Types, exact `postMessage` origins, no secrets in client environment variables, SRI, no private responses in service-worker caches) and a link to the audit skill. Rule 06 section 8: security testing stays local. The code audit separates vulnerabilities from hardening notes. SECURITY.md lists the deletion guard, the audit method and the release workflow's single write permission.
- GitHub releases: a `release` workflow publishes a release from `.github/releases/<tag>.md` when a version tag is pushed, or for an existing tag on demand, and marks only the highest version as latest; release notes for v1.5.0, v1.6.0 and v1.7.0.
- CI job `web-media-template` (Node.js 22, 24 and 26) that installs FFmpeg and runs the template's type check, tests and `npm audit`; Dependabot watches the template.
- Operational manual: four media scenarios. Prompt library: video, colour, photo and motion prompts. Tools catalog: video, colour, photo, motion, audio and encoding rows. Reference library: section 27, photo, video, colour and motion production.

### Changed

- Corrected the security-hardening skill, which still pointed to the OWASP Top 10 for LLM Applications 2025: it now links the 2026 edition already used by rule 06 and SECURITY.md, plus the OWASP Top 10 for Agentic Applications 2026.

- Rule 13 now covers photography, video, audio and motion: licences for music, effects and stock footage, and a new section on honest media, provenance and metadata. Rule 10 links caption review, audio description and flash testing to the new skills.
- `graphic-design-production` and `motion-and-interaction` link to the new skills. README, architecture and AGENTS.md skill index list 35 skills; the always-on context is about 16,000 tokens (Antigravity's budget is 20,000).
- Existing guidance that told agents to remove code now asks for approval first: commented-out and dead code (rule 02), leftovers (rule 15 now limits clean-up to what the agent added), unused dependencies and CSS (rule 12, web performance skill), and code made unused or replaced by a strangler-fig migration (change-existing-code, which also lists deletion as a reason to stop and ask).

## 1.6.0: engineering concepts and chaos engineering (2026-10-16)

### Added

- Skill `resilience-and-chaos-engineering`: the Principles of Chaos Engineering (steady state, hypothesis, real-world events, disprove, automation, minimal blast radius), a catalogue of front-end failure modes with expected behaviour, resilience patterns for user interfaces (progressive enhancement, timeouts, retries with backoff and jitter, circuit breakers, error boundaries, fallbacks, kill switches), SLIs, SLOs and error budgets from real-user data, an experiment procedure, and rules for production game days (approval, abort conditions, minimal blast radius). References list fault-injection tools with current versions (Toxiproxy v2.13.0, Chaos Toolkit 1.21.4, LitmusChaos 3.33.0 and Chaos Mesh v2.8.5, both CNCF Incubating) and managed services.
- Template `browser-chaos`: six experiments (control, scripts unavailable, stylesheet unavailable, 1.5 s delay on every response, storage blocked, offline after load) with a user-visible steady state; faults are injected only in the test browser. Tests prove it can fail: a deliberately fragile fixture page is caught on blocked storage and missing JavaScript. The starter site holds all six hypotheses. Runs in CI after the accessibility scan; Dependabot covers it.
- `docs/ENGINEERING-CONCEPTS.md`: the 18 knowledge areas of the SWEBOK Guide V4.0, the nine ISO/IEC 25010:2023 quality characteristics, design principles (KISS, YAGNI, DRY, SOLID, separation of concerns, the robustness principle with RFC 9413's caution), architecture (rendering strategies, micro-frontends, BFF, hexagonal, DDD, C4, arc42, ADRs, twelve-factor), delivery (DORA's five metrics, trunk-based development, platform engineering, FinOps), testing, SRE and chaos engineering, security (CISA Secure by Design, NIST SSDF, OWASP SAMM, STRIDE, SLSA), human-centred, sustainability (SCI, ISO/IEC 21031:2024) and AI-assisted engineering, each mapped to the rule or skill that applies it. Linked from `AGENTS.md`, shipped by the installer.
- Operational manual: two scenarios (chaos and resilience; "which engineering concept applies?").

## 1.5.0: research update from public and open-source knowledge (2026-10-16)

Every addition below was checked against its primary source on 2026-10-16.

### Added

- **DTCG Resolver Module 2025.10** in the design-tokens template: `tokens/resolver.json` (sets, a `theme` modifier with `light` and `dark` contexts, `resolutionOrder`), a validated `resolver.ts` (later sources override earlier ones, references cannot leave the token directory), and 6 new tests (17 → 23). The generated CSS is byte-for-byte identical to before apart from its header comment. The spec's published `version` placeholders are accepted; the intended value `2025.10` (upstream PRs #357 and #408) is written.
- The Figma converter now also writes `tokens.resolver.json` (one-mode collections as sets, multi-mode collections as modifiers); a new test runs it through the token pipeline with contrast checks (16 → 17 tests).
- **Trusted Types** enforced in the static site's CSP (`require-trusted-types-for 'script'`, `trusted-types 'none'`; Baseline newly available since February 2026). Verified in Chromium: the page has 0 problems and an `innerHTML` probe is blocked. Rule 11 recommends it.
- UI design skill, "Make deliberate choices, not generated defaults": the common tells of AI-generated design (from Anthropic's open-source `frontend-design` skill, Apache-2.0) and how to avoid them; Vercel's Web Interface Guidelines (MIT) as an interaction checklist.
- Platform design languages of 2025: Apple's Liquid Glass and Google's Material 3 Expressive, with contrast guidance for translucent surfaces; `prefers-reduced-transparency` as an enhancement.
- Mobile: Android 16 removes the edge-to-edge opt-out for apps targeting API level 36; large-screen orientation and resizability restrictions are going away.
- Accessibility: overlays do not make sites conform (FTC final order against accessiBe, 22 April 2025; Overlay Fact Sheet); W3C cognitive accessibility guidance (COGA).
- Privacy: Global Privacy Control (`Sec-GPC`) as a legally required opt-out signal in several US states.
- Performance: a sustainability section based on the W3C Web Sustainability Guidelines (Group Note Draft).
- Modern CSS reference: Baseline data re-checked with `web-features` 3.43.0; `if()`, `@function` and `prefers-reduced-transparency` listed as limited; Interop 2026 focus areas.
- References and catalog: Resolver Module, Terrazzo, Anthropic skills, Vercel guidelines, `llms.txt` (labelled as a community proposal), COGA, Overlay Fact Sheet, GPC, Web Sustainability Guidelines, Interop 2026, Liquid Glass, Material 3 Expressive.
- Anti-hallucination playbook: errors in a published standard, and vendor claims taken as fact.
- Link checker: hosts that answer 404 to every automated client (verified manually: `www.ftc.gov`) are reported as warnings, with a test (script tests 14 → 15).

## 1.4.0: security audit and updates (2026-10-16)

### Added

- `SECURITY.md`: private vulnerability reporting, the controls in place with dated results, an accepted-risk analysis, and the GitHub account and repository settings only the owner can enable (2FA, private e-mail, secret scanning with push protection, Dependabot security updates, CodeQL, a `main` ruleset, read-only workflow permissions, required SHA pinning).
- CI job `secrets`: gitleaks 8.30.1 (SHA-256 verified before running) scans every commit and every file.
- Rule 06 section 7, AI agents and MCP servers: official and pinned servers only, tool poisoning, least privilege, approval for outward actions, agent configuration reviewed as code. References updated to the OWASP Top 10 for LLM Applications 2026 and for Agentic Applications 2026.

### Changed

- Installer instructions: download, read, then run, pinned to an immutable commit SHA, instead of piping a download into a shell (which rule 06 forbids). Same in the installer's own help.
- Unpinned `@latest` installs replaced with pinned versions (Code Connect CLI as an exact dev dependency; `govulncheck@v1.9.0`).
- Updates: `zizmor` 1.30.1 → 1.31.1 in CI, `ruff` 0.17.0 → 0.17.1, `@axe-core/playwright` 4.13.0 → 4.14.0, `node:24-slim` base image to its current digest. All 12 pinned actions confirmed at their latest releases.

### Verified (2026-10-16)

gitleaks: 0 secrets in 3 commits and all files. Semgrep 1.181.0 (JavaScript, TypeScript, Node.js, Python, Dockerfile, GitHub Actions, secrets, security audit): 0 findings in 157 files. `npm audit`: 0 vulnerabilities in every lockfile except the documented `braces` advisory (no patch exists; unreachable in this repository). `pip-audit`: no known vulnerabilities. actionlint, zizmor (auditor persona), shellcheck: clean.

## 1.3.0: clean code and clean execution audit (2026-10-16)

The concept is now explicit and the repository follows it.

### Added

- Rule `15-clean-execution` (always on): before acting, while acting, when something fails, leave no mess, tools and scripts you write, report. Same substance as R-09 of Projects 23, with design and front-end additions (shared design files, headless browsers, dev servers, generated `_headers`, token CSS and mirrors). Imported by `CLAUDE.md`.
- Rule 02 section 8: clean code in HTML, CSS, components, assets and design files, and how ESLint cyclomatic and Biome cognitive complexity map to the rule.
- `AGENTS.md`: a definition of the concept at the top, the rule in the index, and a "clean working tree" item in the definition of done. README: a concept section.
- Biome 2.5.15 at the repository root (`biome.json`, `npm run lint`, `npm run format`), run in CI; it formats and lints all 23 JavaScript and TypeScript files, orders imports, and fails on cognitive complexity above 15.
- Static site: `tsconfig.json` with `checkJs` and a `typecheck` script (TypeScript strict over the JavaScript, with JSDoc types); run in CI.
- Tests for the validator's new pure check functions (script tests 12 → 14) and for the Figma response parser (template tests 13 → 16).

### Fixed: the code did not follow its own rules

| Rule broken | Where | Fix |
| :--- | :--- | :--- |
| Rule 02: cyclomatic complexity at most 10 (measured with ESLint `complexity`) | 12 functions: `convertVariables` (18), `toCssValue` (25), `flattenTokens` (16), `fetchLocalVariables` (15), `mapType` (11), `validateSkill` (19), `validateRules` (12), `parseFrontmatter` (11), `parseNewUser` (13), `route` (11) | Split into small single-purpose functions and lookup tables; ESLint now reports no function above 10, no nesting above 3 and no function with more than 4 parameters; all tests passing |
| Rule 01: nesting depth of 3 or less | `check.mjs` (6 levels), `convert.ts` (5) | Extracted `scanPage` and `report`; per-mode conversion in its own function |
| Rule 02: few parameters, grouped into an object | Fixture helper with 7 parameters | One typed options object |
| Rule 02: formatting is the tool's job | 12 files never formatted by a tool | Biome formats every code file; enforced in CI |
| Rule 02 and 05: no unchecked `as` casts; validate at the boundary | `cli.ts` cast `JSON.parse` output to the API type; `client.ts` cast after a shallow check; casts in `build.ts`, `server.ts`, `convert.ts` | New `parseVariablesResponse` validates every field the converter reads, used by both the API client and the CLI; other casts replaced with type guards |
| Rule 02: strictest types | 10 implicit `any` in the static site JavaScript | JSDoc types; strict type-check in CI |
| Dead code | Unused `AddressInfo` import | Removed; `noUnusedLocals` and `noUnusedParameters` on in every TypeScript template |
| Duplicate warnings | The Figma converter repeated a type-level warning once per mode | Reported once; covered by a test |
| Verified facts | `typescript-eslint` 8.71.2 does not support TypeScript 7 (peer range `<6.1.0`), but the references recommended both together | Compatibility note in the framework references, toolchains and anti-hallucination playbook |
| One writing style | American spellings in README prose among British-English docs | Standardised; style rule added to the contributing guide |

The parameter limit of 4 (ESLint `max-params`) was a measurement aid for this audit; rule 02 itself says "prefer few parameters".

## 1.2.0: deployment, CI, security headers, tools catalog, prompt library (2026-10-15, stages 2 and 3 of the full audit)

### Added

- Skill `frontend-deployment`: hosting models and official docs for GitHub Pages, Netlify, Cloudflare Pages and Workers, Vercel, Firebase Hosting, AWS Amplify, Azure Static Web Apps, Render and container platforms; public versus secret configuration per framework prefix; security and caching headers; routing, domains and HTTPS; previews; monitoring; rollback.
- Skill `web-integrations-and-platforms`: headless CMS, WordPress block themes, Shopify themes and Hydrogen, Webflow and Framer, checkout UX, payments with hosted fields (small PCI scope), authentication UI and passkeys, HTML email, PWAs, technical SEO, third-party scripts, facades and consent.
- Security headers for the static site from one source (`security-headers.js`), rendered to `_headers` (Netlify, Cloudflare Pages; formats checked in their docs) and `vercel.json`; the dev server sends the same headers. Strict CSP without `unsafe-inline`; tests keep the files in sync.
- CI templates: `ci-frontend.yml` (checks, Playwright, Lighthouse CI), `lighthouserc.json` budgets, `deploy-github-pages.yml` with `configure-pages` v6.0.0, `upload-pages-artifact` v5.0.0, `deploy-pages` v5.0.1 and `upload-artifact` v7.0.2, all pinned to commit SHAs. actionlint and zizmor (auditor persona) clean.
- `axe-check` now also fails on console errors, so CSP violations are caught; a probe page with an inline script was detected.
- `systematic-debugging/references/browser-debugging.md`: DevTools, source maps, real devices, framework DevTools, agent browser access, and causes by symptom (hydration, CORS, stacking, overflow, deploy-only bugs, engine differences).
- `docs/TOOLKIT.md`: 320+ commonly used tools, libraries, platforms and services by phase, with official links (all checked), and rule 04 section 9, "Adopting any tool, framework, service or platform", so tools not listed are covered by procedure.
- `docs/PROMPT-LIBRARY.md`: ready-to-use prompts for about 25 scenarios, with notes per AI tool.
- Installer ships `docs/TOOLKIT.md` and `docs/PROMPT-LIBRARY.md`, which `AGENTS.md` links to.

### Changed

- Static site: the theme toggle reserves its space before JavaScript runs (Lighthouse had measured CLS 0.061 caused by it; now 0), and an SVG favicon removes a console 404. Lighthouse 12.6.1: 100 in all four categories. Tests: 13 → 18.
- `AGENTS.md`: indexes for the two new skills, pointers to the catalog and prompt library, and an operating condition for tools the spec does not mention. Operational manual: five more scenarios.
- README (restyled outside this session) corrected: CI status stated precisely (all 18 Validate jobs passed on GitHub for commit `7ff1512`; the changes in this release are verified locally and run in CI when pushed), the automated accessibility coverage figure now cites Deque's 57% study instead of an unsourced "30–50%", touch targets stated as 44 px with the 24 px WCAG minimum, "ISG" corrected to ISR, "eliminating hallucinations" reworded to "reduce", template verification stated precisely, counts updated to 27 skills.

## 1.1.0: Figma integration, mobile, agent capabilities (2026-10-15, stage 1 of the full audit)

### Added

- Skill `figma-integration`: file preparation for code generation, the Figma MCP server (remote and desktop, every documented tool, rate limits by seat), Code Connect (CLI, config, token scopes, seats), REST API tokens and scopes, plugins, widgets and Dev Mode codegen plugins, security, and the Penpot MCP server. Facts from Figma's developer docs on 2026-10-15.
- Template `figma-variables-sync`: converts `GET /v1/files/:file_key/variables/local` into DTCG 2025.10 token files per collection and mode. The fixture is type-checked against Figma's official `@figma/rest-api-spec` 0.44.0; 13 tests cover type mapping by scope, aliases, skipped values with reasons, name collisions, URL parsing, the API client (header, 403 and 429 handling, no token leakage) and a round trip through the design-tokens pipeline with a contrast check. CI job and Dependabot entry added.
- Skill `mobile-engineering`, adapted from the Projects 23 skill of the same name, with a mobile design layer (platform guidelines, touch targets, safe areas, dynamic type, size classes, dark mode, gestures, design tokens per platform). Extension IDs and versions re-checked.
- `AGENTS.md` operating conditions for design-file access, browser access and image input; operational manual capabilities matrix and three new scenarios; Playwright MCP, Chrome DevTools MCP and Penpot MCP documented with npm versions.
- Rule 11: session tokens out of web storage, CSRF protection for cookie-authenticated requests.

### Fixed

- Adobe XD status stated precisely from Adobe's FAQ: no new features, bug, security and privacy fixes continue, no end date announced.

## 1.0.0: design and front-end specification (2026-10-15)

Projects 24 starts as a full copy of [Projects 23](https://github.com/gerrardgs/Projects23) version 2.1.0 (engineering rules, nine skills, templates, validator, installer and CI) and extends it for UI/UX designers, digital graphic designers and front-end developers.

### Added

- Rules, always on: `09-design-principles` (user goals, hierarchy, tokens, every state, responsive, no invented design facts) and `10-accessibility` (WCAG 2.2 AA baseline with the EAA, EN 301 549 and ADA context).
- Rules, on demand: `11-frontend-code`, `12-web-performance` (Core Web Vitals thresholds), `13-visual-assets-and-licensing` (licensing, colour management, export and print specifications), `14-ux-writing-and-ethics` (interface copy, forms, localisation, deceptive patterns, consent).
- Fourteen skills: `ux-research-and-strategy`, `ui-design-and-prototyping`, `graphic-design-production`, `motion-and-interaction`, `data-visualization-design`, `design-system-and-tokens`, `design-to-code-handoff`, `frontend-from-scratch`, `framework-frontend-engineering`, `css-architecture-and-responsive`, `accessibility-audit`, `web-performance-optimization`, `frontend-testing-and-visual-qa`, `design-critique-and-review`, each with references.
- Templates, all run before release:
  - `design-tokens`: DTCG 2025.10 tokens to CSS with light and dark themes, alias and cycle checks, theme-shape check, WCAG contrast checks. 17 tests; 22 contrast pairs pass; `tsc --noEmit` clean.
  - `static-site`: accessible starter page, progressive-enhancement form, theme toggle, dev server with path-traversal protection. html-validate and Stylelint clean; 13 tests; axe-core 0 violations (phone and desktop, light and dark, initial and error states).
  - `axe-check`: Playwright plus axe-core scanner for WCAG 2.0 to 2.2 A/AA.
- `docs/DESIGN-REFERENCES.md`: about 440 curated sources in 26 sections.
- `scripts/check-links.mjs` with self-tests, and `.github/workflows/links.yml` to run it weekly. On 2026-10-15 it checked 658 unique external links across the repository: 657 resolved or were blocked only for bots; `https://inkscape.org/` could not be reached from the verification network (DNS resolves, the connection timed out).
- Versions of 70+ front-end packages checked on the npm registry; Baseline status of about 60 web features from `web-features` 3.42.0; 22 additional VS Code extension IDs checked on the Marketplace API.
- Rule 03: front-end and design verification sources and nine new deprecated patterns (React 19 removals, `unload`, `100vh`, zoom-blocking viewport, FID, Adobe XD).
- Rule 04: browser platform replacements table. Rule 07: link to UI testing.
- `AGENTS.md`: design and front-end priorities, non-negotiables (accessibility, licensed assets), workflow, 14-rule and 23-skill indexes, design operating conditions, project profile fields for framework, support target and design source.
- CI jobs for the two front-end templates, including the axe scan; Dependabot entries for their dependencies.

### Changed

- `CLAUDE.md` imports the two new always-on rules.
- `project-bootstrap`: front-end and design toolchain section and extensions.
- Docs: architecture, operational manual (about 40 scenarios), anti-hallucination playbook (nine design failure modes), contributing guide.
- Installer and package metadata point to `gerrardgs/Projects24`.

### Fixed during verification

| Found | Fix |
| :--- | :--- |
| Link checker skipped Markdown links that carry a title (`[text](url "title")`) | Regex fixed; covered by a new self-test |
| Ten reference links returned 404 or no longer resolved (Material Design layout pages, Adobe XD page, ETSI page, 18F Methods site, Datawrapper article, Polaris, Thinking with Type site, Idealliance page, FigJam category, ICO page) | Replaced with the current official pages, verified |
| `@shadcn/ui` first described as a placeholder package | It is the old CLI name (last published March 2023); wording corrected |
| Static site CSS used hand-written vendor prefixes, rejected by Stylelint | Removed; prefixes belong to build tooling |

### Known issues

- The static site's development tools (Stylelint) depend on `braces`, which had a high-severity advisory ([GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm)) with no patched release on 2026-10-15. Nothing from npm ships to browsers, so CI audits production dependencies for that template; Dependabot will propose the fix when one is published.
- `https://inkscape.org/` could not be reached from the network used for verification; it is the project's long-standing official site and is kept.

