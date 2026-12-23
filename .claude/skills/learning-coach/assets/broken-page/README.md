# Repair a page

[page.html](page.html) looks almost normal and shuts many people out. It holds fourteen planted faults. Find and repair them.

```sh
cp page.html my-page.html
node check.mjs my-page.html            # what is still open
node check.mjs my-page.html --hints    # one question per open fault
```

You need Node.js 22 or newer. Nothing is installed, sent or written.

## How to work

1. Before you open the code, use the page: keyboard only, at 200% zoom, on a narrow window. Write down what fails, and for whom.
2. Repair the fault that hurts most people first. Predict what the check will say, then run it.
3. Ask for hints only for what you could not find yourself.
4. When all are repaired, look again. The check covers only what a small script can see. It does not know that `OK` is a poor button name, that 13 pixels is small, or that four pixels of padding is a poor touch target. **What else did you find?**

[solution.html](solution.html) is one possible repair, not the only one. For real sites use [accessibility-audit](../../../accessibility-audit/SKILL.md), which needs proper tools and people.
