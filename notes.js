#!/usr/bin/env node
const store = require("./lib/store");
const config = require("./lib/config");

const [command, ...rest] = process.argv.slice(2);

function main() {
  switch (command) {
    case "add": {
      const text = rest.join(" ").trim();
      if (!text) {
        console.log("使い方: notes add <メモの内容>");
        return;
      }
      const note = store.add(text);
      console.log(`メモ #${note.id} を追加しました: ${note.text}`);
      break;
    }
    case "list": {
      const notes = store.all();
      if (notes.length === 0) {
        console.log("メモはまだありません。追加するには: notes add <内容>");
        return;
      }
      for (const note of notes) {
        console.log(`#${note.id}  ${note.text}`);
      }
      break;
    }
    case "delete": {
      const id = Number(rest[0]);
      const ok = store.remove(id);
      console.log(ok ? `メモ #${id} を削除しました` : `メモ #${id} は見つかりません`);
      break;
    }
    default:
      console.log("コマンド: add <内容> | list | delete <id>");
      console.log(`(${config.SESSION_TIMEOUT_MINUTES}分間操作がないと、セッションはロックされます。)`);
  }
}

main();
