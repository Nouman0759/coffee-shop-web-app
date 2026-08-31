import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AddToCartControls from "@/components/AddToCartControls";
import { getAllProducts, getProductById } from "@/services/productService";
import { formatPrice } from "@/lib/utils";

// Pre-render one page per product at build time.
export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <main>
      <Navbar />
      <section className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-5 py-16 sm:flex-row sm:py-24">
        <div className="relative h-64 w-full sm:h-72 sm:w-1/2">
          <Image
            src={product.img}
            alt={product.name}
            fill
            className="object-contain"
          />
        </div>
        <div className="w-full sm:w-1/2">
          <p className="font-ui text-xs uppercase tracking-wide text-brand-brown">
            {product.category}
          </p>
          <h1 className="mt-1 font-display text-3xl text-brand-dark">
            {product.name}
          </h1>
          <p className="mt-2 font-ui text-xl text-brand-brown">
            {formatPrice(product.price)}
          </p>
          {product.description && (
            <p className="mt-4 font-body text-sm text-brand-gray">
              {product.description}
            </p>
          )}
          <AddToCartControls product={product} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
