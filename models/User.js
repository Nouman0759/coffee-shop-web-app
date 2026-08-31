// Documents the shape of a User as stored in data/db.json (see lib/db.js).
// This project is JS rather than TypeScript, so there's no compiler
// enforcing this — it's a reference for humans (and editor autocomplete
// via jsconfig's checkJs) rather than a runtime-checked schema.

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} passwordHash - "salt:hash" from lib/auth.js's hashPassword(); never the plain-text password
 * @property {string} createdAt
 */

export const User = {};
