import Shop from "./Shop";
import { getAllProducts, getCategories } from "@/services/productService";

/**
 * Thin server wrapper: does the data fetching (awaiting a service call is
 * only allowed in a Server Component), then hands plain data down to the
 * client component that needs interactivity. This split — server fetches,
 * client renders/interacts — is the core App Router pattern used
 * throughout this app.
 */
export default async function ShopSection({
  title = "Our Menu",
  viewAllHref,
}) {
  const [products, categories] = await Promise.all([
    getAllProducts(),
    getCategories(),
  ]);

  return (
    <Shop
      products={products}
      categories={categories}
      title={title}
      viewAllHref={viewAllHref}
    />
  );
}
