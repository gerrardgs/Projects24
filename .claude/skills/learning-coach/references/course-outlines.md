# Course outlines

Short courses for design and front-end work. Each row is one lesson: what the learner can do afterwards, and the check that shows it. The outlines, exercises and checks are our own. The knowledge is in the linked skills. Skip a lesson when its check already passes.

## 1. Repair a page (runnable)

One page with fourteen planted faults and an automatic check: [broken page](../assets/broken-page/README.md). A good first hour for anyone who writes HTML.

## 2. Interface foundations

| # | Can do | Check |
| :--- | :--- | :--- |
| 1 | Order information by importance | Blur the screen: a stranger still points to the main action |
| 2 | Group with space, not boxes | Remove every border, and the groups are still clear |
| 3 | Set type for reading | Real text, longest and shortest, at 200% zoom without loss |
| 4 | Build a colour set with roles | Every text and control pair measured against WCAG 2.2 AA, in light and dark |
| 5 | Design every state | Empty, loading, error, partial, too much, no permission: all drawn |
| 6 | Write the words | A person predicts what each button does before pressing it |

Skills: [ui-design-and-prototyping](../../ui-design-and-prototyping/SKILL.md), [color-grading](../../color-grading-and-color-management/SKILL.md) for media, [accessibility-audit](../../accessibility-audit/SKILL.md).

## 3. CSS that does not fight back

| # | Can do | Check |
| :--- | :--- | :--- |
| 1 | Explain why a rule wins | Predict the winner for five pairs of rules, then look in the browser |
| 2 | Choose flow, flex or grid | The same card list in each, and the reason for one |
| 3 | Let content set the size | Triple the text, translate to German and Arabic: nothing breaks |
| 4 | Respond to the container | One component works in a sidebar and in full width without a page breakpoint |
| 5 | Use tokens | Change the brand colour in one place, and contrast still passes |

Skill: [css-architecture-and-responsive](../../css-architecture-and-responsive/SKILL.md).

## 4. Talking to users

| # | Can do | Check |
| :--- | :--- | :--- |
| 1 | Turn opinions into questions | Three research questions that could prove the team wrong |
| 2 | Interview without leading | In the transcript, no question contains its own answer |
| 3 | Test a design | Three people, one task each, and you never explained the interface |
| 4 | Turn notes into findings | Each finding shows who, how many of how many, and the evidence |
| 5 | Decide | One change made, tested again, and the result written down even if it failed |

Skill: [ux-research-and-strategy](../../ux-research-and-strategy/SKILL.md). Get consent, and store recordings as personal data.

## 5. A design system in small

| # | Can do | Check |
| :--- | :--- | :--- |
| 1 | Find the real patterns | An inventory of every button in one product, with counts |
| 2 | Name tokens by role | A second theme needs no new component |
| 3 | Build one component fully | Keyboard, screen reader, all states, long text, right-to-left |
| 4 | Document for use | A colleague uses it correctly without asking |
| 5 | Change it safely | A breaking change released with a note and a way to migrate |

Skill: [design-system-and-tokens](../../design-system-and-tokens/SKILL.md).

## 6. Fast pages

| # | Can do | Check |
| :--- | :--- | :--- |
| 1 | Measure honestly | Same device, network and page, five runs, the median reported |
| 2 | Name the bottleneck | A trace shows it, before anything is changed |
| 3 | Fix images and fonts | The largest element appears sooner, and nothing jumps |
| 4 | Ship less script | Fewer bytes, and the feature still works |
| 5 | Keep it fast | A budget in CI fails when someone adds a heavy library |

Skill: [web-performance-optimization](../../web-performance-optimization/SKILL.md).
