import { sql } from "./db.js";

export async function loadDb() {
  const rows = await sql("select doc from kv where key = $1", ["state"]);
  if (!rows.length) return { sessions: [], world: null, login: 0 };
  const doc = rows[0].doc;
  if (typeof doc === "string") return JSON.parse(doc);
  return doc || { sessions: [], world: null, login: 0 };
}

export async function saveDb(db) {
  await sql(
    "insert into kv (key, doc) values ($1, $2::jsonb) on conflict (key) do update set doc = excluded.doc",
    ["state", JSON.stringify(db)],
  );
}
