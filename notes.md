# Lección 1: dejar que Claude lea el repo

## Predicción

Cambié el mensaje de lista vacía en `notes.js`, añadí `count()` a `lib/store.js`, renombré `ok` a `deleted` en el comando `delete` y, de paso, toqué algo en `lib/config.js`.

## Resumen de Claude (`git diff`)

Hay cambios en 3 archivos: 9 líneas añadidas y 5 eliminadas.

- **`notes.js`**
  - Línea cambiada: el mensaje que sale al listar sin notas pasa de "No notes yet. Add one with: notes add <text>" a "Your notebook is empty. Add a note with: notes add <text>".
  - Variable renombrada: en el caso `delete`, `ok` pasa a llamarse `deleted`. Se cambió en los dos sitios donde aparece, así que el comportamiento es el mismo.
- **`lib/store.js`**
  - Función nueva: `count()` devuelve cuántas notas hay guardadas (`load().notes.length`) y se añade a `module.exports`. Ahora mismo nada la usa.
- **`lib/config.js`**
  - `SESSION_TIMEOUT_MINUTES` pasa de `15` a `5`.

**Lo que parece no intencionado:** el cambio en `lib/config.js`. No tiene relación con los demás cambios, que son de texto y de refactor. Además cambia el comportamiento real: la sesión se bloquea tras 5 minutos de inactividad en vez de 15, y el mensaje de ayuda que muestra `notes.js` también pasa a decir 5. Conviene confirmar que se quería o revertirlo. `count()` tampoco se usa todavía. No es un error, pero hay que revisarlo si se pensaba conectar a algún comando.

## ¿Detectó Claude el cambio suelto?

Sí: Claude señaló el cambio de `SESSION_TIMEOUT_MINUTES` en `lib/config.js` como el cambio no intencionado.
