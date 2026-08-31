"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQty, removeItem, totalPrice } = useCart();

  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        <h1 className="mb-10 text-center font-display text-2xl text-brand-dark sm:text-4xl">
          Your Cart
        </h1>

        {items.length === 0 ? (
          <div className="text-center">
            <p className="font-body text-sm text-brand-gray">
              Your cart is empty.
            </p>
            <Button href="/products" className="mt-6">
              Browse the Menu
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm"
                >
                  <div className="relative h-16 w-16 flex-shrink-0">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="font-body text-sm text-brand-dark">{item.name}</p>
                    <p className="font-ui text-xs text-brand-gray">
                      {formatPrice(item.price)} each
                    </p>
                  </div>

                  <div className="flex items-center rounded-full border border-gray-300">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="flex h-8 w-8 items-center justify-center text-brand-dark hover:text-brand-brown"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-ui text-sm text-brand-dark">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="flex h-8 w-8 items-center justify-center text-brand-dark hover:text-brand-brown"
                    >
                      +
                    </button>
                  </div>

                  <span className="w-16 text-right font-ui text-sm text-brand-dark">
                    {formatPrice(item.price * item.qty)}
                  </span>

                  <button
                    type="button"
                    aria-label={`Remove ${item.name} from cart`}
                    onClick={() => removeItem(item.id)}
                    className="font-body text-xs text-brand-gray hover:text-red-600"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-6">
              <span className="font-body text-brand-dark">Subtotal</span>
              <span className="font-ui text-xl text-brand-dark">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <div className="mt-6 flex justify-end">
              <Button href="/checkout">Proceed to Checkout</Button>
            </div>
          </>
        )}
      </section>
      <Footer />
    </main>
  );
}
