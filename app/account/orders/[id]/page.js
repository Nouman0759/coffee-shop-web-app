import { notFound, redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSession } from "@/lib/auth";
import { getOrderById } from "@/services/orderService";
import { formatPrice } from "@/lib/utils";

export const metadata = {
  title: "Order Details | Delicious Cafe",
};

export default async function OrderDetailPage({ params }) {
  const user = await getSession();
  if (!user) {
    redirect("/login");
  }

  const { id } = await params;
  const order = await getOrderById(id);

  // Not found, or (more importantly) belongs to someone else — either
  // way, a 404 rather than leaking that the order id exists.
  if (!order || order.userId !== user.id) {
    notFound();
  }

  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
        <h1 className="mb-2 text-center font-display text-3xl text-brand-dark sm:text-4xl">
          Order Confirmed
        </h1>
        <p className="mb-10 text-center font-body text-sm text-brand-gray">
          Placed{" "}
          {new Date(order.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <ul className="flex flex-col gap-2">
            {order.items.map((item) => (
              <li
                key={item.productId}
                className="flex justify-between font-body text-sm text-brand-dark"
              >
                <span>
                  {item.name} × {item.qty}
                </span>
                <span>{formatPrice(item.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 font-ui text-brand-dark">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-3 font-ui text-sm uppercase tracking-wide text-brand-gray">
            Delivery Details
          </h2>
          <p className="font-body text-sm text-brand-dark">{order.customer.name}</p>
          <p className="font-body text-sm text-brand-dark">{order.customer.email}</p>
          <p className="font-body text-sm text-brand-dark">{order.customer.address}</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
