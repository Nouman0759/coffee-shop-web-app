"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";

/**
 * One product tile, used on the homepage grid, the /products catalog, and
 * the Featured Treats section. `layout="featured"` renders a taller image
 * with no info button, matching the original Featured Treats design.
 */
export default function ProductCard({ product, layout = "grid" }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  // Reset the "Added" feedback a beat after it appears, and clean up the
  // timer if the component unmounts (or re-renders) before it fires.
  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [justAdded]);

  function handleAdd() {
    addItem(product, 1);
    setJustAdded(true);
  }

  if (layout === "featured") {
    return (
      <div className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md">
        <Link href={`/products/${product.id}`} className="relative block h-56 w-full">
          <Image src={product.img} alt={product.name} fill className="object-cover" />
        </Link>
        <div className="flex items-center justify-between p-5">
          <div>
            <Link href={`/products/${product.id}`} className="font-body text-lg text-brand-dark hover:text-brand-brown">
              {product.name}
            </Link>
            <p className="font-ui text-sm text-brand-dark">{formatPrice(product.price)}</p>
          </div>
          <Button size="sm" onClick={handleAdd}>
            {justAdded ? "Added ✓" : "Add"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
      <Link
        href={`/products/${product.id}`}
        aria-label={`View ${product.name}`}
        className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border border-gray-300 text-xs text-brand-gray hover:border-brand-brown hover:text-brand-brown"
      >
        i
      </Link>
      <Link href={`/products/${product.id}`} className="relative mx-auto mb-4 block h-40 w-full">
        <Image src={product.img} alt={product.name} fill className="object-contain" />
      </Link>
      <Link href={`/products/${product.id}`} className="font-body text-lg text-brand-dark hover:text-brand-brown">
        {product.name}
      </Link>
      <div className="mt-4 flex items-center justify-between">
        <Button size="sm" onClick={handleAdd}>
          {justAdded ? "Added ✓" : "Add"}
        </Button>
        <span className="font-ui text-sm text-brand-dark">{formatPrice(product.price)}</span>
      </div>
    </div>
  );
}
