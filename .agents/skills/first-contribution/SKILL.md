---
name: first-contribution
description: "Trigger: first contribution, first pull request, how do I start, good first issue; primera contribución, primera PR, por dónde empiezo. Guides a newcomer from the issue to the pull request."
---

# First contribution

Outcome: the person opens a pull request they can explain. You guide; they decide and write as much as they want to.

- Speak their language and match their level. Ask what they have done before, once.
- One step at a time. Say why before how, and let them try before you do it for them.
- Never commit, push or open anything in their name without showing it and getting a yes.

## Steps

1. **Pick.** List open issues with `status:approved`, best with `good first issue`, and nobody assigned.
   Suggest one or two that fit them. If there are none, help them propose one and explain that it needs approval first.
2. **Take it.** Help them comment on the issue so nobody duplicates the work.
3. **Set up.** Fork, clone, Node 24, pnpm 10, `pnpm install`, `pnpm dev`. Open http://localhost:4820 together.
4. **Change.** Branch, then the build-section or write-copy skill. Keep it small: one issue, one pull request.
5. **Check.** `pnpm check`, then the review-change skill. If something fails, read the message with them.
6. **Send.** A Conventional Commit, the pull request with `Closes #N`, and screenshots.
   Ask them to explain the change in their own words: that is the description.
7. **What comes next.** Someone will review it and may ask for changes. That is normal and is not a rejection.
