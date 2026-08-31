"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Input from "@/components/ui/Input";
import Button from "@/components/Button";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-lg px-5 py-16 sm:py-24">
        <h1 className="mb-2 text-center font-display text-3xl text-brand-dark sm:text-4xl">
          Contact Us
        </h1>
        <p className="mb-8 text-center font-body text-sm text-brand-gray">
          South 13th street, New York America · (456) 789-12301
        </p>

        {sent ? (
          <p className="text-center font-body text-sm text-brand-dark">
            Thanks — we&apos;ll get back to you soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-2 font-body text-sm text-red-600">
                {error}
              </p>
            )}
            <Input
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <Input
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="font-body text-sm text-brand-dark">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
                className="rounded-lg border border-gray-300 px-4 py-2.5 font-body text-sm text-brand-dark outline-none focus:border-brand-brown"
              />
            </div>
            <Button type="submit" disabled={submitting} className="mt-2 w-full">
              {submitting ? "Sending…" : "Send Message"}
            </Button>
          </form>
        )}
      </section>
      <Footer />
    </main>
  );
}
