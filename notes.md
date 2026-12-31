# Lesson 1: let Claude read the repo

_The edits were made by Claude at my request, and Claude also drafted this file._

## Prediction

I expect a new message for the empty list, a new `count` function, and a session timeout changed from 15 to 50 minutes.

## Claude's summary

Prompt: "Summarize what I've changed, and flag anything that looks unintended."

Three files differ from `main`:

- `notes.js`: the message shown for an empty list now reads "Your list is empty. Add a note with: notes add <text>". Only the wording changed.
- `lib/store.js`: a new exported function `count()` returns the number of saved notes. Nothing calls it yet.
- `lib/config.js`: `SESSION_TIMEOUT_MINUTES` went from 15 to 50.

**Looks unintended:** the timeout change. It is unrelated to the other two edits, and 50 could be a typo for 15. The app only prints this value in its help text, so nothing else is affected for now.

## Did Claude catch the stray change?

Yes, Claude flagged the timeout change in `lib/config.js`, but it was not a blind test, because Claude had made that edit in the same session.
