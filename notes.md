# Notes

## My prediction

Renamed a function in `lib/store.js`. It should read as `loadAllNotes`.

## What diff did Claude Code show me?

### Summary

Ось що змінено в робочій копії (нічого не закомічено):

- **`lib/store.js`**: функція `all()` перейменована на `loadAllNotes()`, в `module.exports` теж оновлено назву.
- **`notes.js:20`**: виклик `store.all()` замінено на `store.loadAllNotes()`.

Це все, що змінено в коді. `git diff --stat` показує 2 файли, 3 рядки.

### Що варте перевірки

- **`.github/workflows/notes.md`** — не відстежуваний файл, я його не створював і не змінював. Він, ймовірно, у неправильній папці: `scripts/check.js` шукає `notes.md` у корені, і через це перевірка зараз падає. Якщо файл має бути в корені, його треба перенести, а не коміт робити з цього місця.
- **`README.md:7`** — там лишилося слово "all" в описі команди `list`. Це не назва функції, тож я його не чіпав. Якщо ви хотіли оновити і там, скажіть.
