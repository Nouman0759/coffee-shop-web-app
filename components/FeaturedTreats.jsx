import ProductCard from "./ProductCard";
import { getFeaturedTreats } from "@/services/productService";

export default async function FeaturedTreats() {
  const treats = await getFeaturedTreats();

  return (
    <section className="bg-brand-offwhite py-12 sm:py-20">
      <h2 className="mb-10 text-center font-display text-2xl text-brand-dark sm:mb-14 sm:text-4xl">
        Featured Treats
      </h2>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-5 sm:gap-8 sm:px-6 sm:grid-cols-3">
        {treats.map((t) => (
          <ProductCard key={t.id} product={t} layout="featured" />
        ))}
      </div>
    </section>
  );
}
