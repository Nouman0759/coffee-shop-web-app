import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShopSection from "@/components/ShopSection";

export const metadata = {
  title: "Menu | Delicious Cafe",
};

export default function ProductsPage() {
  return (
    <main>
      <Navbar />
      <ShopSection title="All Products" />
      <Footer />
    </main>
  );
}
