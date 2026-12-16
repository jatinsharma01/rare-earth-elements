import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

export function openOrderStore() {
  const directory = resolve(/* turbopackIgnore: true */ process.env.RARE_EARTH_DATA_DIR || ".store-data");
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(directory, "orders.sqlite"));
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      request_id TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL,
      subtotal INTEGER NOT NULL,
      payload TEXT NOT NULL
    ) STRICT;
  `);
  return db;
}

export function recordOrder(db, { requestId, subtotal, payload }) {
  const id = `REE-${randomUUID().replaceAll("-", "").slice(0, 16).toUpperCase()}`;
  const timestamp = new Date().toISOString();
  const result = db.prepare(`
    INSERT INTO orders (id, request_id, created_at, subtotal, payload)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(request_id) DO NOTHING
  `).run(id, requestId, timestamp, subtotal, payload);

  if (result.changes === 1) return { id, subtotal, created: true };

  const existing = db.prepare("SELECT id, subtotal, payload FROM orders WHERE request_id = ?").get(requestId);
  if (existing.payload !== payload) return null;

  return { id: existing.id, subtotal: existing.subtotal, created: false };
}
