In function main in case "add" I changed name of one constant from "text" to "info".

Analizing by Claude:
You have two uncommitted changes. One of them is a bug.

What changed

notes.js (modified): in the add case, you renamed the local constant text to info. This matches your note.md, which says the same thing.
note.md (new, untracked): a one-line note describing that rename.
Unintended: the rename is incomplete

Line 16 of notes.js now prints note.info. The note object comes from lib/store.js:24, which creates { id, text }. So it has no info property.
As a result, notes add hello will print Added note #1: undefined. The note is still saved correctly.
The fix is to change that line back to note.text. The rename should only apply to the local variable, not to the stored note's property. The list command still uses note.text correctly.
Minor

note.md is untracked. Decide whether you want to commit it or leave it out.

Claude cought all my changes and noticed that some of these changes were hurmfull.