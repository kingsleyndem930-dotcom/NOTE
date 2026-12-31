import express from "express";
import cors from "cors";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import db from "./db.js";
import { requireAuth, signToken } from "./middleware/auth.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

function mapNoteRow(row) {
  return {
    id: row.id,
    ownerId: row.owner_id,
    title: row.title,
    subject: row.subject,
    content: row.content,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// --------------------
// Authentication Routes
// --------------------

app.post("/api/auth/register", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required." });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long." });
    }

    const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    if (existing) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }

    const id = crypto.randomUUID();
    const passwordHash = await bcrypt.hash(password, 10);
    const createdAt = new Date().toISOString();

    db.prepare(
      "INSERT INTO users (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)"
    ).run(id, name, email, passwordHash, createdAt);

    const user = { id, name, email };
    const token = signToken(user);

    return res.status(201).json({ user, token });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ error: "Unable to create account." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const row = db
      .prepare("SELECT id, name, email, password_hash FROM users WHERE email = ?")
      .get(email);

    if (!row) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const matches = await bcrypt.compare(password, row.password_hash);
    if (!matches) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const user = { id: row.id, name: row.name, email: row.email };
    const token = signToken(user);

    return res.json({ user, token });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Unable to sign in." });
  }
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// --------------------
// Notes API (Protected + Owner-Authorized)
// Authorization: "Are you allowed to access or modify THIS note?"
// --------------------

app.get("/api/notes", requireAuth, (req, res) => {
  const searchQuery = String(req.query.q || "").trim();
  const subjectFilter = String(req.query.subject || "").trim();

  const conditions = ["owner_id = ?"];
  const params = [req.user.id];

  if (searchQuery) {
    const pattern = `%${searchQuery}%`;
    conditions.push("(title LIKE ? OR subject LIKE ? OR content LIKE ?)");
    params.push(pattern, pattern, pattern);
  }

  if (subjectFilter && subjectFilter !== "All") {
    conditions.push("LOWER(subject) = LOWER(?)");
    params.push(subjectFilter);
  }

  const sql = `SELECT * FROM notes WHERE ${conditions.join(" AND ")} ORDER BY updated_at DESC`;
  const rows = db.prepare(sql).all(...params);

  res.json({ notes: rows.map(mapNoteRow) });
});

app.get("/api/notes/:id", requireAuth, (req, res) => {
  const row = db.prepare("SELECT * FROM notes WHERE id = ?").get(req.params.id);

  if (!row) {
    return res.status(404).json({ error: "Note not found." });
  }

  if (row.owner_id !== req.user.id) {
    return res.status(403).json({ error: "You do not have permission to view this note." });
  }

  return res.json({ note: mapNoteRow(row) });
});

app.post("/api/notes", requireAuth, (req, res) => {
  const title = String(req.body.title || "").trim();
  const subject = String(req.body.subject || "").trim();
  const content = String(req.body.content || "").trim();

  if (!title || !subject || !content) {
    return res.status(400).json({ error: "Title, subject, and content are required." });
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO notes (id, owner_id, title, subject, content, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(id, req.user.id, title, subject, content, now, now);

  const created = db.prepare("SELECT * FROM notes WHERE id = ?").get(id);
  return res.status(201).json({ note: mapNoteRow(created) });
});

app.put("/api/notes/:id", requireAuth, (req, res) => {
  const existing = db.prepare("SELECT * FROM notes WHERE id = ?").get(req.params.id);

  if (!existing) {
    return res.status(404).json({ error: "Note not found." });
  }

  if (existing.owner_id !== req.user.id) {
    return res.status(403).json({ error: "You do not have permission to edit this note." });
  }

  const title = String(req.body.title || "").trim();
  const subject = String(req.body.subject || "").trim();
  const content = String(req.body.content || "").trim();

  if (!title || !subject || !content) {
    return res.status(400).json({ error: "Title, subject, and content are required." });
  }

  const updatedAt = new Date().toISOString();

  db.prepare(
    "UPDATE notes SET title = ?, subject = ?, content = ?, updated_at = ? WHERE id = ? AND owner_id = ?"
  ).run(title, subject, content, updatedAt, req.params.id, req.user.id);

  const updated = db.prepare("SELECT * FROM notes WHERE id = ?").get(req.params.id);
  return res.json({ note: mapNoteRow(updated) });
});

app.delete("/api/notes/:id", requireAuth, (req, res) => {
  const existing = db.prepare("SELECT * FROM notes WHERE id = ?").get(req.params.id);

  if (!existing) {
    return res.status(404).json({ error: "Note not found." });
  }

  if (existing.owner_id !== req.user.id) {
    return res.status(403).json({ error: "You do not have permission to delete this note." });
  }

  db.prepare("DELETE FROM notes WHERE id = ? AND owner_id = ?").run(
    req.params.id,
    req.user.id
  );

  return res.json({ deleted: true });
});

app.listen(PORT, () => {
  console.log(`Student Note App API running at http://localhost:${PORT}`);
});
