import Image from "next/image";
import Button from "./Button";

export default function PromoBanner() {
  return (
    <section className="relative flex min-h-[320px] w-full items-center overflow-hidden py-16 sm:min-h-[380px] lg:h-[442px] lg:py-0">
      <Image
        src="/images/promo-bg.png"
        alt="Fresh baked goods"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 mx-auto max-w-xl px-5 text-center sm:px-6">
        <h2 className="font-display text-2xl text-white sm:text-4xl lg:text-5xl">
          20% Off Your First Order
        </h2>
        <p className="mx-auto mt-4 max-w-md font-body text-sm text-brand-lightgray">
          Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum.
        </p>
        <Button href="/products" className="mt-6">
          Shop the Menu
        </Button>
      </div>
    </section>
  );
}
