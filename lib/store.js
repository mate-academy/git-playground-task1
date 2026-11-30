const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "..", "notes.json");

function load() {
  let text;
  try {
    text = fs.readFileSync(FILE, "utf8");
  } catch (err) {
    // Only a missing file means "no notes yet". Any other failure must not
    // look like an empty list, or the next save would overwrite real notes.
    if (err.code === "ENOENT") {
      return { nextId: 1, notes: [] };
    }
    throw new Error(`Could not read ${FILE}: ${err.message}`);
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
    throw new Error(`${FILE} is not valid JSON: ${err.message}`);
  }

  if (!data || !Array.isArray(data.notes) || !Number.isInteger(data.nextId)) {
    throw new Error(`${FILE} is not a valid notes file`);
  }
  return data;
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
  save(data);
  return note;
}

function remove(id) {
  const data = load();
  const before = data.notes.length;
  data.notes = data.notes.filter((n) => n.id !== id);
  save(data);
  return data.notes.length < before;
}

module.exports = { all, add, remove };
