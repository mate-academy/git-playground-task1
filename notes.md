# Lesson 1: let Claude read my repo

## My prediction

I changed the empty-list message in `notes.js`, and in `lib/store.js` I renamed `before` to `countBefore` and added a `count()` function.

## Claude's summary

Here is what changed, not counting `notes.md`:

| File | Change |
| --- | --- |
| `lib/config.js` | `SESSION_TIMEOUT_MINUTES` lowered from 15 to 5 |
| `lib/store.js` | Renamed `before` to `countBefore` inside `remove()` |
| `lib/store.js` | Added and exported a `count()` function |
| `notes.js` | Reworded the message shown when the note list is empty |

**Looks unintended: the timeout change in `lib/config.js`.** It's unrelated to the other edits, it changes a setting rather than wording or code structure, and your prediction doesn't mention it. In this app the value only appears in the help text ("Session locks after N minutes"), as nothing actually enforces a lock. To undo it: `git restore lib/config.js`.

**Minor points**
- Nothing calls `count()` yet. That's fine if you only wanted to add a function.
- The rename is complete: both uses of `before` were updated.

Your prediction matched the changes in `notes.js` and `lib/store.js`, and missed the one in `lib/config.js`.

## Did it catch the stray change?

Yes. Claude flagged the `SESSION_TIMEOUT_MINUTES` change in `lib/config.js` as the one edit that looked unintended, which is exactly the change I had forgotten to put in my prediction.
