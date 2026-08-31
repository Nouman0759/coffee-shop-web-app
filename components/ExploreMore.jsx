import Image from "next/image";

const shots = [
  "/images/explore-1.png",
  "/images/explore-2.png",
  "/images/explore-3.png",
  "/images/explore-4.png",
];

export default function ExploreMore() {
  return (
    <section className="bg-white py-12 sm:py-20">
      <h2 className="mb-10 text-center font-display text-2xl text-brand-dark sm:mb-14 sm:text-4xl">
        Explore More
      </h2>
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-5 sm:gap-6 sm:px-6 sm:grid-cols-4">
        {shots.map((src, i) => (
          <div
            key={i}
            className="relative h-40 w-full overflow-hidden rounded-xl bg-brand-offwhite sm:h-48"
          >
            <Image
              src={src}
              alt={`Bakery item ${i + 1}`}
              fill
              className="object-contain p-4"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
