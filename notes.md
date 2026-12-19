I will add a function to add two numbers

## Claude's summary

**Modified**
- `scripts/check.js`: the variable `file` was renamed to `filef` at its declaration (line 8), but the rest of the script still uses `file`, so the check crashes with `ReferenceError: file is not defined`.

**New files**
- `lib/math.js`: a new `add(a, b)` function that returns `a + b`. Nothing imports it yet.
- `notes.md`: this file, with my prediction.
- `this is a new file.md`: one line of placeholder text.
- `.DS_Store`: macOS Finder metadata.

**Flagged as unintended**
1. The `file` → `filef` rename in `scripts/check.js` would make the PR submission check fail. (Reverted.)
2. `.DS_Store` shouldn't be committed and should go in `.gitignore`.
3. `this is a new file.md` looks like a leftover test file.

Claude caught the stray change: my prediction only mentioned the add function, and it found the rename in `scripts/check.js` that would have broken the check.
