# Lesson 1 notes

## Prediction

I renamed a variable and added a count() helper in store.js, and changed the list output format in notes.js.

## Claude's summary

Uncommitted changes across three files:

- **lib/store.js** - renamed the local variable `before` to `countBefore` in `remove()` (no behaviour change); added a new `count()` function that returns the number of saved notes, and exported it.
- **notes.js** - changed the `list` output format from `#1  text` (two spaces) to `#1 - text`.
- **lib/config.js** - `SESSION_TIMEOUT_MINUTES` changed from `15` to `5`.

Flagged as possibly unintended:

- The `lib/config.js` edit is unrelated to the other changes and changes app behaviour: the session now locks after 5 minutes instead of 15, and the help text printed by `notes.js` changes with it. It looks like a stray edit.
- `count()` is exported but nothing calls it yet.

## Did it catch the stray change?

Yes. My prediction forgot the timeout change in `lib/config.js`, and Claude flagged it as unrelated and likely unintended.
