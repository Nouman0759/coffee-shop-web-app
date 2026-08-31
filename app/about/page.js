import Navbar from "@/components/Navbar";
import AboutUs from "@/components/AboutUs";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us | Delicious Cafe",
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutUs showCTA={false} />
      <Footer />
    </main>
  );
}
