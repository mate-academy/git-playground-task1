Renamed variable in store.js file, added helper to config.js file, created notes.md file.

Claude Code summary:
---
Summary of your changes

- lib/config.js: added two constants, MESSAGE_USAGE and MESSAGE_NO_NOTES. Both use the original strings word for word.
- notes.js: replaced the two hardcoded console messages with those constants.
- lib/store.js: renamed fs to fileSystem. This is a pure rename with no behavior change.
- notes.md (untracked): a three-line changelog of the edits above.

Flags

The problems I raised earlier are fixed. config.js now defines both constants, so notes.js no longer prints undefined. The messages are unchanged from before.

- notes.md is the only leftover. Its entries match the real changes, but it doesn't list the notes.js edit. Decide whether to commit it, gitignore it, or delete it. Its name is also close to the app's notes.json data file.
- Nothing is staged or committed yet. All of this is still in the working tree.

I found nothing else that looks unintended.
---

The Clause Code listed all changes where done. 
