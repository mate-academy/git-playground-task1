I changed the session timeout and updated the note deletion logic.

## Claude's summary

- `lib/config.js`: `SESSION_TIMEOUT_MINUTES` changed from 15 to 20.
- `lib/store.js`: `remove()` was rewritten, but the change introduced a bug.
- `notes.js`: Added an unused `isValidId()` helper.
- `README.md`: Changed "tool" to "utility" and "edits" to "changes" — unintended.

Claude caught the unintended `README.md` changes.