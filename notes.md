Predicción: cambié el mensaje de "Added" a "Saved" en notes.js y agregué una función count en store.js.

## Claude's summary

What changed:
- lib/store.js: renamed the local variable `before` to `countBefore` in `remove()` (same behavior), and added and exported a new `count()` function that returns the number of notes.
- notes.js: the `add` command now prints "Saved note #…" instead of "Added note #…".
- lib/config.js: `SESSION_TIMEOUT_MINUTES` went from 15 to 5.

Possibly unintended:
- The session timeout change (15 → 5) is the main one: my note doesn't mention it, and it makes sessions lock three times sooner.
- The `before` → `countBefore` rename is harmless but cosmetic, and my note doesn't mention it.
- `count()` isn't called anywhere yet.

## Did it catch the stray change?
Yes. Claude flagged the SESSION_TIMEOUT_MINUTES change in lib/config.js as the main possibly unintended change, which I had left out of my prediction. It also noticed the variable rename I forgot to mention.
## Pull request
https://github.com/mate-academy/git-playground-task1/pull/570
