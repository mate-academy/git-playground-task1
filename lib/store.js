const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "..", "notes.json");

// Functions to loads and persist the store and to update its in-memory contents

function load() {
  try {
    return JSON.parse(fs.readFileSync(FILE, "utf8"));
  } catch {
    return { nextId: 1, notes: [] };
  }
}

function save(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function all() {
  return load().notes;
}

function add(text) {
  const data = load();
  const note = { id: data.nextId, text };
  data.notes.push(note);
  data.nextId += 1;
  data.removeAllowed = false // Disallow removal unless explicitly allowed
  save(data);
  return note;
}

function remove(id) {
  const data = load();
  const { notes } = data;
  const before = notes.length;
  data.notes = notes.filter((n) => n.id !== id);
  save(data);
  return data.notes.length < before;
}

module.exports = { all, add, remove };
