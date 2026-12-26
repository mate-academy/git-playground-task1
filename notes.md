# Lesson 1: let Claude read the repo

## My prediction (from memory, before asking)

I added a `count` command to `notes.js`, backed by a new `count()` function in `lib/store.js`, and renamed a variable in `remove()`.

## Claude's summary

Prompt: "Summarize what I've changed, and flag anything that looks unintended."

> **Your changes (uncommitted)**
>
> - `notes.js`: new `count` command, also added to the help text.
> - `lib/store.js`: new exported `count()` function; renamed `before` to `countBefore` in `remove()`, with no change in behavior.
> - `notes.md`: new, untracked file with your Lesson 1 prediction.
>
> **Looks unintended**
>
> - `lib/config.js`: `SESSION_TIMEOUT_MINUTES` went from **15 to 150**. It looks like a typo, and your prediction in `notes.md` doesn't mention it. If real, sessions would stay unlocked 10x longer, and the help text would report 150.
>
> To undo just that change: `git restore lib/config.js` (this file has no other edits).

## Did it catch the stray change?

Yes. The stray edit was the session timeout in `lib/config.js` (15 to 150), which my prediction left out. Claude flagged it, explained the effect, and gave the command to undo only that file. The practice edits stay out of this branch: the commit contains only `notes.md`.
