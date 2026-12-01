# Lesson 1 — let Claude read the repo

## My prediction (written before asking Claude)

I changed the "empty list" message in `notes.js`, added a `count()` function to `lib/store.js` and renamed a variable in `remove()`.

## Claude's summary

> **Summary of uncommitted changes (3 files):**
> - `notes.js` — the message shown by `notes list` when there are no notes changed from "No notes yet…" to "Your notes list is empty…". Wording only, no behaviour change.
> - `lib/store.js` — in `remove()`, the local variable `before` was renamed to `countBefore` (pure rename, logic unchanged). A new `count()` function returns the number of saved notes and is exported, but nothing calls it yet.
> - `lib/config.js` — `SESSION_TIMEOUT_MINUTES` changed from **15 to 5**.
>
> **Looks unintended:** the `lib/config.js` change. It's unrelated to the other edits, it isn't a refactor or a message tweak, and it changes real behaviour: the session would now lock after 5 minutes of inactivity instead of 15 (the help text printed by `notes` shows the new value). If this wasn't deliberate, revert it before committing. Minor note: `count()` is unused for now.

## Did it catch the stray change?

Yes. My prediction didn't mention `lib/config.js` at all, and Claude flagged the timeout change from 15 to 5 minutes as the one edit that looks unintended and actually changes how the app behaves.

---
*How this was done: the edits, the summary (read from `git diff`) and the commit were made by Claude at my request.*
