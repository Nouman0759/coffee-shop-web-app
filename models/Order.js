// Documents the shape of an Order as stored in data/db.json (see
// lib/db.js and services/orderService.js).

/**
 * @typedef {Object} OrderLineItem
 * @property {string} productId
 * @property {string} name
 * @property {number} price
 * @property {number} qty
 * @property {number} lineTotal
 */

/**
 * @typedef {Object} Order
 * @property {string} id
 * @property {string} userId
 * @property {OrderLineItem[]} items
 * @property {{name: string, email: string, address: string}} customer
 * @property {number} total
 * @property {string} status
 * @property {string} createdAt
 */

export const Order = {};
