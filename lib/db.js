// A tiny JSON-file "database".
//
// There's no real DB configured for this project, so instead of a stub we
// use the filesystem: everything (products, users, sessions, orders,
// contact messages) lives in one JSON file at data/db.json. Every request
// reads the whole file, mutates it in memory, and writes it back.
//
// This is intentionally simple so the client/server data flow stays easy
// to trace end-to-end: components -> services/*.js -> readDB()/writeDB()
// -> data/db.json. It is NOT safe for concurrent writers or production
// traffic (no locking, no transactions) — swap it for a real database
// (Prisma + Postgres/SQLite, etc.) later by reimplementing the functions
// in services/*.js; nothing above that layer needs to change.

import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

// Seed data used the first time the app runs (or whenever data/db.json is
// deleted). Product ids are stable strings so they can be safely linked to
// from cart/order line items.
const SEED = {
  products: [
    {
      id: "sourdough-loaf",
      name: "Sourdough Loaf",
      price: 6.5,
      category: "Bread",
      favorite: true,
      img: "/images/product-1.png",
      description:
        "A naturally leavened loaf with a crisp crust and an open, tangy crumb.",
    },
    {
      id: "rye-bread",
      name: "Rye Bread",
      price: 5.75,
      category: "Bread",
      favorite: false,
      img: "/images/product-2.png",
      description: "Dense and earthy, baked with a blend of rye and wheat flour.",
    },
    {
      id: "multigrain-loaf",
      name: "Multigrain Loaf",
      price: 6.25,
      category: "Bread",
      favorite: false,
      img: "/images/product-3.png",
      description: "Packed with oats, flax, and sunflower seeds for a hearty bite.",
    },
    {
      id: "cinnamon-raisin-bread",
      name: "Cinnamon Raisin Bread",
      price: 6.75,
      category: "Bread",
      favorite: false,
      img: "/images/product-4.png",
      description: "Swirled with cinnamon sugar and studded with plump raisins.",
    },
    {
      id: "chocolate-fudge-cake",
      name: "Chocolate Fudge Cake",
      price: 28.0,
      category: "Cake",
      favorite: true,
      img: "/images/product-5.png",
      description: "Three layers of dark chocolate cake with a silky fudge frosting.",
    },
    {
      id: "red-velvet-cake",
      name: "Red Velvet Cake",
      price: 30.0,
      category: "Cake",
      favorite: false,
      img: "/images/product-6.png",
      description: "Classic red velvet with a tangy cream cheese frosting.",
    },
    {
      id: "blueberry-muffin",
      name: "Blueberry Muffin",
      price: 3.5,
      category: "Muffins",
      favorite: false,
      img: "/images/featured-1.png",
      description: "Loaded with fresh blueberries and a crunchy sugar top.",
    },
    {
      id: "banana-nut-muffin",
      name: "Banana Nut Muffin",
      price: 3.75,
      category: "Muffins",
      favorite: false,
      img: "/images/product-1.png",
      description: "Moist banana muffin folded with toasted walnuts.",
    },
    {
      id: "butter-croissant",
      name: "Butter Croissant",
      price: 3.25,
      category: "Croissant",
      favorite: true,
      img: "/images/featured-2.png",
      description: "Laminated, flaky, and baked fresh every morning.",
    },
    {
      id: "almond-croissant",
      name: "Almond Croissant",
      price: 3.75,
      category: "Croissant",
      favorite: false,
      img: "/images/product-2.png",
      description: "Filled with almond cream and topped with sliced almonds.",
    },
    {
      id: "lemon-tart",
      name: "Lemon Tart",
      price: 5.5,
      category: "Tart",
      favorite: false,
      img: "/images/featured-3.png",
      description: "Buttery shortcrust filled with a bright, tangy lemon curd.",
    },
    {
      id: "fruit-tart",
      name: "Fruit Tart",
      price: 6.0,
      category: "Tart",
      favorite: false,
      img: "/images/product-3.png",
      description: "Vanilla pastry cream topped with a rainbow of fresh fruit.",
    },
    {
      id: "puff-pastry",
      name: "Puff Pastry",
      price: 4.0,
      category: "Pastry",
      favorite: false,
      img: "/images/product-4.png",
      description: "Dozens of buttery layers, baked until golden and crisp.",
    },
    {
      id: "glazed-doughnuts",
      name: "Glazed Doughnuts",
      price: 3.0,
      category: "Pastry",
      favorite: true,
      img: "/images/product-5.png",
      description: "Soft, pillowy doughnuts finished with a classic sugar glaze.",
    },
    {
      id: "fudge-brownies",
      name: "Fudge Brownies",
      price: 4.5,
      category: "Pastry",
      favorite: false,
      img: "/images/product-6.png",
      description: "Rich, dense, and fudgy, with a crackly top.",
    },
  ],
  users: [],
  sessions: [],
  orders: [],
  contactMessages: [],
};

function ensureDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(SEED, null, 2));
  }
}

/** Reads the whole "database" from disk. Server-only. */
export function readDB() {
  ensureDB();
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

/** Overwrites the whole "database" on disk. Server-only. */
export function writeDB(data) {
  ensureDB();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}
