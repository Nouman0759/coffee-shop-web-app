"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Input from "@/components/ui/Input";
import Button from "@/components/Button";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { items, totalPrice, clear } = useCart();

  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);

  // Prefill name/email once we know who's logged in.
  useEffect(() => {
    if (user) {
      setForm((f) => ({ ...f, name: f.name || user.name, email: f.email || user.email }));
    }
  }, [user]);

  // Checkout needs a signed-in user (orders are tied to an account) —
  // bounce anonymous visitors to /login once we're sure they're not
  // logged in (not while auth is still loading, or we'd redirect
  // logged-in users too during the brief initial fetch).
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [authLoading, user, router]);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.id, qty: i.qty })),
          customer: form,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not place order.");

      clear();
      router.push(`/account/orders/${data.order.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  }

  if (authLoading || !user) {
    return (
      <main>
        <Navbar />
        <p className="px-5 py-24 text-center font-body text-sm text-brand-gray">
          Loading…
        </p>
        <Footer />
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main>
        <Navbar />
        <section className="px-5 py-24 text-center">
          <p className="font-body text-sm text-brand-gray">
            Your cart is empty — add something tasty first.
          </p>
          <Button href="/products" className="mt-6">
            Browse the Menu
          </Button>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-lg px-5 py-16 sm:py-24">
        <h1 className="mb-8 text-center font-display text-3xl text-brand-dark sm:text-4xl">
          Checkout
        </h1>

        <div className="mb-8 rounded-xl bg-white p-5 shadow-sm">
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between font-body text-sm text-brand-dark">
                <span>
                  {item.name} × {item.qty}
                </span>
                <span>{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 font-ui text-brand-dark">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-4 py-2 font-body text-sm text-red-600">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input label="Name" name="name" value={form.name} onChange={handleChange} required />
          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <Input
            label="Delivery Address"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
          />
          <Button type="submit" disabled={placing} className="mt-2 w-full">
            {placing ? "Placing Order…" : `Pay ${formatPrice(totalPrice)}`}
          </Button>
        </form>

        <p className="mt-6 text-center font-body text-xs text-brand-gray">
          No real payment is processed — this completes the order and saves
          it to your{" "}
          <Link href="/account/orders" className="underline">
            order history
          </Link>
          .
        </p>
      </section>
      <Footer />
    </main>
  );
}
