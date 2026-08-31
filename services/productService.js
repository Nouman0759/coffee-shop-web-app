// Reads product data from data/db.json (via lib/db.js). Function
// signatures are unchanged from the original in-memory-array version, so
// this was a drop-in swap for the components that already called it.

import { readDB } from "@/lib/db";

export async function getAllProducts() {
  const db = readDB();
  return db.products;
}

export async function getFeaturedTreats() {
  const db = readDB();
  return db.products.filter((p) => p.category === "Pastry");
}

export async function getProductById(id) {
  const db = readDB();
  return db.products.find((p) => p.id === id) ?? null;
}

/** Distinct category names, in catalog order, plus the "All"/"Favorites" pseudo-categories. */
export async function getCategories() {
  const db = readDB();
  const seen = new Set();
  const categories = [];
  for (const p of db.products) {
    if (!seen.has(p.category)) {
      seen.add(p.category);
      categories.push(p.category);
    }
  }
  return ["All", ...categories, "Favorites"];
}
