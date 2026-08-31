import Image from "next/image";
import Button from "./Button";

/**
 * Used two ways: as a teaser on the homepage (showCTA=true, links to the
 * full /about page) and as the full content of /about itself (showCTA=
 * false, since a "Read More" button pointing at the page you're already on
 * wouldn't do anything useful).
 */
export default function AboutUs({ showCTA = true }) {
  return (
    <section className="relative flex min-h-[320px] w-full items-center overflow-hidden py-16 sm:min-h-[380px] lg:h-[454px] lg:py-0">
      <Image
        src="/images/about-bg.png"
        alt="Bakery interior"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 mx-auto max-w-xl px-5 text-center sm:px-6">
        <h2 className="font-display text-2xl text-white sm:text-4xl lg:text-5xl">
          About us
        </h2>
        <p className="mx-auto mt-4 max-w-md font-body text-sm text-brand-lightgray">
          Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum
          lorem. Morbi convallis.
        </p>
        {showCTA && (
          <Button href="/about" className="mt-6">
            Read More
          </Button>
        )}
      </div>
    </section>
  );
}
