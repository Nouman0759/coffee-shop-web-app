import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegisterForm from "@/components/forms/RegisterForm";

export const metadata = {
  title: "Create Account | Delicious Cafe",
};

export default function RegisterPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-sm px-5 py-16 sm:py-24">
        <h1 className="mb-8 text-center font-display text-3xl text-brand-dark sm:text-4xl">
          Create Account
        </h1>
        <RegisterForm />
        <p className="mt-6 text-center font-body text-sm text-brand-gray">
          Already have an account?{" "}
          <Link href="/login" className="text-brand-brown underline">
            Log in
          </Link>
        </p>
      </section>
      <Footer />
    </main>
  );
}
