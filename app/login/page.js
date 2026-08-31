import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoginForm from "@/components/forms/LoginForm";

export const metadata = {
  title: "Log In | Delicious Cafe",
};

export default function LoginPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-sm px-5 py-16 sm:py-24">
        <h1 className="mb-8 text-center font-display text-3xl text-brand-dark sm:text-4xl">
          Log In
        </h1>
        <LoginForm />
        <p className="mt-6 text-center font-body text-sm text-brand-gray">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-brand-brown underline">
            Create one
          </Link>
        </p>
      </section>
      <Footer />
    </main>
  );
}
