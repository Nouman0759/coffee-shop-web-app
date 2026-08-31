// Real (if minimal) auth, built entirely from Node/Next.js built-ins so no
// extra dependencies are needed:
//   - passwords are hashed with Node's built-in `crypto.scrypt`, salted
//     per-user (never stored or compared in plain text)
//   - a logged-in user gets a random session token, stored server-side in
//     data/db.json (via lib/db.js) and mirrored to the browser as an
//     httpOnly cookie — the cookie is just an opaque id, never the user's
//     data, so it can't be read or forged from client JS
//   - getSession() is the one place that turns "the incoming request" into
//     "the logged-in user (or null)"; Server Components and Route Handlers
//     both call it instead of duplicating cookie/session lookup logic

import { cookies } from "next/headers";
import crypto from "crypto";
import { readDB, writeDB } from "./db";

export const SESSION_COOKIE_NAME = "session_token";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
export const SESSION_TTL_SECONDS = SESSION_TTL_MS / 1000;

/** Hashes a password with a random salt. Returns "salt:hash" (both hex). */
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

/** Checks a plain-text password against a "salt:hash" string from hashPassword(). */
export function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(":");
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64).toString("hex");
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(candidate, "hex");
  // timingSafeEqual throws if lengths differ, so guard that first
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** Creates a new session for a user and persists it. Returns the raw token. */
export function createSession(userId) {
  const db = readDB();
  const token = crypto.randomBytes(32).toString("hex");
  db.sessions.push({ token, userId, expiresAt: Date.now() + SESSION_TTL_MS });
  writeDB(db);
  return token;
}

/** Deletes a session (used on logout). */
export function destroySession(token) {
  if (!token) return;
  const db = readDB();
  db.sessions = db.sessions.filter((s) => s.token !== token);
  writeDB(db);
}

/**
 * Server-only: reads the session cookie from the current request and
 * returns the logged-in user (without their password hash), or null.
 * Safe to call from Server Components, Route Handlers, and Server Actions.
 */
export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const db = readDB();
  const session = db.sessions.find((s) => s.token === token);
  if (!session || session.expiresAt < Date.now()) return null;

  const user = db.users.find((u) => u.id === session.userId);
  if (!user) return null;

  const { passwordHash, ...safeUser } = user;
  return safeUser;
}
