"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import { useCart } from "@/hooks/useCart";

export default function AddToCartControls({ product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [justAdded]);

  function handleAdd() {
    addItem(product, qty);
    setJustAdded(true);
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <div className="flex items-center rounded-full border border-gray-300">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="flex h-10 w-10 items-center justify-center text-lg text-brand-dark hover:text-brand-brown"
        >
          −
        </button>
        <span className="w-8 text-center font-ui text-sm text-brand-dark">{qty}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQty((q) => Math.min(20, q + 1))}
          className="flex h-10 w-10 items-center justify-center text-lg text-brand-dark hover:text-brand-brown"
        >
          +
        </button>
      </div>

      <Button onClick={handleAdd}>{justAdded ? "Added to Cart ✓" : "Add to Cart"}</Button>
    </div>
  );
}
