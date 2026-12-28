Changed the commands the user can call using the script and the variable name file to noteFile.

You renamed the three CLI commands and one variable, and added notes.md. Nothing is staged or committed.

Changes
- notes.js: add is now addNote, list is now listNotes, and delete is now deleteNote. The default help line matches the new names.
- scripts/check.js: the variable file is now notesFile, at its declaration and both uses. Behaviour is unchanged.
- notes.md (new, untracked): your prediction, "Changed the commands the user can call using the script and the variable name file to noteFile".

Looks unintended
1. Two messages in notes.js still name the old commands. Following either one now just prints the command list:
   - line 12: Usage: notes add <your note>
   - line 22: Add one with: notes add <text>
2. README.md (lines 6–8) still documents add, list and delete. None of these work any more.

Worth checking
- The rename breaks old usage: anyone typing node notes.js add ... gets the help text instead of a saved note. If that isn't what you want, you could accept both names.
- Your prediction: it says noteFile, but the code says notesFile. The code is consistent, so only the wording differs.
- Possible stray edit: the scripts/check.js rename is in a second file, unrelated to the command rename. It's harmless, and your prediction shows you remembered it. That script is the submission check, so leave it out of the commit if you didn't mean to include it.

For the lesson, paste this summary under your prediction in notes.md and add your sentence on whether it caught the stray change. The task then asks for a commit of notes.md on a read-repo branch.

It caught the stray change.