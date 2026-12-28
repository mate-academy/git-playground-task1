

I made changes to the config.js timeout number changing it to 16, I modified notes.js and added a function to store.js

## Claude's summary

Three files changed:

- `lib/config.js`: session timeout changed from 15 to 16 minutes.
- `lib/store.js`: added a function, `none()`.
- `notes.js`: the empty-note message now starts "Use:" instead of "Usage:".

Possibly unintended:

- `none()` does exactly what `all()` does, despite its name suggesting it returns nothing. It is never called or exported, and has no blank line after it.
- "Usage:" to "Use:" looks like an accidental edit, since "Usage:" is the normal wording.
- The timeout change is deliberate if 16 is what you meant; nothing else explains the new value.

Yes, Claude caught the stray change: "Usage:" became "Use:". After that review, I also renamed the variable `ok` to `removed` in `notes.js`.
