import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSession } from "@/lib/auth";
import { getOrdersForUser } from "@/services/orderService";
import { formatPrice } from "@/lib/utils";

export const metadata = {
  title: "My Orders | Delicious Cafe",
};

/**
 * A Server Component that needs "who's logged in" reads the session
 * cookie directly via getSession() and calls the service layer itself —
 * no fetch("/api/...") needed, since this code already runs on the
 * server. Client Components (checkout, login) go through the API routes
 * instead, since that's the only way client-side JS can talk to the
 * server. Same session/data logic either way — just two different
 * doorways into it, each used by the code that's actually in the right
 * place to use it.
 */
export default async function OrdersPage() {
  const user = await getSession();
  if (!user) {
    redirect("/login");
  }

  const orders = await getOrdersForUser(user.id);

  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
        <h1 className="mb-10 text-center font-display text-2xl text-brand-dark sm:text-4xl">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <p className="text-center font-body text-sm text-brand-gray">
            You haven&apos;t placed an order yet.
          </p>
        ) : (
          <ul className="flex flex-col gap-4">
            {orders.map((order) => (
              <li key={order.id}>
                <Link
                  href={`/account/orders/${order.id}`}
                  className="flex items-center justify-between rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <p className="font-body text-sm text-brand-dark">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                    <p className="font-body text-xs text-brand-gray">
                      {order.items.length} item{order.items.length === 1 ? "" : "s"} ·{" "}
                      {order.status}
                    </p>
                  </div>
                  <span className="font-ui text-sm text-brand-dark">
                    {formatPrice(order.total)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <Footer />
    </main>
  );
}
