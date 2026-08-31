import Image from "next/image";
import Navbar from "./Navbar";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative min-h-[500px] w-full overflow-hidden sm:min-h-[600px] lg:h-[813px]">
      <Image
        src="/images/hero-bg.png"
        alt="Sugared cake slice with blueberries"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/30" />

      <Navbar transparent />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col justify-center px-5 py-16 sm:px-10 sm:py-24 lg:h-[calc(100%-120px)] lg:px-20 lg:py-0">
        <h1 className="max-w-xl font-display text-3xl leading-tight text-white sm:text-5xl lg:text-6xl">
          Sweet Treats,
          <br />
          Perfect Eats
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6">
          <Button href="/products">Shop Now</Button>
          <Button variant="link" href="#products">
            Learn More →
          </Button>
        </div>
      </div>
    </section>
  );
}
