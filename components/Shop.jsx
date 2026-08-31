"use client";

import { useMemo, useState } from "react";
import CategoryNav from "./CategoryNav";
import ProductCard from "./ProductCard";
import Button from "./Button";

/**
 * Owns the "which category tab is active" state and derives the filtered
 * product list from it with useMemo (so filtering only re-runs when the
 * products list or the selected category actually changes, not on every
 * render). CategoryNav and TopProducts used to be two separate sibling
 * server components with no way to share state — merging them into one
 * client component is what makes the tabs actually filter the grid.
 */
export default function Shop({ products, categories, title, viewAllHref }) {
  const [selected, setSelected] = useState("All");

  const filtered = useMemo(() => {
    if (selected === "All") return products;
    if (selected === "Favorites") return products.filter((p) => p.favorite);
    return products.filter((p) => p.category === selected);
  }, [products, selected]);

  return (
    <section id="products" className="bg-brand-offwhite py-12 sm:py-20">
      {title && (
        <h2 className="mb-6 text-center font-display text-2xl text-brand-dark sm:mb-8 sm:text-4xl">
          {title}
        </h2>
      )}

      <CategoryNav categories={categories} selected={selected} onSelect={setSelected} />

      {filtered.length === 0 ? (
        <p className="mx-auto max-w-md px-5 py-16 text-center font-body text-sm text-brand-gray">
          No items in this category yet.
        </p>
      ) : (
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 py-10 sm:grid-cols-2 sm:gap-8 sm:px-6 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {viewAllHref && (
        <div className="mt-2 flex justify-center">
          <Button href={viewAllHref} variant="link" className="!text-brand-brown">
            View Full Menu →
          </Button>
        </div>
      )}
    </section>
  );
}
