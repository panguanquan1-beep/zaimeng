import fs from "fs";
import path from "path";

const file = path.join(process.cwd(), "data", "saves.json");

export function loadDb() {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return { sessions: [], world: null, login: 0 };
  }
}

export function saveDb(db) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, file);
}
