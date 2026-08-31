// Real implementation, backed by data/db.json via lib/db.js. Route
// handlers (app/api/auth/*) call these instead of touching the db
// directly, so the "how do I read/write a user" logic lives in one place.

import crypto from "crypto";
import { readDB, writeDB } from "@/lib/db";
import { hashPassword, verifyPassword, createSession } from "@/lib/auth";

function stripPassword(user) {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

/** Creates a new user + session. Throws if the email is already taken. */
export async function registerUser({ name, email, password }) {
  const db = readDB();
  const normalizedEmail = email.trim().toLowerCase();

  const existing = db.users.find(
    (u) => u.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    throw new Error("An account with that email already exists.");
  }

  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  db.users.push(user);
  writeDB(db);

  const token = createSession(user.id);
  return { user: stripPassword(user), token };
}

/** Verifies credentials and starts a new session. Throws on mismatch. */
export async function loginUser({ email, password }) {
  const db = readDB();
  const normalizedEmail = email.trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    throw new Error("Invalid email or password.");
  }

  const token = createSession(user.id);
  return { user: stripPassword(user), token };
}

export async function getUserById(id) {
  const db = readDB();
  const user = db.users.find((u) => u.id === id);
  return user ? stripPassword(user) : null;
}
