#!/usr/bin/env node
const store = require("./lib/store");
const config = require("./lib/config");

const [command, ...commandArgs] = process.argv.slice(2);

function printHelp() {
  console.log("Usage: notes add <text> | notes list | notes delete <id>");
  console.log(`(Session locks after ${config.SESSION_TIMEOUT_MINUTES} minutes of inactivity.)`);
}

function main() {
  switch (command) {
    case "add": {
      const text = commandArgs.join(" ").trim();
      if (!text) {
        console.log("Usage: notes add <your note>");
        return;
      }
      const note = store.add(text);
      console.log(`Added note #${note.id}: ${note.text}`);
      break;
    }
    case "list": {
      const notes = store.all();
      if (notes.length === 0) {
        console.log("No notes yet. Add one with: notes add <text>");
        return;
      }
      for (const note of notes) {
        console.log(`#${note.id}  ${note.text}`);
      }
      break;
    }
    case "delete": {
      const id = Number(commandArgs[0]);
      const ok = store.remove(id);
      console.log(ok ? `Deleted note #${id}` : `No note #${id} found`);
      break;
    }
    default:
      printHelp();
  }
}

main();
