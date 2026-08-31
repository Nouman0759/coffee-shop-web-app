# Delicious Cafe — Bakery Website

Next.js 14 (App Router) + Tailwind CSS. A fully working bakery storefront:
browse and filter products, add to cart, create an account, check out, and
view order history — all backed by a real (if minimal) server-side data
layer, not mocked state.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

There's nothing to configure — no database URL, no API keys. Data
persists to `data/db.json`, created automatically on first run.

## How data persists: the JSON-file "database"

There's no Postgres/MongoDB/etc. wired up, so `lib/db.js` uses the
filesystem instead: `readDB()` / `writeDB()` read and rewrite the whole
`data/db.json` file, which holds `products`, `users`, `sessions`,
`orders`, and `contactMessages`.

This keeps the client → server → storage flow easy to trace end-to-end,
which is the point of a learning project — but it's genuinely not
production-grade: writes aren't transactional and there's no locking, so
it's only safe for a single dev-server process. To swap in a real
database later, you'd reimplement `readDB`/`writeDB` (or replace them
with a Prisma client) — nothing in `services/*.js` or above would need to
change, since they only ever call those two functions.

## Auth: how a login actually works here

No NextAuth, no third-party auth service — just Node's built-in `crypto`
module, so there's nothing extra to install:

1. **Register/login** (`app/api/auth/register`, `.../login`) hash the
   password with `crypto.scryptSync` (`lib/auth.js`), check it against the
   stored hash, and on success generate a random session token
   (`crypto.randomBytes`).
2. That token is stored server-side in `db.sessions` and also sent to the
   browser as an **httpOnly cookie** — meaning client-side JS can't read
   it, only present it automatically on future requests. The cookie holds
   just the token, never user data.
3. **`getSession()`** (`lib/auth.js`) is the one function that turns "an
   incoming request" into "the logged-in user, or null" — it reads the
   cookie, looks up the session, looks up the user, and strips the
   password hash before returning it. Everything downstream (API routes,
   Server Components) calls this instead of touching cookies or the user
   table directly.

## Two ways components read/act on server data

This app deliberately uses both App Router patterns so you can see where
each one fits:

- **Server Components fetch directly.** `app/account/orders/page.js` is
  an `async function` that calls `getSession()` and
  `getOrdersForUser(user.id)` straight from `services/orderService.js` —
  no `fetch("/api/...")`, because this code already runs on the server.
- **Client Components go through API routes.** `app/checkout/page.js` is
  interactive (form state, button clicks), so it's a Client Component —
  and the *only* way client-side JS can reach the server is an HTTP
  request, so it `fetch("/api/orders", { method: "POST" })`.

Same underlying logic (`services/orderService.js`) either way — just two
different doorways into it, chosen by what kind of component is calling.

## Cart vs. orders: two different kinds of state, on purpose

- **Cart** (`context/CartContext.jsx`) is client-only: React state
  persisted to `localStorage`. It's per-device scratch space with no need
  to touch the server until checkout — there's no reason to round-trip
  "user added a muffin" to an API.
- **Orders** are created server-side (`services/orderService.js`) only
  once checkout is submitted, and are **re-priced from the product
  catalog on the server**, not trusted from the client — `createOrder`
  looks up each product by id and computes the total itself, so a
  tampered request (e.g. a modified price sent from dev tools) can't
  check out for less than the real price.

## Where the interactive category filter lives

`CategoryNav` (the tab bar) and the product grid used to be two separate
sibling Server Components with no way to share state. They're now merged
under one Client Component, `components/Shop.jsx`, which owns the
"selected category" state and derives the filtered list with `useMemo`.
`components/ShopSection.jsx` is the thin Server Component wrapper that
does the actual data fetching (`await getAllProducts()`) and hands plain
data down as props — Server Components fetch, Client Components handle
interaction, is the pattern used throughout.

## Project structure

- `app/` — routes (App Router). Notable ones beyond the marketing pages:
  `/products`, `/products/[id]`, `/cart`, `/checkout`, `/login`,
  `/register`, `/account/orders`, `/account/orders/[id]`, and the
  `/api/*` route handlers.
- `components/` — UI. `Shop.jsx`/`ShopSection.jsx`/`CategoryNav.jsx`/
  `ProductCard.jsx` are the interactive shop; `forms/` holds the auth
  forms; `ui/` holds small shared primitives (`Input`, `Modal`).
- `context/` — `AuthContext.jsx` and `CartContext.jsx`, the two pieces of
  cross-page client state.
- `hooks/` — `useAuth`, `useCart` (thin `useContext` wrappers), `useFetch`.
- `lib/` — `db.js` (storage), `auth.js` (sessions/passwords), `utils.js`.
- `services/` — `productService.js`, `userService.js`, `orderService.js`:
  the only code that talks to `lib/db.js` directly.
- `models/` — JSDoc `@typedef`s documenting the shape of each record
  (this is a JS project, not TypeScript, so these aren't compiler-checked
  — they're for readability/editor autocomplete).
- `data/db.json` — the "database" file. Delete it to reset to the seed
  data (15 products) with no users/orders.

## Known limitations

- Payment is simulated — checkout completes the order but doesn't call a
  real payment processor.
- The JSON-file store isn't safe for concurrent writers; fine for local
  dev, not for deploying with real traffic.
- No password reset / email verification flow.
