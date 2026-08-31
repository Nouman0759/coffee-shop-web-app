import Hero from "@/components/Hero";
import ShopSection from "@/components/ShopSection";
import ExploreMore from "@/components/ExploreMore";
import PromoBanner from "@/components/PromoBanner";
import AboutUs from "@/components/AboutUs";
import FeaturedTreats from "@/components/FeaturedTreats";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <ShopSection title="Our Menu" viewAllHref="/products" />
      <ExploreMore />
      <PromoBanner />
      <AboutUs />
      <FeaturedTreats />
      <Footer />
    </main>
  );
}
