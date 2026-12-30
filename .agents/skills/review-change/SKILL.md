---
name: review-change
description: "Trigger: review a change of the landing before the pull request, check accessibility, mobile, motion, performance or design system use; revisar, antes de la PR."
---

# Review a change

Outcome: a verdict based on what you ran and saw, not on reading the code. Report first, fix after.

1. **Design system.** `pnpm check` passes. Then judge what it cannot: does each piece match the purpose the MCP describes?
   Does every `ds-gap` link an open issue? Is every finding in `docs/mcp-findings.md`?
2. **Look at it.** Open `/` and `/en/` at 1440, 768 and 390 pixels wide, in a real browser, at rest and while using it.
   No horizontal scroll, cut words, empty bars or console errors.
3. **Keyboard and screen reader.** Everything works with Tab, Enter and Escape. Focus is always visible and never hidden
   under the top bar. One `h1`, headings in order, links and buttons that make sense on their own.
4. **Contrast and zoom.** Text at least 4.5:1, controls and focus at least 3:1, on each background. Usable at 200% zoom.
5. **Motion.** Nothing moves at rest. With reduced motion, nothing that matters is lost.
6. **Speed.** Pages stay static. Images have a size and a modern format. No new dependency without a reason.
7. **Copy.** Both languages say the same thing and follow the write-copy skill. No invented facts.
8. **Scope.** The diff does what the issue asks and nothing else.

## Report

A table with severity (blocks, should fix, detail), where it happens, what the visitor suffers and the evidence.
Then what you ran and what you could not check. Never write that something passes if you did not test it.
