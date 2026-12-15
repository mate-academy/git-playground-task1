renamed the variable `text` to `text1`
changed the message in the line
add new function count

What you changed

New count command. lib/store.js has a new count() function, which is exported. notes.js:36-40 adds a count case that gets "1 note" and "2 notes" right. The help text now lists count.
Clearer empty-note message. notes add with no text now prints "Empty note. Usage: notes add <your note>" instead of just the usage line.
Renamed text to text1 in the add case (notes.js:10-15).
These are the same three changes your untracked notes.md describes.

What looks unintended

The text to text1 rename. It doesn't change behaviour, but text1 is a less clear name, and a numbered name usually means you were avoiding a clash, which there isn't here. I'd change it back to text. You correctly left note.text on line 16 alone, because that's the note's own field, not the variable.