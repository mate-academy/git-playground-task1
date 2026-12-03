My prediction: I changed a message in notes.js and a message in lib/store.js.

## Summary of changes

- `notes.js`: the delete message changed from `Deleted note #${id}` to `Deleted note #${id}!`, a cosmetic change.
- `notes.js`: added a helper function, `countNotes(notes)`. `list` now uses it to print a `(N notes)` line after the notes.
- `lib/store.js`: renamed the variable `FILE` to `NOTES_FILE` in all three places it is used (the definition, `load()` and `save()`). The `notes.json` file format is unchanged.
- `lib/config.js`: `SESSION_TIMEOUT_MINUTES` changed from 15 to 30, which doubles how long an idle session stays unlocked.

## Flagged

- The timeout change in `lib/config.js` looks unintended. It is a behavior change rather than a message edit, and it is security-relevant. I caught it and flagged it as a stray change.
- The prediction was only half right. No message was changed in `lib/store.js`; its only edit is the `FILE` to `NOTES_FILE` rename.
