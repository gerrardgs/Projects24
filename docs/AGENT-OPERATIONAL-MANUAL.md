# Agent Operational Manual

Which rules and skills to use for each kind of task, for AI agents and for the people directing them. The always-on core in [AGENTS.md](../AGENTS.md) applies to every scenario. Paths below are relative to the repository root.

## 1. Scenario router

| Scenario | Read first | Then |
| :--- | :--- | :--- |
| New repository from an empty folder | [project-bootstrap](../.agents/skills/project-bootstrap/SKILL.md) | [native-from-scratch](../.agents/skills/native-from-scratch/SKILL.md), [ci-cd-pipeline](../.agents/skills/ci-cd-pipeline/SKILL.md) |
| New feature in an existing project | [change-existing-code](../.agents/skills/change-existing-code/SKILL.md) | [test-engineering](../.agents/skills/test-engineering/SKILL.md), rule [05](../.agents/rules/05-error-handling.md) |
| Bug report or failing behaviour | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md) | [test-engineering](../.agents/skills/test-engineering/SKILL.md) for the regression test |
| Flaky test | [test-engineering](../.agents/skills/test-engineering/SKILL.md) section 4 | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md) |
| Refactoring | [change-existing-code](../.agents/skills/change-existing-code/SKILL.md) | rule [02](../.agents/rules/02-clean-code.md) |
| Dependency or runtime upgrade | [change-existing-code](../.agents/skills/change-existing-code/SKILL.md) section 4 | rule [04](../.agents/rules/04-dependencies.md) |
| Code review or pull request review | [rigorous-code-audit](../.agents/skills/rigorous-code-audit/SKILL.md) | rule [06](../.agents/rules/06-security.md) |
| Secret scanning setup, a blocked push or scanner finding, or a leaked credential | [secret-scanning](../.agents/skills/secret-scanning/SKILL.md), rule [20](../.agents/rules/20-secret-scanning.md) | [security-hardening](../.agents/skills/security-hardening/SKILL.md) section 5 |
| Choose a style, palette, fonts or layout pattern for a new product or page; use a design database; take a component from 21st.dev or a registry | [ui-ux-pro-max](../.agents/skills/ui-ux-pro-max/SKILL.md), rule [21](../.agents/rules/21-design-intelligence.md) | [ui-design-and-prototyping](../.agents/skills/ui-design-and-prototyping/SKILL.md), [design-to-code-handoff](../.agents/skills/design-to-code-handoff/SKILL.md) |
| Decide what a design should look and feel like for its audience; claim what users like; tailor to a culture, age, ability or context | [human-design-nature](../.agents/skills/human-design-nature/SKILL.md) | [ux-research-and-strategy](../.agents/skills/ux-research-and-strategy/SKILL.md), rule [14](../.agents/rules/14-ux-writing-and-ethics.md) |
| Study another design, a gallery, a competitor or a template; make something "like" a reference; source images or fonts | [design-study](../.agents/skills/design-study/SKILL.md), rule [21](../.agents/rules/21-design-intelligence.md) section 7 | rule [13](../.agents/rules/13-visual-assets-and-licensing.md), [project-design-identity](../.agents/skills/project-design-identity/SKILL.md) |
| A page is not found in search, traffic dropped, a site moves to new addresses, or content must match what people search for | [web-integrations-and-platforms](../.agents/skills/web-integrations-and-platforms/references/seo.md) (seo) | [web-performance-optimization](../.agents/skills/web-performance-optimization/SKILL.md) |
| Learn or teach a skill or role; ask for a course, exercises, project ideas, a portfolio review or interview practice | [learning-coach](../.agents/skills/learning-coach/SKILL.md) | [learning paths](LEARNING-PATHS.md) |
| Audit or fix page metadata: titles, descriptions, canonical, Open Graph, icons, structured data | [web-integrations-and-platforms](../.agents/skills/web-integrations-and-platforms/references/metadata.md) | [web-performance-optimization](../.agents/skills/web-performance-optimization/SKILL.md) |
| Give a project its own design identity, check it differs from the other projects, or review whether it is current | [project-design-identity](../.agents/skills/project-design-identity/SKILL.md), rule [21](../.agents/rules/21-design-intelligence.md) section 6 | [design-system-and-tokens](../.agents/skills/design-system-and-tokens/SKILL.md), [anti-slop-filter](../.agents/skills/anti-slop-filter/SKILL.md) |
| Audit an existing codebase or interface into prioritized plans for another agent; review or refresh such plans | [improve-plans](../.agents/skills/improve-plans/SKILL.md) | [rigorous-code-audit](../.agents/skills/rigorous-code-audit/SKILL.md), [agent-delivery-loop](../.agents/skills/agent-delivery-loop/SKILL.md) |
| Build gesture-driven or physical motion, choose an animation library, or refuse generic motion | [motion-and-interaction](../.agents/skills/motion-and-interaction/SKILL.md) (fluid-motion, motion-tools, motion-context-and-tells) | [10-accessibility](../.agents/rules/10-accessibility.md) |
| Review an app against Apple's guidelines, write Swift or React Native animation, or make a web app feel native on a phone | [mobile-engineering](../.agents/skills/mobile-engineering/SKILL.md) (apple-hig-review, apple-cross-platform-and-glass, swift-modern, expo-animation); rule [21](../.agents/rules/21-design-intelligence.md) section 8 | [css-architecture-and-responsive](../.agents/skills/css-architecture-and-responsive/SKILL.md) |
| Add a hosted service (sign-in, uploads, analytics, cache, monitoring) or a research or scraping connector | [web-integrations-and-platforms](../.agents/skills/web-integrations-and-platforms/references/services.md), [mcp-servers-and-integrations](../.agents/skills/mcp-servers-and-integrations/SKILL.md) | rule [06](../.agents/rules/06-security.md) section 7 |
| Cite a UX law (Fitts, Hick, Doherty, Jakob) | [human-design-nature](../.agents/skills/human-design-nature/references/ux-laws.md) | evidence register entries E-27 to E-30 |
| Adopt a third-party skill, plugin, command or MCP server | rule [21](../.agents/rules/21-design-intelligence.md) section 5, rule [06](../.agents/rules/06-security.md) section 7 | [mcp-servers-and-integrations](../.agents/skills/mcp-servers-and-integrations/SKILL.md) |
| Make an interface kinder to use: plain language, helpful errors, forgiving flows, calm tone | rule [09](../.agents/rules/09-design-principles.md) section 9 | [design-critique-and-review](../.agents/skills/design-critique-and-review/SKILL.md), [ux-research-and-strategy](../.agents/skills/ux-research-and-strategy/SKILL.md) |
| Release-build audit of a bundle or app, or a question about a shipped artifact | [reverse-engineering](../.agents/skills/reverse-engineering/SKILL.md), rule [19](../.agents/rules/19-reverse-engineering.md) | [frontend-deployment](../.agents/skills/frontend-deployment/SKILL.md) |
| CodeRabbit review, its pull request comments, or `.coderabbit.yaml` | [coderabbit-review](../.agents/skills/coderabbit-review/SKILL.md) | [rigorous-code-audit](../.agents/skills/rigorous-code-audit/SKILL.md) |
| Choose a loop (turn-based, `/goal`, `/loop`, scheduled tasks, proactive) or write a goal condition | [agent-delivery-loop](../.agents/skills/agent-delivery-loop/references/loop-engineering.md), rule [18](../.agents/rules/18-agentic-delivery-and-review.md) section 3 | [15-clean-execution](../.agents/rules/15-clean-execution.md) |
| Work longer than one session, parallel sub-agents, or an unattended loop | [agent-delivery-loop](../.agents/skills/agent-delivery-loop/SKILL.md), rule [18](../.agents/rules/18-agentic-delivery-and-review.md) | [git-worktrees](../.agents/skills/git-worktrees/SKILL.md) |
| Security review, auth, payments, uploads, personal data | [security-hardening](../.agents/skills/security-hardening/SKILL.md) | [rigorous-code-audit](../.agents/skills/rigorous-code-audit/SKILL.md) |
| Slow code or high memory | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md) "Performance problems" | its [tools reference](../.agents/skills/systematic-debugging/references/tools.md) |
| CI is failing | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md) | [ci-cd-pipeline](../.agents/skills/ci-cd-pipeline/SKILL.md) |
| Set up or harden CI/CD | [ci-cd-pipeline](../.agents/skills/ci-cd-pipeline/SKILL.md) | [security-hardening](../.agents/skills/security-hardening/SKILL.md) section 4 |
| Containerise or deploy | [deploy-and-release](../.agents/skills/deploy-and-release/SKILL.md) | [ci-cd-pipeline](../.agents/skills/ci-cd-pipeline/SKILL.md) |
| Database schema change | [deploy-and-release](../.agents/skills/deploy-and-release/SKILL.md) section 4 | [change-existing-code](../.agents/skills/change-existing-code/SKILL.md) |
| Production incident | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md) "Production incidents" | [deploy-and-release](../.agents/skills/deploy-and-release/SKILL.md) section 6 |
| Commit, pull request, release | rule [08](../.agents/rules/08-git-workflow.md) | |
| Documentation only | rule [01](../.agents/rules/01-core-principles.md) section 7 | [project-bootstrap assets](../.agents/skills/project-bootstrap/assets/) (README and ADR templates) |
| Question about the code, no change requested | rule [03](../.agents/rules/03-verification.md) | Answer from the code you read, with file and line references; change nothing |
| New product, feature discovery, "who are the users?" | [ux-research-and-strategy](../.agents/skills/ux-research-and-strategy/SKILL.md) | rule [09](../.agents/rules/09-design-principles.md), [ui-design-and-prototyping](../.agents/skills/ui-design-and-prototyping/SKILL.md) |
| Information architecture, navigation, sitemap | [ux-research-and-strategy](../.agents/skills/ux-research-and-strategy/SKILL.md) section 5 | [design-critique-and-review](../.agents/skills/design-critique-and-review/SKILL.md) |
| Design a screen, page, app or component | [ui-design-and-prototyping](../.agents/skills/ui-design-and-prototyping/SKILL.md) | rules [09](../.agents/rules/09-design-principles.md), [10](../.agents/rules/10-accessibility.md), [14](../.agents/rules/14-ux-writing-and-ethics.md) |
| Wireframe or prototype | [ui-design-and-prototyping](../.agents/skills/ui-design-and-prototyping/SKILL.md) sections 2 and 4 | [motion-and-interaction](../.agents/skills/motion-and-interaction/SKILL.md) |
| Logo, brand, social post, ad, poster, print file | [graphic-design-production](../.agents/skills/graphic-design-production/SKILL.md) | rule [13](../.agents/rules/13-visual-assets-and-licensing.md) |
| Chart, dashboard, infographic | [data-visualization-design](../.agents/skills/data-visualization-design/SKILL.md) | rule [10](../.agents/rules/10-accessibility.md) |
| Animation, transitions, micro-interactions | [motion-and-interaction](../.agents/skills/motion-and-interaction/SKILL.md) | rule [12](../.agents/rules/12-web-performance.md) |
| Animated titles, explainer, logo animation, Lottie or Rive file | [motion-graphics-and-animation](../.agents/skills/motion-graphics-and-animation/SKILL.md) | rule [10](../.agents/rules/10-accessibility.md) section 4 (flashing), [motion-and-interaction](../.agents/skills/motion-and-interaction/SKILL.md) |
| Edit a video, export settings, loudness, captions, video on a website | [video-editing-and-post-production](../.agents/skills/video-editing-and-post-production/SKILL.md) | its [web-media-pipeline](../.agents/skills/video-editing-and-post-production/assets/web-media-pipeline/) template, rule [13](../.agents/rules/13-visual-assets-and-licensing.md) |
| Colour grading, LUTs, ACES, HDR, colours differ between screens | [color-grading-and-color-management](../.agents/skills/color-grading-and-color-management/SKILL.md) | [video-editing-and-post-production](../.agents/skills/video-editing-and-post-production/SKILL.md) section 7 |
| Batch-export or automate Blender, GIMP, Inkscape, LibreOffice or video renders; an export is blank or lost its effects; CLI-Anything | [creative-tool-automation](../.agents/skills/creative-tool-automation/SKILL.md) | the skill for the medium; rule [06](../.agents/rules/06-security.md) |
| Edit or retouch photos, web images, remove location data, label AI or retouched images | [photo-editing-and-retouching](../.agents/skills/photo-editing-and-retouching/SKILL.md) | rule [13](../.agents/rules/13-visual-assets-and-licensing.md) section 6, rule [14](../.agents/rules/14-ux-writing-and-ethics.md) |
| Design tokens, theme, dark mode, component library | [design-system-and-tokens](../.agents/skills/design-system-and-tokens/SKILL.md) | [css-architecture-and-responsive](../.agents/skills/css-architecture-and-responsive/SKILL.md) |
| Figma, Penpot or screenshot to code | [design-to-code-handoff](../.agents/skills/design-to-code-handoff/SKILL.md) | [frontend-testing-and-visual-qa](../.agents/skills/frontend-testing-and-visual-qa/SKILL.md) |
| Claude Design, `/design`, `/design-sync`, an AI-generated design or deck to build | [ai-design-and-artifacts](../.agents/skills/ai-design-and-artifacts/SKILL.md) | [design-to-code-handoff](../.agents/skills/design-to-code-handoff/SKILL.md), rule [01](../.agents/rules/01-core-principles.md) section 8 |
| Delete, remove, overwrite or "clean up" existing code, files or features | rule [01](../.agents/rules/01-core-principles.md) section 8: stop, show what would go and why, offer alternatives, wait for approval | [change-existing-code](../.agents/skills/change-existing-code/SKILL.md) |
| Security review, security audit, pen test of the code, "is this vulnerability real?" | [security-vulnerability-audit](../.agents/skills/security-vulnerability-audit/SKILL.md) | [security-hardening](../.agents/skills/security-hardening/SKILL.md), rule [06](../.agents/rules/06-security.md) |
| Add, review or configure an MCP server; `.mcp.json`; connect an agent to a database | [mcp-servers-and-integrations](../.agents/skills/mcp-servers-and-integrations/SKILL.md) | rules [04](../.agents/rules/04-dependencies.md) section 9 and [06](../.agents/rules/06-security.md) section 7 |
| A fix failed, the user says the answer is wrong, or you are stuck | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md) section 7 (correct the thinking) | rule [01](../.agents/rules/01-core-principles.md) section 1, rule [15](../.agents/rules/15-clean-execution.md) section 3 |
| Figma link, Figma MCP server, Code Connect, Figma plugin | [figma-integration](../.agents/skills/figma-integration/SKILL.md) | [design-to-code-handoff](../.agents/skills/design-to-code-handoff/SKILL.md) |
| Keep code tokens in sync with Figma variables | [figma-integration](../.agents/skills/figma-integration/SKILL.md) section 4 | [design-system-and-tokens](../.agents/skills/design-system-and-tokens/SKILL.md) |
| Mobile app screen, iOS, Android, Flutter, React Native | [mobile-engineering](../.agents/skills/mobile-engineering/SKILL.md) | rule [10](../.agents/rules/10-accessibility.md), [figma-integration](../.agents/skills/figma-integration/SKILL.md) section 5 |
| New website, landing page or portfolio | [frontend-from-scratch](../.agents/skills/frontend-from-scratch/SKILL.md) | [web-performance-optimization](../.agents/skills/web-performance-optimization/SKILL.md), [accessibility-audit](../.agents/skills/accessibility-audit/SKILL.md) |
| React, Vue, Svelte, Angular, Astro, Next.js or Nuxt work | [framework-frontend-engineering](../.agents/skills/framework-frontend-engineering/SKILL.md) | rule [11](../.agents/rules/11-frontend-code.md) |
| Styling, layout or responsive bug | [css-architecture-and-responsive](../.agents/skills/css-architecture-and-responsive/SKILL.md) section 6 | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md) |
| Accessibility audit or fix, WCAG, EAA, ADA | [accessibility-audit](../.agents/skills/accessibility-audit/SKILL.md) | rule [10](../.agents/rules/10-accessibility.md) |
| Slow page, poor Core Web Vitals | [web-performance-optimization](../.agents/skills/web-performance-optimization/SKILL.md) | rule [12](../.agents/rules/12-web-performance.md) |
| UI tests, visual regression, cross-browser QA | [frontend-testing-and-visual-qa](../.agents/skills/frontend-testing-and-visual-qa/SKILL.md) | [test-engineering](../.agents/skills/test-engineering/SKILL.md) |
| Write or update project docs: PRD, architecture, tech stack, design, API, database, schema, security, testing, deployment | [project-documentation](../.agents/skills/project-documentation/SKILL.md) | rule [16](../.agents/rules/16-project-documentation.md), [project-bootstrap](../.agents/skills/project-bootstrap/SKILL.md) |
| Output looks AI-generated or generic ("slop"): landing page, dashboard, copy, code comments | [anti-slop-filter](../.agents/skills/anti-slop-filter/SKILL.md) | [design-critique-and-review](../.agents/skills/design-critique-and-review/SKILL.md), rules [09](../.agents/rules/09-design-principles.md) and [14](../.agents/rules/14-ux-writing-and-ethics.md) |
| Review a design or UI | [design-critique-and-review](../.agents/skills/design-critique-and-review/SKILL.md) | [accessibility-audit](../.agents/skills/accessibility-audit/SKILL.md) |
| Review a front-end pull request | [rigorous-code-audit](../.agents/skills/rigorous-code-audit/SKILL.md) | [design-critique-and-review](../.agents/skills/design-critique-and-review/SKILL.md), rule [11](../.agents/rules/11-frontend-code.md) |
| Interface copy, error messages, forms, consent | rule [14](../.agents/rules/14-ux-writing-and-ethics.md) | rule [10](../.agents/rules/10-accessibility.md) section 4 |
| Finding a trustworthy source on any design or front-end topic | [DESIGN-REFERENCES.md](DESIGN-REFERENCES.md) | rule [03](../.agents/rules/03-verification.md) |
| Deploy a site, hosting, headers, domains, environment variables | [frontend-deployment](../.agents/skills/frontend-deployment/SKILL.md) | [ci-cd-pipeline](../.agents/skills/ci-cd-pipeline/SKILL.md) front-end templates |
| CMS, WordPress, Shopify, payments, auth UI, email, PWA, analytics | [web-integrations-and-platforms](../.agents/skills/web-integrations-and-platforms/SKILL.md) | rule [04](../.agents/rules/04-dependencies.md) section 9 |
| Works locally but broken when deployed; hydration, CORS, layout bugs | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md) with its [browser-debugging reference](../.agents/skills/systematic-debugging/references/browser-debugging.md) | [frontend-deployment](../.agents/skills/frontend-deployment/SKILL.md) |
| Chaos engineering, resilience, offline or failure handling, SLOs | [resilience-and-chaos-engineering](../.agents/skills/resilience-and-chaos-engineering/SKILL.md) | [systematic-debugging](../.agents/skills/systematic-debugging/SKILL.md), [frontend-deployment](../.agents/skills/frontend-deployment/SKILL.md) |
| "Which engineering concept applies here?" | [ENGINEERING-CONCEPTS.md](ENGINEERING-CONCEPTS.md) | the rule or skill it points to |
| Keep dependencies, tools and patches current; Dependabot; outdated or end-of-life versions | rule [04](../.agents/rules/04-dependencies.md) section 2 ("Stay current continuously") | [ci-cd-pipeline](../.agents/skills/ci-cd-pipeline/SKILL.md) templates `dependabot.yml` and `dependabot-auto-merge.yml` |
| A tool, framework or service this spec does not mention | rule [04](../.agents/rules/04-dependencies.md) section 9 | [TOOLKIT.md](TOOLKIT.md) |
| Not sure how to phrase the request | [PROMPT-LIBRARY.md](PROMPT-LIBRARY.md) | |

## 2. Execution loop for any scenario

This is clean execution ([rule 15](../.agents/rules/15-clean-execution.md)) in six steps; the result must also be clean code ([rule 02](../.agents/rules/02-clean-code.md)).

1. **Understand**: restate the goal and acceptance criteria; list assumptions.
2. **Ground**: read the relevant code, manifests and tests; run the baseline build and tests.
3. **Plan**: the smallest correct change; for multi-step work, a numbered plan with checkpoints.
4. **Do**: one step at a time, following the rules and the chosen skill.
5. **Verify**: run the formatter, linter, type checker and tests; read the actual output.
6. **Report**: the format in `AGENTS.md` section 7: changed, verified, not done, risks.

## 3. Using the spec where files are not loaded automatically

- **Chat models (ChatGPT, Claude.ai, Gemini, DeepSeek, Llama, Qwen and others)**: paste `AGENTS.md` first, then the rule or skill for the task. For design work without a design file, attach screenshots and the brand guide, and ask the model to label estimated values. Tell the model it cannot run commands, so every result must be labelled unverified until you run it.
- **IDE or CLI agents that load only `AGENTS.md`**: the indexes in `AGENTS.md` direct the agent to open the right rule or skill file.
- **Sub-agents**: pass each one the task, the acceptance criteria, and the links to the relevant rule and skill files. Sub-agents start without the parent's context.

## 4. Capabilities matrix: what to do with the tools you have

Agents run with very different abilities. Use the best one available and say which you used.

| Capability | Use it for | Without it |
| :--- | :--- | :--- |
| Shell and file access | Run formatters, linters, tests, builds, the token pipeline and the link checker | Mark every result unverified; give the user the commands |
| Figma MCP server or Penpot MCP server | Exact layout, variables, components, Code Connect mappings, screenshots ([figma-integration](../.agents/skills/figma-integration/SKILL.md)) | Ask for Dev Mode exports, a token file or screenshots; label values as estimates |
| Figma REST API token | Variables-to-tokens sync in CI | Use a plugin export or `get_variable_defs` per selection |
| Browser automation (Playwright MCP, Chrome DevTools MCP, computer use, or local Playwright) | See the rendered UI, console errors, network, performance traces, keyboard flows, axe scans | Say the UI was not seen rendered; provide test steps |
| Image input (vision) | Compare a build with a design or screenshot; critique layouts | Work from code and specs; ask for descriptions |
| Network access | Verify versions, Baseline status, licences and links | Use lockfiles and installed docs; label facts as unverified |
| Sub-agents | Parallel audits (accessibility, performance, visual QA) with one skill each | Do the passes one after another |
| Hooks (Claude Code `PreToolUse`/`PostToolUse`, Git pre-commit) | Enforce formatting, linting and secret scanning deterministically | Rely on the rules and CI |

## 5. What humans should still do

- Approve anything irreversible or outward-facing: deletions, force pushes, migrations, deployments, publishing sites or social posts, changes to shared design libraries, messages to other people.
- Judge design quality and brand fit, and run usability tests with real people; an agent can check rules, not taste or real user behaviour.
- Review diffs before merging; an agent's report is a summary, not proof.
- Keep the "Project profile" in `AGENTS.md` current, so agents run the right commands.
- Re-verify dated facts (runtime versions, tool locations, action SHAs) periodically; `node scripts/agents-sync.mjs` checks structure, not the outside world.
