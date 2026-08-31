import Image from "next/image";
import Link from "next/link";

const explore = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact us", href: "/contact" },
];
const news = [
  { title: "Puff pastry bliss.", date: "June 14, 2024", img: "/images/blog-thumb-1.png" },
  { title: "Puff pastry bliss.", date: "June 14, 2024", img: "/images/blog-thumb-2.png" },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-brand-dark py-16 text-brand-offwhite">
      <Image
        src="/images/footer-bg.png"
        alt=""
        fill
        className="object-cover object-center opacity-20"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Delicious Cafe logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="font-display text-xl">Delicious Cafe</span>
          </div>
          <span className="font-body text-sm text-brand-tan">Follow us</span>
        </div>

        <hr className="my-10 border-white/10" />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <h4 className="mb-4 font-ui text-sm uppercase tracking-wide text-brand-tan">
              Explore
            </h4>
            <ul className="space-y-2 font-body text-sm text-brand-lightgray">
              {explore.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-ui text-sm uppercase tracking-wide text-brand-tan">
              About Us
            </h4>
            <ul className="space-y-2 font-body text-sm text-brand-lightgray">
              <li>(456) 789-12301</li>
              <li>info@modrino.co.uk</li>
              <li>South 13th street</li>
              <li>New york America</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-ui text-sm uppercase tracking-wide text-brand-tan">
              Recent News
            </h4>
            <ul className="space-y-4">
              {news.map((n, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-md">
                    <Image src={n.img} alt={n.title} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-brand-lightgray">
                      {n.title}
                    </p>
                    <p className="font-body text-xs text-brand-lightgray/70">
                      {n.date}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="my-10 border-white/10" />

        <p className="text-center font-body text-xs text-brand-lightgray">
          © 2024 Bake House. All rights reserved
        </p>
      </div>
    </footer>
  );
}
