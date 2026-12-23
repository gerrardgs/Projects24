# Learning Paths

What to learn for each design and front-end role, in which order, and how to prove it. Engineering, data, AI, security and operations paths are in [Projects 23](https://github.com/gerrardgs/Projects23/blob/main/docs/LEARNING-PATHS.md).

The paths, order and projects below are our own. For a second opinion on coverage, browse [roadmap.sh](https://roadmap.sh/). Its content is licensed for personal use, so nothing from it is copied here. Learning links were opened on 2026-12-23. They lead to the official or original source; some of those sites ask you to sign in or sell extra material.

## How to use a path

1. Pick **one** path and one project. Write down what you can already do without help.
2. Learn the smallest piece the project needs next, from the source in the table.
3. Make it yourself first. Then ask an agent to critique it with the linked skill, and to explain rather than redo.
4. Finish only when the "Proof" is true, checked with a real person or a real device, not only by eye.
5. To learn from work you admire, use [design-study](../.agents/skills/design-study/SKILL.md): observe, imitate the technique, modify, and credit.

**Material to practise with**: [course outlines](../.agents/skills/learning-coach/references/course-outlines.md), [project ideas](../.agents/skills/learning-coach/references/project-ideas.md), a [broken page to repair](../.agents/skills/learning-coach/assets/broken-page/README.md) that checks your work, and [portfolio and interviews](../.agents/skills/learning-coach/references/portfolio-and-interviews.md).

When an agent is the coach: ask for the learner's own attempt, give one or two observations and a question instead of a finished design, and separate rules with evidence from taste. The full method is the [learning-coach](../.agents/skills/learning-coach/SKILL.md) skill.

## Roles

| Role | Order | Skills and references here | Project that proves it |
| :--- | :--- | :--- | :--- |
| Frontend | HTML, CSS, JavaScript, accessibility, TypeScript, one framework, testing, performance | [frontend-from-scratch](../.agents/skills/frontend-from-scratch/SKILL.md), [css-architecture-and-responsive](../.agents/skills/css-architecture-and-responsive/SKILL.md), [MDN Learn](https://developer.mozilla.org/en-US/docs/Learn_web_development), [web.dev Learn](https://web.dev/learn) | A multi-step form usable by keyboard and screen reader, that survives a lost connection |
| Framework developer | One framework in depth, rendering, state, data, errors | [framework-frontend-engineering](../.agents/skills/framework-frontend-engineering/SKILL.md), [React](https://react.dev/learn), [Next.js](https://nextjs.org/learn), [Vue](https://vuejs.org/tutorial/), [Angular](https://angular.dev/tutorials) | The same small app rendered on the server and in the browser, with measured differences |
| UX researcher and designer | Questions, interviews, synthesis, structure, prototypes, tests | [ux-research-and-strategy](../.agents/skills/ux-research-and-strategy/SKILL.md), [human-design-nature](../.agents/skills/human-design-nature/SKILL.md), [NN/g articles](https://www.nngroup.com/articles/) | Five recorded sessions (with consent), findings with evidence, and one change that fixed the worst problem |
| Product designer | Problem framing, flows, interface, content, handoff, measurement | [ui-design-and-prototyping](../.agents/skills/ui-design-and-prototyping/SKILL.md), [project-design-identity](../.agents/skills/project-design-identity/SKILL.md), [design-to-code-handoff](../.agents/skills/design-to-code-handoff/SKILL.md) | A case study that shows a rejected option, the reason, and the measured result |
| Design systems | Tokens, components, states, documentation, versioning, adoption | [design-system-and-tokens](../.agents/skills/design-system-and-tokens/SKILL.md), [GOV.UK Design System](https://design-system.service.gov.uk/), [Material Design](https://m3.material.io/) | Five components, two themes, and a breaking change released with a migration note |
| Accessibility | Semantics, keyboard, contrast, screen readers, testing with people | [accessibility-audit](../.agents/skills/accessibility-audit/SKILL.md), [W3C foundations course](https://www.w3.org/WAI/courses/foundations-course/) | An audit of your own site with each finding fixed and retested |
| Performance | Measurement, loading, rendering, images, budgets | [web-performance-optimization](../.agents/skills/web-performance-optimization/SKILL.md) | Core Web Vitals before and after, from the same device profile |
| SEO | Crawling, indexing, content, structured data, measurement | [seo](../.agents/skills/web-integrations-and-platforms/references/seo.md), [metadata](../.agents/skills/web-integrations-and-platforms/references/metadata.md), [Google's starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | A tested redirect map for a site whose addresses all change |
| CMS and WordPress | Content model, themes, blocks, security, updates | [web-integrations-and-platforms](../.agents/skills/web-integrations-and-platforms/SKILL.md), [WordPress developer resources](https://developer.wordpress.org/), [Learn WordPress](https://learn.wordpress.org/) | A site its owner edits alone, restored once from backup |
| Mobile interface | Platform guidelines, gestures, text scaling, offline states | [mobile-engineering](../.agents/skills/mobile-engineering/SKILL.md), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) | One feature that feels native on iOS and Android, tested at the largest text size |
| Motion, video, graphics | Purpose, timing, colour, export, licences | [motion-and-interaction](../.agents/skills/motion-and-interaction/SKILL.md), [motion-graphics-and-animation](../.agents/skills/motion-graphics-and-animation/SKILL.md), [graphic-design-production](../.agents/skills/graphic-design-production/SKILL.md) | A short piece with captions, a reduced-motion version and a licence for every asset |

## Designing with AI tools

Learn to judge before you learn to generate. Read [ai-design-and-artifacts](../.agents/skills/ai-design-and-artifacts/SKILL.md), [design-critique-and-review](../.agents/skills/design-critique-and-review/SKILL.md) and [anti-slop-filter](../.agents/skills/anti-slop-filter/SKILL.md). Proof: from three generated screens you name what is generic, what is wrong and what is worth keeping, and a colleague agrees with your reasons.
