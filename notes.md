## I added del_all command to remove all notes by using call of remove_all function


 ##Claude response to  Summarize what I've changed, and flag anything that looks unintended.
 You have three uncommitted changes, and the main one is incomplete: the new del_all command doesn't delete
  anything.

  What changed

  - lib/store.js: added remove_all(). It loads the notes, logs "Delete all notes", and returns the array. It never
    writes the file, and a //TODO delete all notes comment sits where the deletion should be. The export list
    (module.exports = { all, add, remove }) doesn't include it.
  - notes.js: added a case "del_all": that calls store.remove_all() and breaks. The result is assigned to notes and
    never used.
  - notes.md (untracked): a one-line note saying you added the del_all command to remove all notes via remove_all.

  Things that look unintended

  1. del_all is a no-op. Running notes del_all loads the notes, prints "Delete all notes", and exits. Nothing is
     removed. The "Delete all notes" log line makes it look like it worked. Since the file never writes, nothing is
     lost, but the feature doesn't work.
  2. remove_all isn't exported. notes.js calls store.remove_all(), which is undefined on the module, so this path
     would throw TypeError: store.remove_all is not a function once the function is complete. The export list needs
     updating too.
  3. The help text doesn't mention del_all. The default branch still prints Commands: add <text> | list | delete
     <id>.
  4. Unused variable. const notes = ... in the del_all case is never read.
  5. Stray blank lines. There's an extra blank line after remove_all in store.js and another after the del_all case
     in notes.js. This is cosmetic.
  6. No confirmation on a destructive command. Once it works, del_all will wipe every note with no prompt. You may
     want a confirm step or a --yes flag.

  The notes.md file is a scratch note that describes the change. It's untracked, so it won't be committed unless you
  add it. It doesn't need to go in the repo.

  I haven't changed any files. If you want, I can finish remove_all (write an empty list, export it, update the help
  text) and add a confirmation step.

## I did not do any stray change, I added intently incomplete remove_all function and Claude could catch it.