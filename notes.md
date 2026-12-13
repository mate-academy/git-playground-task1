Prediction: I renamed a variable in lib/store.js, added a count() function, and changed the list output in notes.js to show a count header.

## Claude's summary

**`lib/store.js`**
- Added `count()`, which returns the number of notes, and exported it.
- Renamed `before` to `countBefore` in `remove()`. This is a pure rename with no behavior change.

**`notes.js`**
- `list` now prints a `N note(s):` header before the notes, using `store.count()`.

**`lib/config.js`**
- `SESSION_TIMEOUT_MINUTES` changed from 15 to 30.

**Flagged as possibly unintended**
- The `lib/config.js` timeout change (15 to 30) is unrelated to the `count()` and rename work, and it changes behavior, because the help text prints that value.
- The `list` output format changed, which could break anything that parses it.

## Did it catch the stray change?

Yes. Claude caught the stray `lib/config.js` timeout change and flagged it as unrelated and possibly unintended, which my prediction had missed entirely.
