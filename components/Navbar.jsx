"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";

// Every link here points at a page that actually exists — the original
// design had "Blog" and "Services" going nowhere, so they're replaced
// with real routes.
const links = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

/**
 * <Navbar transparent /> — white text, no background; use absolutely
 * positioned over a hero image (see Hero.jsx).
 * <Navbar />            — solid white background; use on standalone pages
 * (about, contact, products) that don't have a hero image behind it.
 */
export default function Navbar({ transparent = false }) {
  const [open, setOpen] = useState(false);
  const { user, loading, logout } = useAuth();
  const { totalItems } = useCart();

  const textColor = transparent ? "text-white" : "text-brand-dark";
  const wrapper = transparent ? "" : "bg-white shadow-sm sticky top-0 z-30";

  async function handleLogout() {
    await logout();
    setOpen(false);
  }

  return (
    <div className={wrapper}>
      <header
        className={`relative z-10 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-8 lg:px-20 ${textColor}`}
      >
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Delicious Cafe logo"
            width={40}
            height={40}
            className="rounded-full sm:h-12 sm:w-12"
          />
          <span className="font-display text-xl sm:text-2xl">
            Delicious Cafe
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-body text-sm md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-brand-brown">
              {l.label}
            </Link>
          ))}

          <Link
            href="/cart"
            aria-label={`Cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`}
            className="relative hover:text-brand-brown"
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -right-3 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-brown text-[10px] font-ui text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {!loading && user && (
            <Link href="/account/orders" className="hover:text-brand-brown">
              My Orders
            </Link>
          )}

          {!loading && user ? (
            <button onClick={handleLogout} className="hover:text-brand-brown">
              Log Out
            </button>
          ) : (
            !loading && (
              <Link href="/login" className="hover:text-brand-brown">
                Log In
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <Link
            href="/cart"
            aria-label={`Cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`}
            className="relative"
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -right-3 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-brown text-[10px] font-ui text-white">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
          >
            <span className={`h-0.5 w-6 ${transparent ? "bg-white" : "bg-brand-dark"}`} />
            <span className={`h-0.5 w-6 ${transparent ? "bg-white" : "bg-brand-dark"}`} />
            <span className={`h-0.5 w-6 ${transparent ? "bg-white" : "bg-brand-dark"}`} />
          </button>
        </div>
      </header>

      {open && (
        <nav
          className={`relative z-10 flex flex-col gap-4 px-5 py-6 font-body text-sm md:hidden ${
            transparent ? "bg-black/70 text-white" : "bg-white text-brand-dark"
          }`}
        >
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="hover:text-brand-brown"
            >
              {l.label}
            </Link>
          ))}

          {!loading && user && (
            <Link
              href="/account/orders"
              onClick={() => setOpen(false)}
              className="hover:text-brand-brown"
            >
              My Orders
            </Link>
          )}

          {!loading && user ? (
            <button onClick={handleLogout} className="text-left hover:text-brand-brown">
              Log Out
            </button>
          ) : (
            !loading && (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="hover:text-brand-brown"
              >
                Log In
              </Link>
            )
          )}
        </nav>
      )}
    </div>
  );
}
