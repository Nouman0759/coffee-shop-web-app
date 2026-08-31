import crypto from "crypto";
import { readDB, writeDB } from "@/lib/db";

function round2(n) {
  return Math.round(n * 100) / 100;
}

/**
 * Creates an order for a signed-in user from their cart.
 * `items` is [{ productId, qty }] — deliberately NOT trusted for price or
 * name; every line is re-priced here from the current product catalog so
 * a tampered client request can't check out at a fake price.
 */
export async function createOrder({ userId, items, customer }) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Your cart is empty.");
  }

  const db = readDB();

  const lineItems = items.map(({ productId, qty }) => {
    const product = db.products.find((p) => p.id === productId);
    if (!product) {
      throw new Error(`That item is no longer available (${productId}).`);
    }
    const quantity = Math.max(1, Math.min(20, Number(qty) || 1));
    return {
      productId: product.id,
      name: product.name,
      price: product.price,
      qty: quantity,
      lineTotal: round2(product.price * quantity),
    };
  });

  const total = round2(lineItems.reduce((sum, li) => sum + li.lineTotal, 0));

  const order = {
    id: crypto.randomUUID(),
    userId,
    items: lineItems,
    customer: {
      name: customer?.name ?? "",
      email: customer?.email ?? "",
      address: customer?.address ?? "",
    },
    total,
    status: "placed",
    createdAt: new Date().toISOString(),
  };

  db.orders.push(order);
  writeDB(db);
  return order;
}

/** Orders belonging to one user, newest first. */
export async function getOrdersForUser(userId) {
  const db = readDB();
  return db.orders
    .filter((o) => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getOrderById(id) {
  const db = readDB();
  return db.orders.find((o) => o.id === id) ?? null;
}
